# Contracts pattern
Every contract is a namespace that combines several things:
- path - relative path to endpoint (for example: /auth/login)
- getPath - function that generates dynamic path (for example: (id) => `/scans/${id}`)
- url - full url to microservice endpoint
- getUrl - function that generates dynamic url (for example: (id) => `http://localhost:3000/scans/${id}`)
- Request - class-validator class that describes a Body format and validation rules
- Response - class that describes an endpoint response format