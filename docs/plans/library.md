# Kế hoạch triển khai thư viện

**Spec:** `docs/specs/library.md`

### Task 1: Hiển thị danh sách sách

**Files:**

- Create: `src/catalog.js`
- Modify: `src/app.js`

**Interfaces:**

- Consumes: `readData` trong `src/store.js`.
- Produces: `copiesLeft(book, loans)`, `formatBook(book, loans)` và nhánh CLI `books`.

1. Tính số bản còn bằng cách trừ phiếu có cùng mã sách và ngày trả là null.
2. Định dạng dòng sách tại catalog. Lệnh books đọc danh mục và phiếu mượn rồi in theo thứ tự gốc.

Tiêu chí 1.
- Run: `node scripts/try.js books`
- Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`, `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`, `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`. Mã thoát 0.

- Run: `npm test`
- Expected: 4 pass, 14 fail ở các lệnh chưa triển khai. Ca chuỗi mượn lỗi rồi liệt kê chỉ đối chiếu đầu ra của books.

3. Dừng và báo kết quả để người duyệt đọc diff.

### Task 2: Tạo phiếu mượn

**Files:**

- Modify: `src/app.js`

**Interfaces:**

- Consumes: `copiesLeft(book, loans)` từ Task 1 và hàm ngày, tệp JSON trong khung.
- Produces: `findByCode(items, code)`, `isOverdue(loan, date)`, `failure(message)` và nhánh CLI `borrow`.

1. Bỏ khoảng trắng mã đầu vào và kiểm lần lượt sáu lỗi theo hợp đồng. Tra cứu không phân biệt hoa thường. In mã đã cắt khoảng trắng trong câu báo mã không tồn tại.
2. Chỉ khi qua hết điều kiện mới cấp mã theo số lớn nhất và ghi phiếu, sử dụng ngày mượn từ today và hạn 14 ngày.

Tiêu chí 2.
- Run: `node scripts/try.js borrow S03 BD05`
- Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`. Mã thoát 0.

Tiêu chí 3.
- Run: `node scripts/try.js borrow " s03 " " bd05 " + borrow S03 BD05`
- Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` (mã thoát 0), `Đã tạo phiếu PM011: S03 cho BD05, hạn trả 01/01/2027`. Mã thoát 0.

Tiêu chí 4.
- Run: `node scripts/try.js borrow S99`
- Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`. Mã thoát 1.

Tiêu chí 5.
- Run: `node scripts/try.js borrow " s99 " BD99`
- Expected: `Không có sách s99`. Mã thoát 1.

Tiêu chí 6.
- Run: `node scripts/try.js borrow S02 " bd99 "`
- Expected: `Không có bạn đọc bd99`. Mã thoát 1.

Tiêu chí 7.
- Run: `node scripts/try.js borrow S02 bd04`
- Expected: `BD04 có sách quá hạn, cần trả trước khi mượn`. Mã thoát 1.

Tiêu chí 8.
- Run: `node scripts/try.js borrow S02 bd03`
- Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được`. Mã thoát 1.

Tiêu chí 9.
- Run: `node scripts/try.js borrow s02 BD05`
- Expected: `Sách S02 đã hết bản`. Mã thoát 1.

Tiêu chí 10.
- Run: `node scripts/try.js borrow S02 BD05 + borrow S03 BD05`
- Expected: `Sách S02 đã hết bản` (mã thoát 1), `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`. Mã thoát 0.

- Run: `npm test`
- Expected: 12 pass, 6 fail ở các lệnh chưa triển khai.

3. Dừng và báo kết quả để người duyệt đọc diff.

### Task 3: Ghi nhận trả sách

**Files:**

- Modify: `src/app.js`

**Interfaces:**

- Consumes: `findByCode(items, code)`, `failure(message)` từ Task 2 và hàm ngày trong khung.
- Produces: Nhánh CLI `return` và cập nhật ngày trả phiếu.

1. Kiểm thiếu mã, phiếu không tồn tại và phiếu đã trả theo thứ tự.
2. Ghi ngày hôm nay rồi in đúng mã sách và bạn đọc. Chỉ thêm số ngày trễ nếu lớn hơn 0.

Tiêu chí 11.
- Run: `node scripts/try.js return " pm008 "`
- Expected: `Đã trả phiếu PM008: S01 của BD05`. Mã thoát 0.

Tiêu chí 12.
- Run: `node scripts/try.js return PM003`
- Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`. Mã thoát 0.

