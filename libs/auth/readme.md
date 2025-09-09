### Docs
`AuthGuard` - protect route for auth users + enrich `req.user` object.

`@GetUser()` - get full auth user object.

`@GetUser('field')` - get `field` of auth user

`@GetUserId()` - get userId of auth user 

`@hasPermission(['permission_key']) + PermissionGuard` - protect route for users with permissions

`@hasRole(['role_key']) + RolesGuard` - protect route for users with roles

`UserMiddleware` - connect this middleware to routes where you need get userId, and you don't want to use AuthGuard. 
Potentially, it can be connected globally,
but then every request will make http request to account microservice.

