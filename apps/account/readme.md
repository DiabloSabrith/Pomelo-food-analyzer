# Account microservice
This microservice will manage authorization 
and information about user's account, e.g name, preferences, settings.

### How it works?
In Auth module we have:
- passport/local strategy for /auth/login and /auth/register endpoint. 
Using LocalAuthGuard we check email+password and return access_token.
- For protected routes we use JwtAuthGuard.
