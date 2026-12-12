# Tiệm bánh: quản lý danh sách bánh bằng Google Sheet

Cả 3 mẫu web (`/tiem-banh/am/`, `/vui/`, `/tinh/`) đọc danh sách bánh từ một Google Sheet. Nhân viên thêm, sửa, xoá bánh
ngay trong bảng tính; web tự cập nhật, không cần sửa code hay build lại.

## Cài đặt một lần

1. Mở Google Sheets, tạo bảng tính mới, chọn **Tệp → Nhập → Tải lên** và chọn file
   [`tiem-banh-mau-banh.csv`](tiem-banh-mau-banh.csv) (52 bánh mẫu). Chọn "Thay thế bảng tính hiện tại".
2. **Tệp → Chia sẻ → Công bố lên web**. Chọn trang tính đầu tiên, định dạng **Giá trị được phân tách bằng dấu phẩy
   (.csv)**, bấm **Công bố**, rồi sao chép đường link (dạng `https://docs.google.com/spreadsheets/d/e/…/pub?…output=csv`).
3. Dán link đó vào `sheetCsvUrl` trong `apps/web/src/scripts/bakery/config.ts`, rồi build và đưa web lên như thường.

Từ đó mỗi lần sửa sheet, web hiện bản mới sau vài phút (Google cập nhật bản công bố khoảng 5 phút một lần).

## Các cột

Tên cột viết có dấu hay không đều được, thứ tự cột không quan trọng. Dòng nào thiếu **Mã**, **Tên** hoặc **Giá** sẽ bị bỏ
qua. Bánh ở dòng trên được xếp trước khi khách chọn "Phổ biến", nên đặt mẫu bán chạy lên đầu.

| Cột      | Bắt buộc | Viết thế nào                                                                                                               |
| -------- | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Mã       | có       | Mã riêng của bánh, không trùng: `M001`, `BX12`…                                                                            |
| Tên      | có       | Tên bánh hiện trên web                                                                                                     |
| Giá      | có       | Giá thấp nhất (size nhỏ nhất): `450000`, `450.000`, `450k` hay `1,2tr` đều được                                            |
| Chủ đề   |          | Một hoặc nhiều, cách nhau bằng dấu phẩy: `Công chúa, Kỳ lân`                                                               |
| Dành cho |          | `Bé gái`, `Bé trai`, `Người lớn`, `Người yêu`, `Bố mẹ & ông bà`                                                            |
| Dịp      |          | `Sinh nhật`, `Thôi nôi & đầy tháng`, `Kỷ niệm`, `8/3 & 20/10`, `Lễ & Tết`                                                  |
| Kiểu     |          | `Kem tươi`, `Mousse`, `Tạo hình`, `Bánh tầng`, `Bánh mini (bento)`, `Set cupcake`                                          |
| Tầng     |          | `1`, `2` hoặc `3` (chỉ dùng khi chưa có ảnh, để vẽ hình minh hoạ)                                                          |
| Màu      |          | Màu hình minh hoạ khi chưa có ảnh: Hồng, Tím, Xanh mint, Xanh dương, Đỏ, Nâu, Vàng, Xanh ngọc, Kem, Xanh đậm, Xanh lá      |
| Ảnh      |          | Link ảnh bánh (bắt đầu bằng `https://`). Ảnh trên Google Drive: chia sẻ "Bất kỳ ai có đường liên kết" rồi dán link chia sẻ |
| Ghi chú  |          | Lời tiệm muốn nói riêng về mẫu này, hiện trong cửa sổ chi tiết bánh                                                        |

Chủ đề, dịp, kiểu… phải viết đúng tên trong danh sách trên (không cần dấu). Muốn thêm chủ đề mới (ví dụ "Hello Kitty")
thì nhờ người làm web thêm vào `FACETS` trong `catalog.ts`, vì mỗi chủ đề có biểu tượng và từ khoá tìm kiếm riêng.

## Liên hệ

Cũng trong `config.ts`: điền `zalo` (số điện thoại Zalo), `messenger` (tên trang Facebook sau `m.me/`), `phone`,
`phoneLabel`, `address`, rồi đổi `demo: true` thành `demo: false`. Khi còn `demo: true`, các nút Zalo, Messenger và Gọi
chỉ hiện thông báo "bản demo", không mở gì.
