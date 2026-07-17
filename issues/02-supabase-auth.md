# 02 — Supabase Auth — Sign-up, Sign-in, Session, AuthGuard

## What to build

Deliver a fully working end-to-end authentication flow: a user can sign up, sign in (email + Google OAuth), stay authenticated across page refreshes, and sign out. Protected API routes reject unauthenticated requests.

**Backend:** Add a NestJS `AuthModule` containing an `AuthGuard` that validates the Supabase JWT from the `Authorization: Bearer <token>` header on every protected route. The guard should attach the decoded user to the request context for downstream modules.

**Frontend:** Add `@supabase/ssr` and implement cookie-based session management in the Next.js App Router (middleware + server-side client). Create the auth route group `app/(auth)/login` with sign-in and sign-up forms built using shadcn/ui `FieldGroup`, `Field`, `Input`, and `Button` components. On successful auth, redirect to `app/(dashboard)/chat`. On sign-out, redirect to `/login`. Show field-level validation errors using `data-invalid` on `Field` and `aria-invalid` on the control.

**Shared:** Add `LoginSchema` and `SignUpSchema` Zod definitions in `libs/shared`.

No user profile page or account settings — auth only.

## Acceptance criteria

- [ ] A new user can sign up with email + password and is redirected to the dashboard
- [ ] An existing user can sign in with email + password
- [ ] A user can sign in via Google OAuth (Supabase provider)
- [ ] Session persists across a full browser refresh (cookie-based, not localStorage)
- [ ] Signed-out user visiting a dashboard route is redirected to `/login`
- [ ] Signed-in user visiting `/login` is redirected to `/chat`
- [ ] Sign-out clears the session and redirects to `/login`
- [ ] All NestJS API routes decorated with `AuthGuard` return `401` for missing/invalid tokens
- [ ] Auth forms show inline validation errors on bad input (empty fields, invalid email format)
- [ ] `LoginSchema` and `SignUpSchema` Zod schemas exist in `libs/shared` and are used by both the NestJS controller and the frontend form

## Blocked by

- `01-nx-workspace-scaffold.md`

## Status
Pending
