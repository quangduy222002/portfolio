# Tiệm bánh: quản lý danh sách bánh bằng Google Sheet

Cả 3 mẫu web (`/tiem-banh/am/`, `/vui/`, `/tinh/`) đọc danh sách bánh **và chủ đề** từ một Google Sheet có 2 trang tính:
**Bánh** và **Chủ đề**. Nhân viên thêm, sửa, xoá ngay trong bảng tính; web tự cập nhật, không cần sửa code hay build lại.

## Cài đặt một lần

1. Tải file [`tiem-banh-google-sheet.xlsx`](tiem-banh-google-sheet.xlsx) (52 bánh mẫu, 15 chủ đề) lên Google Drive của
   tiệm, mở nó rồi chọn **Tệp → Lưu dưới dạng Google Trang tính**. Từ giờ dùng bản Google Trang tính đó.
2. **Tệp → Chia sẻ → Công bố lên web**. Chọn trang tính **Bánh**, định dạng **Giá trị được phân tách bằng dấu phẩy
   (.csv)**, bấm **Công bố**, sao chép link (dạng `https://docs.google.com/spreadsheets/d/e/…/pub?gid=…&output=csv`).
   Làm lại y vậy với trang tính **Chủ đề** để có link thứ hai.
3. Dán link Bánh vào `sheetCsvUrl`, link Chủ đề vào `themesCsvUrl` trong `apps/web/src/scripts/bakery/config.ts`, rồi
   build và đưa web lên như thường. Bỏ trống `themesCsvUrl` thì web dùng 15 chủ đề có sẵn.

Từ đó mỗi lần sửa sheet, web hiện bản mới sau vài phút (Google cập nhật bản công bố khoảng 5 phút một lần).

## Trang tính Chủ đề

Mỗi dòng một chủ đề. Thứ tự dòng là thứ tự trên web: 4 dòng đầu hiện ở "Hay tìm", 8 dòng đầu thành ô chủ đề ở mẫu Ấm áp,
6 dòng đầu ở mẫu Tinh tế. Thêm một dòng (ví dụ "Hello Kitty") là có chủ đề mới; xoá dòng là bỏ chủ đề.

| Cột        | Bắt buộc | Viết thế nào                                                                                                               |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Tên        | có       | Tên chủ đề hiện trên web, không trùng                                                                                      |
| Biểu tượng |          | Một emoji: 🐱, 🦖… Bỏ trống thì dùng 🎂                                                                                    |
| Từ khoá    |          | Chữ khách hay gõ khi tìm, cách nhau bằng dấu phẩy: `meo, kitty, sanrio`                                                    |
| Ảnh        |          | Ảnh bìa cho ô chủ đề (link `https://` hoặc link chia sẻ Google Drive). Bỏ trống thì lấy ảnh của bánh đầu tiên thuộc chủ đề |

Đổi tên một chủ đề thì nhớ sửa luôn tên đó ở cột Chủ đề của các bánh.

## Trang tính Bánh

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

Chủ đề phải viết đúng tên trong trang tính Chủ đề; dành cho, dịp, kiểu viết đúng tên trong bảng trên (không cần dấu).
Tên viết sai bị bỏ qua, bánh vẫn hiện nhưng không nằm trong chủ đề đó.

## Liên hệ

Cũng trong `config.ts`: điền `zalo` (số điện thoại Zalo), `messenger` (tên trang Facebook sau `m.me/`), `phone`,
`phoneLabel`, `address`, rồi đổi `demo: true` thành `demo: false`. Khi còn `demo: true`, các nút Zalo, Messenger và Gọi
chỉ hiện thông báo "bản demo", không mở gì.
