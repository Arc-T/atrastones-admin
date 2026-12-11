# Architecture

Feature-first, with strictly one-directional dependencies:

```
routes  ->  features  ->  shared  ->  core
```

A layer may import only from layers to its right. `features` never import each other
except through a feature's `index.ts` (its public API).

```
src/
├── app/            composition root: providers, theme, query client, router, global css
├── core/           framework-agnostic infrastructure (no UI)
│   ├── api/        http-client (axios + interceptors), ApiError, createCrudApi, query keys
│   ├── auth/       auth store (JWT), permissions
│   ├── config/     env
│   ├── lib/        formatting, notify bridge
│   └── types/      Page / PageParams
├── shared/         reusable UI, no business knowledge
│   ├── components/ data-table, form fields, PageHeader, QueryBoundary ...
│   └── layouts/    AdminLayout, navigation config
├── features/<name>/
│   ├── <name>.types.ts     backend contracts
│   ├── <name>.api.ts       pure HTTP functions (no React)
│   ├── <name>.hooks.ts     react-query hooks (queries + mutations + toasts)
│   ├── <name>.schema.ts    zod schema + form value type (validation messages)
│   ├── <name>.mapper.ts    form values <-> API requests
│   ├── components/         form, columns hook, small widgets
│   ├── pages/              List / Create / Edit: only compose the pieces above
│   └── index.ts            public API (pages + anything other features may use)
└── routes/         TanStack file-based routes; thin: guards + `component: XPage`
```

## Request flow

`Page` -> hook (`useTags`) -> api (`tagsApi.list`) -> `http` (token, timeout, error mapping)

- Errors are normalized once into `ApiError` in the axios interceptor.
- Failed mutations toast globally (`app/query-client.ts`); backend `fieldErrors`
  are shown under the matching inputs by `useServerFieldErrors`.
- A 401 with a stored token logs out and redirects (`onUnauthorized`, registered in `app/router.ts`).

## DataTable

`DataTable` is purely presentational. `useTableState` owns page / size / sort / debounced search;
the feature page turns it into a request:

```ts
const state = useTableState()
const query = useTags({ ...state.params, name: state.search })   // ?page=0&size=10&sort=name,asc&name=...
<DataTable query={query} columns={columns} state={state} />
```

## Adding a feature

Copy `features/tags`, rename, adjust types/schema/columns, then add three thin files under
`routes/_admin/<name>/` (`index.tsx`, `create.tsx`, `$id/edit.tsx`) and a `NAV_ITEMS` entry.
