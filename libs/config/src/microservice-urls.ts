export const microserviceUrls = {
    // Url of Web container inside docker
    web: `${process.env.WEB_HOST || 'http://localhost'}:${process.env.WEB_PORT || '3000'}`,

    // Url of public api (api-gateway)
    api: `${process.env.API_URL || 'http://localhost:3000'}`,

    // Url of Api-gateway microservice inside docker network
    apiGateway: `${process.env.API_GATEWAY_HOST || 'http://localhost'}:${process.env.API_GATEWAY_PORT || '3000'}`,

    // Url of Account microservice inside docker network
    account: `${process.env.ACCOUNT_HOST || 'http://localhost'}:${process.env.ACCOUNT_PORT || '3010'}`,

    // Url of Scan microservice inside docker network
    scan: `${process.env.SCAN_HOST || 'http://localhost'}:${process.env.SCAN_PORT || '3020'}`,

    // Url of Product-Analyzer microservice inside docker network
    productAnalyzer: `${process.env.PRODUCT_ANALYZER_GATEWAY_HOST || 'http://localhost'}:${process.env.PRODUCT_ANALYZER_PORT || '3030'}`,

    // Url of Ingredients-recognition microservice inside docker network
    ingredientsRecognition: `${process.env.INGREDIENTS_RECOGNITION_GATEWAY_HOST || 'http://localhost'}:${process.env.INGREDIENTS_RECOGNITION_PORT || '3040'}`,

    // Url of Billing microservice inside docker network
    billing: `${process.env.BILLING_HOST || 'http://localhost'}:${process.env.BILLING_PORT || '3050'}`,
}