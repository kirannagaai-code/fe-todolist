# Mobile Phase 06 – API Integration, State and Secure Forms

## Goal
Connect mobile screens to the backend with secure session handling.

## Tasks
1. Configure TanStack Query and query key conventions.
2. Implement typed API functions.
3. Implement registration, login, logout and session restoration.
4. Store refresh credentials with Expo SecureStore.
5. Keep access tokens in memory where practical and refresh via backend contract.
6. Implement protected route handling.
7. Integrate React Hook Form + Zod.
8. Add retry and network error behaviour appropriate to mobile.
9. Implement search/filter/pagination.
10. Ensure mutations update/invalidate queries consistently.
11. Add offline/network unavailable messaging; do not imply full offline editing unless synchronization is designed and implemented.

## Acceptance criteria
- Tokens are not stored in AsyncStorage.
- Logout clears secure session data.
- Expired/revoked sessions are handled safely.
- API errors are shown in usable language.
- No duplicate server state is maintained in Zustand.