Tiêu chí 13.
- Run: `node scripts/try.js return`
- Expected: `Cách dùng: node src/app.js return <mã phiếu>`. Mã thoát 1.

Tiêu chí 14.
- Run: `node scripts/try.js return " pm999 "`
- Expected: `Không có phiếu pm999`. Mã thoát 1.

Tiêu chí 15.
- Run: `node scripts/try.js return pm001`
- Expected: `Phiếu PM001 đã trả ngày 02/12/2026`. Mã thoát 1.

Tiêu chí 16.
- Run: `node scripts/try.js return PM004 + return pm004`
- Expected: `Đã trả phiếu PM004: S03 của BD03` (mã thoát 0), `Phiếu PM004 đã trả ngày 18/12/2026`. Mã thoát 1.

- Run: `npm test`
- Expected: 16 pass, 2 fail ở các lệnh chưa triển khai.

3. Dừng và báo kết quả để người duyệt đọc diff.

### Task 4: Liệt kê phiếu quá hạn

**Files:**

- Modify: `src/app.js`

**Interfaces:**

- Consumes: `isOverdue(loan, date)` từ Task 2 và hàm ngày trong khung.
- Produces: Nhánh CLI `overdue` với danh sách có thứ tự.

1. Lọc phiếu chưa trả với hạn trước hôm nay. Sắp xếp hạn sớm trước, nếu cùng hạn thì theo mã phiếu.
2. Định dạng ngày, tính số ngày trễ và in thông báo riêng khi danh sách rỗng.

Tiêu chí 17.
- Run: `node scripts/try.js overdue`
- Expected: `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`. Mã thoát 0.

Tiêu chí 18.
- Run: `node scripts/try.js return PM003 + return PM009 + overdue`
- Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` (mã thoát 0), `Đã trả phiếu PM009: S07 của BD02 (trễ 3 ngày)` (mã thoát 0), `Không có phiếu quá hạn`. Mã thoát 0.

- Run: `TODAY=2026-12-10 node scripts/try.js overdue`
- Expected: `Không có phiếu quá hạn`. Mã thoát 0.

- Run: `npm test`
- Expected: 18 pass, 0 fail.

3. Dừng và báo kết quả để người duyệt đọc diff.

### Task 5: Tìm sách theo tên hoặc tác giả

**Files:**

- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**

- Consumes: `formatBook(book, loans)` từ Task 1 và `failure(message)` từ Task 2.
- Produces: Nhánh CLI `search`, dòng cách dùng và ví dụ chạy trong AGENTS.md.

1. Nhận đúng một đối số và loại trường hợp thiếu hoặc chỉ có khoảng trắng.
2. Chuẩn hóa từ khóa, tên và tác giả về chữ thường không dấu. Lọc theo chuỗi con trong một trong hai trường.
3. Định dạng theo catalog, giữ thứ tự dữ liệu và giữ sách hết bản. Thêm lệnh vào khối cách dùng và mục Lệnh của quy ước.

Tiêu chí 19.
- Run: `node scripts/try.js search " MANG "`
- Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`. Mã thoát 0.

Tiêu chí 20.
- Run: `node scripts/try.js search hun`
- Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`. Mã thoát 0.

Tiêu chí 21.
- Run: `node scripts/try.js search "du lieu"`
- Expected: `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`. Mã thoát 0.

Tiêu chí 22.
- Run: `node scripts/try.js search "do hoang"`
- Expected: `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`. Mã thoát 0.

Tiêu chí 23.
- Run: `node scripts/try.js search blockchain`
- Expected: `Không tìm thấy sách phù hợp`. Mã thoát 0.

Tiêu chí 24.
- Run: `node scripts/try.js search " "`
- Expected: `Cách dùng: node src/app.js search <từ khóa>`. Mã thoát 1.

Tiêu chí 25.
- Run: `node scripts/try.js search`
- Expected: `Cách dùng: node src/app.js search <từ khóa>`. Mã thoát 1.

Tiêu chí 26.
- Run: `node scripts/try.js borrow S03 BD05 + search mang`
- Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` (mã thoát 0), `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`. Mã thoát 0.

- Run: `node scripts/try.js khong-co-lenh`
- Expected: Dòng đầu `Cách dùng:` và có dòng `node src/app.js search <từ khóa>        tìm theo tên sách hoặc tác giả`. Mã thoát 1.

- Run: `npm test`
- Expected: 18 pass, 0 fail.

4. Dừng và báo kết quả để người duyệt đọc diff.
