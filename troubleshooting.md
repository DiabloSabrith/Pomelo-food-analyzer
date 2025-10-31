# Troubleshooting Guide
### Next not dound

If you face error `next not found` in web microservice,
go inside not running **web** container:
```
docker compose run --rm web sh
```
And run `npm install` to install dependencies manually.

### KafkaJSError
In dev mode sometimes Kafka starts after microservices try to connect to it
and microservices throw `KafkaJSError: Failed to connect to Kafka broker` error.
To fix it, simply restart the microservice containers that throw this error.
But the easiest wey to do it is to use hot reload:
just change [libs/kafka/src/index.ts](./libs/kafka/src/index.ts) file and save it,
so all microservices that use kafka lib will restart automatically.

### Fix nginx 443 error on VPS
```bash
sudo systemctl stop nginx
sudo pkill -9 nginx
sudo systemctl start nginx
```

### Renew certbot SSL certificate
We should use `--nginx` flag to renew the certificate for nginx server.
Otherwise, it will give error like TCP 80 port is already in use.
```bash
certbot renew --nginx
```

### Edit certbot renewal configuration
```bash
sudo nano /etc/letsencrypt/renewal/pomelo.colorbit.ru.conf
```

### Fix permission denied
```bash
sudo chown -R $USER:$USER /home/colorkat/projects 
```