# Web Phase 08 – Build and Release

## Goal
Prepare the web client for staging and production deployment.

## Tasks
1. Configure development, staging and production environment values.
2. Ensure secrets are not embedded in frontend bundles.
3. Configure production build and static hosting.
4. Configure SPA fallback/rewrite rules for client-side routes.
5. Configure HTTPS and allowed backend origins.
6. Add CI for install, typecheck, lint, tests and build.
7. Add source-map policy and error reporting decision.
8. Run staging smoke tests against staging backend.
9. Document release and rollback procedure.
10. Update web README with deployment instructions.

## Acceptance criteria
- Production build completes.
- Direct navigation to nested routes works.
- No secret is exposed in browser bundle.
- Staging smoke tests pass.
- Release and rollback steps are documented.
