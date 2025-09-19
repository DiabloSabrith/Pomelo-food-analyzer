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