Người duyệt: Hà Thị Minh Trang · Trạng thái: đã duyệt

# Quản lý thư viện câu lạc bộ đọc sách

## User story

Là người phụ trách thư viện câu lạc bộ, mình muốn ghi mượn trả, xem phiếu quá hạn và tìm nhanh theo tên sách hoặc tác giả, để biết ai cần trả sách và trả lời bạn đọc còn bao nhiêu bản.

## Hành vi

Bốn lệnh gốc giữ nguyên hợp đồng trong `docs/contract.md`. Mã đầu vào bỏ khoảng trắng hai đầu và không phân biệt hoa thường. Khi không tìm thấy mã, câu lỗi giữ nguyên chữ người dùng đã gõ sau khi bỏ khoảng trắng hai đầu. Lỗi đối với một lệnh in một dòng vào stderr, mã thoát 1 và giữ nguyên dữ liệu. Lệnh thiếu tên hoặc không tồn tại in khối cách dùng. Lệnh thành công in vào stdout, mã thoát 0.

`borrow` xét lần lượt thiếu tham số, sách không tồn tại, bạn đọc không tồn tại, bạn đọc có phiếu quá hạn, bạn đọc đang giữ ít nhất 3 cuốn, sách hết bản. Phiếu mới lấy số lớn nhất hiện có cộng một, đệm ít nhất ba chữ số, dùng ngày hôm nay làm ngày mượn, hạn trả sau 14 ngày và ngày trả là null. `return` xét lần lượt thiếu mã, phiếu không tồn tại và phiếu đã trả, rồi mới ghi ngày trả. Phiếu đến hạn hôm nay chưa quá hạn. `overdue` chỉ liệt kê phiếu chưa trả và đã qua hạn, sắp xếp theo hạn rồi theo mã phiếu. Mọi phép tính lấy hôm nay từ `today()`.

`search <từ khóa>` bỏ khoảng trắng hai đầu, chuyển về chữ thường và bỏ dấu tiếng Việt, kể cả quy đổi đ thành d. Tìm chuỗi con trong tên sách hoặc tên tác giả. Cụm từ nhiều chữ được so khớp liền nhau trong một trường. Lệnh nhận một đối số từ khóa, dùng dấu ngoặc kép khi nhập nhiều chữ. Kết quả giữ thứ tự của dữ liệu, mỗi sách xuất hiện một lần, kể cả sách hết bản. Mỗi dòng và số bản còn dùng cùng định dạng và phép tính như `books`. Lệnh chỉ đọc dữ liệu. Khối cách dùng có thêm một dòng cho `search`.

## Tiêu chí chấp nhận

1. `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`, `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`, `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0.
2. `node scripts/try.js borrow S03 BD05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
3. `node scripts/try.js borrow " s03 " " bd05 " + borrow S03 BD05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` (mã thoát 0), `Đã tạo phiếu PM011: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
4. `node scripts/try.js borrow S99` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1.
5. `node scripts/try.js borrow " s99 " BD99` → `Không có sách s99` → mã thoát 1.
6. `node scripts/try.js borrow S02 " bd99 "` → `Không có bạn đọc bd99` → mã thoát 1.
7. `node scripts/try.js borrow S02 bd04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1.
8. `node scripts/try.js borrow S02 bd03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1.
9. `node scripts/try.js borrow s02 BD05` → `Sách S02 đã hết bản` → mã thoát 1.
10. `node scripts/try.js borrow S02 BD05 + borrow S03 BD05` → `Sách S02 đã hết bản` (mã thoát 1), `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
11. `node scripts/try.js return " pm008 "` → `Đã trả phiếu PM008: S01 của BD05` → mã thoát 0.
12. `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0.
13. `node scripts/try.js return` → `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1.
14. `node scripts/try.js return " pm999 "` → `Không có phiếu pm999` → mã thoát 1.
15. `node scripts/try.js return pm001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1.
16. `node scripts/try.js return PM004 + return pm004` → `Đã trả phiếu PM004: S03 của BD03` (mã thoát 0), `Phiếu PM004 đã trả ngày 18/12/2026` → mã thoát 1.
17. `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0.
18. `node scripts/try.js return PM003 + return PM009 + overdue` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` (mã thoát 0), `Đã trả phiếu PM009: S07 của BD02 (trễ 3 ngày)` (mã thoát 0), `Không có phiếu quá hạn` → mã thoát 0.
19. `node scripts/try.js search " MANG "` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0.
20. `node scripts/try.js search hun` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0.
21. `node scripts/try.js search "du lieu"` → `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2` → mã thoát 0.
22. `node scripts/try.js search "do hoang"` → `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` → mã thoát 0.
23. `node scripts/try.js search blockchain` → `Không tìm thấy sách phù hợp` → mã thoát 0.
24. `node scripts/try.js search " "` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1.
25. `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1.
26. `node scripts/try.js borrow S03 BD05 + search mang` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` (mã thoát 0), `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3` → mã thoát 0.

## Ngoài phạm vi

- Thêm hoặc chỉnh sửa sách, tác giả, danh sách bạn đọc hay bộ từ khóa chủ đề bằng CLI.
- Gợi ý từ gần đúng, tìm đồng nghĩa, phân trang hoặc xếp hạng theo độ liên quan.
