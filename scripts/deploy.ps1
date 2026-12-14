<#
.SYNOPSIS
    Archives and uploads the pre-built Admin SPA (dist/) to the VPS over SSH key auth
    and activates it atomically (zero downtime, keeps last 3 releases).

.EXAMPLE
    .\scripts\deploy.ps1
    .\scripts\deploy.ps1 -DistDir .\dist -Project atrastones -Component admin
#>
[CmdletBinding()]
param(
    [string]$HostAlias = "atrastones-vps",
    [string]$Project   = "atrastones",
    [string]$Component = "admin",
    [string]$DistDir   = "dist"
)

$ErrorActionPreference = "Stop"

# 1. Verify pre-built dist/ exists (no build step — build manually first with `pnpm run build`)
if (-not (Test-Path (Join-Path $DistDir "index.html"))) {
    Write-Error "Built SPA not found in '$DistDir\index.html'. Build first (e.g. pnpm run build)."
    exit 1
}

# 2. Pack dist/ into a temporary .tar.gz with a unique release name
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$gitSha = (git rev-parse --short HEAD 2>$null)
if (-not $gitSha) { $gitSha = "local" }
$archiveName = "$Component-$timestamp-$gitSha.tar.gz"
$localArchive = Join-Path ([System.IO.Path]::GetTempPath()) $archiveName
$remotePath = "/srv/$Project/$Component/releases/$archiveName"

try {
    Write-Host "==> Archiving $DistDir -> $archiveName" -ForegroundColor Cyan
    tar -czf $localArchive -C $DistDir .
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to archive $DistDir."
        exit 1
    }

    Write-Host "==> Uploading $archiveName -> ${HostAlias}:${remotePath}" -ForegroundColor Cyan
    scp -o BatchMode=yes $localArchive "${HostAlias}:${remotePath}"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Upload failed. Check SSH key config for '$HostAlias' and ensure setup-service.sh has been run."
        exit 1
    }

    Write-Host "==> Activating static release on $HostAlias..." -ForegroundColor Cyan
    ssh -o BatchMode=yes $HostAlias "sudo /srv/scripts/deploy-static.sh '$Project' '$Component' '$archiveName'"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Remote static deployment failed."
        exit 1
    }

    Write-Host "==> Done! Deployed $archiveName to $Project-$Component." -ForegroundColor Green
} finally {
    Remove-Item -Force $localArchive -ErrorAction SilentlyContinue
}
