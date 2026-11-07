# Web application — planned

M2 owns the first live implementation, after the M1 vision feasibility check.
Use a React/TypeScript browser client (Vite recommended) for the phone sender and
laptop/tablet receiver routes. Preserve a useful plain-mirror fallback whenever
the selected style/view has no validated guidance.

M3 adds the photo preview and four-style selection flow. Consume `packages/shared`
types and `packages/guidance`; use runtime-validated transport messages.
Read [product requirements](../../docs/product.md) and
[architecture](../../docs/architecture.md) before adding dependencies.

No web application or `npm run dev` command exists yet.
