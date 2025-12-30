## Next Shop (Next.js 15 + MySQL) via Docker Compose

### 需求
- Docker Desktop（支援 `docker compose`）

### 一鍵啟動

```bash
docker compose up --build
```

### 服務
- Web（Next.js 15.0.0）: `http://localhost:3000`
- MySQL: `localhost:3306`

### 預設帳密（僅供本機開發）
- MySQL root: `rootpw`
- DB: `shopdb`
- User: `shop`
- Password: `shop_pw`

### 初始化資料
- MySQL schema + seed：`mysql/init/01_schema.sql`

### 修改 schema / seed 後如何套用？
MySQL 只會在「第一次建立資料 volume」時執行 `mysql/init/*.sql`。

- 如果你已經跑過一次 `docker compose up`，想讓新的 table / seed 生效，請重建 volume：

```bash
docker compose down -v
docker compose up --build
```


