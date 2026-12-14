# Atra Stones Admin

React 19 · TypeScript · Vite · Ant Design 6 (RTL, Persian) · TanStack Router + Query ·
React Hook Form + Zod · Zustand · Framer Motion · Recharts

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the folder structure and conventions.

---

## Local Development

```powershell
pnpm install
copy .env.example .env
pnpm run dev        # http://localhost:5173 (/api/* is proxied to http://127.0.0.1:8080)
pnpm run build      # Uses .env.production (VITE_API_URL=https://api.atrastones.ir)
```

---

## Production Architecture & Server Paths

| Item | Value / Path |
|---|---|
| **Domain** | `https://admin.atrastones.ir` |
| **Runtime** | Static SPA served directly by Caddy (0 MB Node/Bun RAM overhead) |
| **Systemd Service** | None needed (served by `caddy.service`) |
| **Active Release Symlink** | `/srv/atrastones/admin/current` |
| **Releases Directory** | `/srv/atrastones/admin/releases/` *(last 3 kept)* |
| **Production API URL** | Configured in `.env.production` (`VITE_API_URL=https://api.atrastones.ir`) |
| **Caddy Config** | `/etc/caddy/sites/atrastones-admin.caddy` (`try_files {path} /index.html`, gzip/zstd) |
| **Access Log** | `/var/log/apps/atrastones/caddy/admin-access.log` (20 MB roll, keep 5) |
| **Deploy Script on VPS** | `/srv/scripts/deploy-static.sh` |

---

## Deployment (Windows PowerShell + SSH Key)

Requires the `atrastones-vps` host alias in `~/.ssh/config` (using `~/.ssh/atrastones_deploy_ed25519`).

### Every Deploy (2 commands from `Admin/`)

```powershell
# 1. Build static SPA locally (automatically loads .env.production)
pnpm run build

# 2. Archive dist/, upload via scp, and swap /srv/atrastones/admin/current atomically (zero downtime)
.\scripts\deploy.ps1
```

### One-Time VPS Provisioning (Already Done)

```powershell
ssh atrastones-vps "sudo /srv/scripts/setup-service.sh --project atrastones --component admin --type static --domain admin.atrastones.ir"
```

---

## Production Operations & Rollback

```powershell
# Check active release
ssh atrastones-vps "readlink -f /srv/atrastones/admin/current"

# List stored releases
ssh atrastones-vps "ls -lt /srv/atrastones/admin/releases/"

# Manual rollback to a previous release directory
ssh atrastones-vps "sudo /srv/scripts/deploy-static.sh atrastones admin <previous-release-dir>"

# Tail Caddy access logs
ssh atrastones-vps "tail -f /var/log/apps/atrastones/caddy/admin-access.log"

# Check Caddy status
ssh atrastones-vps "sudo systemctl status caddy --no-pager"
```
