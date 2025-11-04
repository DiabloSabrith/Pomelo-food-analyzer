## Pomelo - анализ состава продуктов

Link to the website: [Pomelo - Food analyzer](https://pomelo.colorbit.ru)

This is an app for analyzing product ingredients using photos or text!
Take a photo of the composition label and get a detailed report:
- dangerous E-additives
- allergens
- sugar
- preservatives
- meat
- alcohol
- haram, and halal.

Technologies used:
Typescript, React, NextJS, Mobx, Tanstack-query, Tailwind, HeroUI,
NestJS, Python, Kafka, Docker, Prisma, PostgreSQL, Redis, MinIO, Grafana, Prometheus, Loki, Promtail,
Microservices, Monorepository.

### Prerequisites
Setup WSL 2 (for example Ubuntu) and install Docker. In setting select WSL 2 integration with Ubuntu.
WSL 2 + Docker setup guide: https://dev.to/kristarking/setting-up-docker-on-windows-with-wsl2-3cje

### Installation

1. Clone repository
```bash
git clone https://github.com/Color-Kat/Pomelo-food-analyzer.git ./Pomelo-food-analyzer
```

2. Copy `.env.example` to `.env` and fill in the necessary environment variables.
You can request secret keys from @ColorKat.

3. **Development mode:**
```bash
docker compose up --build
```

4. **Production mode:**
```bash
docker compose -f docker-compose.prod.yml up --build
```

5. Wait until message `Application is running on: http://localhost:3000` appears in the console.

6. Ping all microservices through kafka: open in browser [http://localhost:3000/ping](http://localhost:3000/ping)

### Troubleshooting
If you face issues try to look for solutions in [troubleshooting.md](./troubleshooting.md)

## Installation on MacOS (colima)
```bash
colima start --cpu 6 --memory 6
docker compose up --build
```

### Microservices
All microservices are located in the `./apps` directory.
- [web](./apps/web/readme.md) (NextJS)
- [api-gateway](./apps/api-gateway/readme.md) (NestJS)
- [account](./apps/account/readme.md) (NestJS)
- [scan](./apps/scan/readme.md) (NestJS)
- [product-analyzer](./apps/product-analyzer/readme.md) (NestJS)
- [ingredients-recognition](./apps/ingredients-recognition/readme.md) (Python, OCR)

### Architecture
[figma](https://www.figma.com/design/puJfactcNzWSTbfW4iuSxL/%D0%90%D1%80%D1%85%D0%B8%D1%82%D0%B5%D0%BA%D1%82%D1%83%D1%80%D0%B0-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0?node-id=0-1&p=f&t=qaFGUs4wJW01w8yu-0)

### Logging and metrics
I use grafana stack for logs and metrics (Grafana, Loki, Promtail, Prometheus).
To run application with logs and metrics, add corresponding flag:
```bash
docker compose --profile monitoring up
```
