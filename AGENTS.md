# Quy ước repo thư viện

## Lệnh

- Chạy `npm test` để kiểm hợp đồng từ gốc repo.
- Chạy `node scripts/try.js books` để thử danh sách sách trên bản sao dữ liệu.
- Chạy `node scripts/try.js overdue` để thử danh sách quá hạn với ngày mặc định 18/12/2026.
- Chạy `node scripts/try.js search "du lieu"` để tìm sách theo tên hoặc tác giả trên bản sao dữ liệu.

## Cấu trúc thư mục

- `src/app.js` nhận tham số CLI, điều phối lệnh và in kết quả.
- `src/store.js` đọc ghi tệp JSON trong `data/` hoặc thư mục do APP_DATA chỉ định.
- `src/dates.js` lấy ngày hệ thống và xử lý phép tính ngày.
- `docs/contract.md` là hợp đồng CLI, được kiểm bằng `test/contract.test.js`.

## Quy ước code

- Dùng Node thuần, CommonJS và giữ giao diện hàm `run`.
- Đọc ghi JSON qua `readData` và `writeData`. Lấy ngày hiện tại qua `today()` và định dạng ngày qua `formatDate`.
- Giữ đúng từng chữ, luồng in, mã thoát và thứ tự kiểm lỗi trong hợp đồng. Kiểm đủ điều kiện trước khi ghi dữ liệu.

## Không được làm

- Không sửa tay `data/`. Khi thử lệnh ghi dữ liệu, dùng `scripts/try.js` với tham số tương ứng.
- Không sửa `docs/contract.md` hoặc `test/contract.test.js`, không cài gói npm.
- Agent được giao triển khai dừng sau khi báo kết quả kiểm, không tự commit.
