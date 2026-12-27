# SG Dietzenbach · Pickleball Freundschaft (2 Courts · 4 Spieler)

Webapp ghi điểm giải giao hữu **4 VĐV/đội · 2 sân song song (3 lượt × 2 sân = 6 cặp đôi Liga Süd West / Gamma Pickleball)**, hỗ trợ nhập **điểm DUPR**, phân quyền **Ghi điểm / Admin** bằng mật khẩu trong `.env`, và in **biên bản A4 ngang**.

## Phân quyền & `.env`

Copy `.env.example` sang `.env` và đặt mật khẩu thật (file `.env` đã nằm trong `.gitignore`, **không commit**):

```bash
cp .env.example .env
```

Biến môi trường:
- `SCORER_PASSWORD`: mật khẩu cho role **Ghi điểm** (chỉ role này mới được ghi/sửa/xóa điểm số trận đấu qua `PUT /api/score`).
- `ADMIN_PASSWORD`: mật khẩu cho role **Admin** (nhập tên đội, tên VĐV, điểm DUPR, `Pos.*`, thể thức, luật điểm, reset dữ liệu qua `PUT /api/admin/state`).
- `SESSION_SECRET`: chuỗi bí mật tối thiểu 32 ký tự để ký session cookie `HttpOnly; SameSite=Strict`.
- `PORT`: cổng chạy local (mặc định `3000`).

> **Viewer** (chưa đăng nhập): chỉ xem bảng điểm trực tiếp, lịch 2 sân, đội hình & DUPR, bảng tổng kết, và xuất/in A4.

## Chạy local (không cần cài package)

```bash
node server.mjs
```

Mở trình duyệt tại `http://localhost:3000`. Dữ liệu được lưu tự động tại `data/state.json` (tự đồng bộ giữa các điện thoại ở Sân 1, Sân 2 và bàn BTC mỗi 6 giây).

## Deploy Vercel

Project kèm sẵn thư mục `api/` (`auth.js`, `state.js`, `score.js`, `protocol.js`, `admin/state.js`) cho Vercel Serverless Functions. Khi deploy, thêm `SCORER_PASSWORD`, `ADMIN_PASSWORD`, `SESSION_SECRET` (và `BLOB_READ_WRITE_TOKEN` nếu bật Vercel Blob để lưu trữ bền vững) trong **Vercel Environment Variables**.
