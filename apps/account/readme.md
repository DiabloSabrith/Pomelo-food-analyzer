# Account microservice
This microservice will manage authorization 
and information about user's account, e.g name, preferences, settings.

### How it works?
In Auth module we have:
- passport/local strategy for /auth/login and /auth/register endpoint. 
Using LocalAuthGuard we check email+password and return access_token.
- For protected routes we use JwtAuthGuard.

### How to use it?
To use it you should proxy all routes in your microservice (api-gateway for example).
```bash
npm i http-proxy-middleware
```
[Example of proxy auth implementation](./example)

Also, you can use [auth-library](../../libs/auth) with guards and other useful staffs