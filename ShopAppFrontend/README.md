# ShopApp Frontend

Angular frontend cho cac task cua Phap trong module `Order + Admin`.

## Man hinh

- `GET /checkout`: SP1-US12 - Tao don hang
- `GET /orders`: SP1-US13 - Xem trang thai/chi tiet don hang
- `GET /admin/orders`: SP1-AD04 - Admin xem danh sach don hang va cap nhat trang thai

## Chay local

Chay backend Spring Boot truoc:

```bash
cd ../ShopApp
sh mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=8081
```

Chay Angular:

```bash
cd ../ShopAppFrontend
npm install
npm start
```

Angular proxy `/api` ve `http://localhost:8081` trong `proxy.conf.json`.
Neu backend chay port khac, sua `target` trong file do.
