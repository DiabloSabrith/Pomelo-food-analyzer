# Account microservice
This microservice will manage authorization 
and information about user's account, e.g name, preferences, settings.

### Features
- Email+password auth passport/local strategy for /auth/login and /auth/register endpoints. 
Using LocalAuthGuard we check email+password and return access_token.
- Auth with social network (google)
- Use JWT token from cookies to authentification
- Use JWT Refresh token to generate a new pair of tokens
- Logout current session (delete cookie)
- Logout all sessions (revoke all user's tokens)
- Email verification (also using jwt)
- Password reset (also using jwt + revoke all tokens)
- DB tables: users (all auth info), account (additional info about user), roles + permissions
- Auto roles and permissions seeding
- libs/auth - decorators @Auth, @Role, @Permission for protecting endpoints
- Guest authorization. Pass `{fingerprint: 'browser fingerprint'}` to `/auth/guest` to create unique guestId (using it you can set limits for one guest that are hard to bypass as far as fingerprint stays the same.). 
- `@GetGuestId()` decorator

### How to use it (Backend)?
To use it you should proxy all routes in your microservice (api-gateway for example).
```bash
npm i http-proxy-middleware
```
[Example of proxy auth implementation](./example)

And then you can use [auth-library](../../libs/auth) with guards and other useful staffs to protect your routes.

### How to use it (Frontend)?
Use NEXT_PUBLIC_API_URL env var to get address of api.

All endpoints described by [`contract` files](../../libs/contracts/src/account).

Jwt tokens are stored in httpOnly cookies, so you won't worry about providing them for every request.

#### Guest auth
Use fingerprintJS to identify guest users even when cookies will be deleted.
Pass it to `/auth/guest` and create guest_id cookie.
If guest delete this cookie, you can restore guestId by browser fingerprint.
But be careful, there might be collisions :(
If you don't mind if guest can lose guestId when clear cookies, then you can 
pass `fingerprint: ''`, then guestId will be the same as far as cookie guestId exists