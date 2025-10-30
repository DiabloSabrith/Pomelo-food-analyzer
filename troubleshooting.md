# Troubleshooting Guide
### Go inside not running container

If you face error `next not found` in web microservice, try `npm install` inside web container.
```
docker compose run --rm web sh
```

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