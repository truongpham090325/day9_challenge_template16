# BỘ NỘP BÀI CHALLENGE · TEMPLATE 16 (VITA DREAM)

**Tên Template:** `T16 · Đổi 1 Thiết Kế Sang Mọi Cỡ Màn Hình & Biển OOH (Chuẩn Safe-Zone)`  
**Link Workflow Vita Dream:** https://dream.vita.day/brands/844fdf64-8c4a-4644-a868-35cfcb0a5540/workflows/83827d3b-e338-4386-9d34-d9c67e5c2f6e  
**Link Kết Quả Chạy Kiểm Thử Thực Tế (Vinhomes · 6 cỡ + Contact Sheet):** https://dream.vita.day/brands/844fdf64-8c4a-4644-a868-35cfcb0a5540/workflows/83827d3b-e338-4386-9d34-d9c67e5c2f6e?run=9e104424-ff04-4f75-ae96-116fd0f7066f  
**Đề bài 16 (Trung tâm thương mại):** *"Màn hình và biển quảng cáo mỗi nơi một cỡ. Làm sao đổi một thiết kế sang mọi cỡ mà không mất logo, chữ?"*  
**Dùng lại cho:** Trung tâm thương mại · Mua bán xe · Bất động sản · Gọi xe công nghệ (không cần sửa bất kỳ node nào bên trong).

---

## 1. Kiến Trúc Công Nghệ Tạo Sự Khác Biệt (Hybrid AI + Deterministic Safe-Zone Engine)

Hầu hết workflow resize bằng AI thuần đều thất bại trong môi trường doanh nghiệp vì: (1) AI tự vẽ lại làm méo/biến dạng logo thương hiệu, (2) sai dấu tiếng Việt hoặc rơi mất số hotline/giá ưu đãi, (3) bị cắt mất chủ thể (đầu xe, nóc tòa nhà) khi chuyển từ ngang sang siêu dọc, và (4) node ảnh cố định không hỗ trợ xuất hàng loạt cỡ pixel tùy chỉnh trong 1 lần chạy.

Template 16 giải quyết triệt để cả 4 điểm nghẽn bằng **kiến trúc Hybrid 4 bước**:

1. **`1. Nhập thiết kế gốc & cỡ màn hình` (`Hỏi` · 12 trường):** Hoàn toàn trung lập thương hiệu (brand-agnostic). Hỗ trợ cả 2 trường hợp thực tế: **tải poster/KV đã có sẵn chữ & logo** HOẶC **tải ảnh sản phẩm/không gian sạch**; hỗ trợ chọn nhanh 7 cỡ OOH/LED phổ biến (`1920×1080`, `1080×1920`, `2700×600`, `1080×1350`, `1080×1080`, `2400×1200`, `600×1800`) **cộng thêm danh sách cỡ pixel tùy chỉnh không giới hạn** (`3840×960`, `1200×628`, `728×90`, v.v.).
2. **`2. Phân tích thiết kế & lập bản đồ Safe-Zone` (`Viết` · `Claude Sonnet 5.5` Có cấu trúc):** Tự động quan sát ảnh gốc & logo để xác định tọa độ tâm chủ thể (`focal_x`, `focal_y`), tự động trích xuất bảng màu thương hiệu (`primary_color`, `accent_color`, `theme_mode`) khi người dùng để trống HEX, và viết chỉ dẫn tách nền chuẩn mỹ thuật.
3. **`3. Tách sạch chữ & logo tạo Master Plate` (`Hình ảnh` · `GPT Image 2.5 Sunburst` · `Theo ảnh gốc`):** Xóa sạch 100% chữ/số/nút/logo cũ trên poster thiết kế sẵn và phục dựng nền tự nhiên liền mạch — giữ nguyên 100% chủ thể, góc chụp, ánh sáng (nếu người dùng tải ảnh sản phẩm sạch thì bước 4 tự động ưu tiên dùng ảnh gốc nguyên bản để đảm bảo 0% biến dạng sản phẩm thật).
4. **`4. Dàn trang mọi cỡ chuẩn Safe-Zone & QA` (`Agent` · `Claude Sonnet 5.5` + Python Engine):**
   - **5 Archetype bố cục thích ứng theo tỷ lệ khung hình:** `ULTRA_WIDE` (≥ 2.5:1 — LED mặt tiền, băng rôn, web leaderboard), `LANDSCAPE` (1.38–2.5:1 — TV sảnh, billboard, Facebook Ad), `SQUARE` (0.85–1.38:1 — màn hình vuông, social), `PORTRAIT` (0.50–0.85:1 — standee LED 9:16, poster thang máy 4:5), `ULTRA_TALL` (< 0.50:1 — cột LED siêu dọc 1:3).
   - **Bảo toàn Logo 100%:** Ghép trực tiếp tệp logo gốc nguyên bản (tuyệt đối không để AI vẽ lại), tự đo độ tương phản cục bộ và tự động bọc nền bo góc tương phản cao khi cần.
   - **Khóa nguyên văn 100% chữ tiếng Việt:** Đối chiếu `NFC` trực tiếp với `source_copy.txt`, dùng font `BeVietnamPro` chuẩn dấu tiếng Việt, tự động co giãn cỡ chữ theo tìm kiếm nhị phân — **không bao giờ cắt chữ (`...`), không mất hotline/điều kiện pháp lý**.
   - **Tự kiểm định QA & xuất bảng tổng hợp duyệt nhanh:** Tự kiểm tra chính xác từng pixel kích thước, biên Safe-Zone bảo vệ viền khung màn LED (4.5%–10%), 0 pixel chồng lấn giữa các khối, rồi xuất `00_TONG-HOP-DA-KICH-THUOC.png` kèm toàn bộ tệp PNG sắc nét sẵn sàng gửi thẳng nhà in / vận hành LED.

---

## 2. Lý Do Một Brand Sẽ Chi Từ 1.000 USD Mỗi Năm (~83 USD/Tháng) Cho Template Này

### Bài toán đau đớn có thật ở cấp vận hành Marketing & OOH
Một trung tâm thương mại, hệ thống showroom ô tô, chủ đầu tư bất động sản hoặc hãng gọi xe công nghệ chạy trung bình **25–60 chiến dịch/năm** (khuyến mãi tháng, lễ Tết, mở bán phân khu, ra mắt mẫu xe, ưu đãi sân bay, sự kiện cuối tuần, đổi giá/ưu đãi gấp). Mỗi chiến dịch không chỉ có 1 tấm poster — mà phải xuất đồng loạt **8 đến 20 kích thước khác nhau**:
- LED mặt tiền siêu ngang (`2700×600`, `3840×960`), LED ngang sảnh (`1920×1080`), Standee LED thang máy (`1080×1920`), Trụ/cột LED siêu dọc (`600×1800`), Poster dọc (`1080×1350`), Billboard ngoài trời (`2400×1200`), Digital/App Banner (`1080×1080`, `1200×628`, `728×90`).

### Bảng Định Lượng Chi Phí & ROI (Quy mô 1 Brand chạy 36 chiến dịch/năm, 10 cỡ/chiến dịch)

| Chỉ số vận hành | Làm thủ công (In-house Designer / Agency) | Dùng Template 16 trên Vita Dream | Giá trị chênh lệch |
| :--- | :--- | :--- | :--- |
| **Thời gian adapt 1 chiến dịch (10 cỡ)** | 4 – 8 giờ (1 ngày công designer + 2 vòng sửa) | **3 – 5 phút** (1 lần chạy, ra đủ cỡ + bảng QA) | **Nhanh hơn 50–100 lần** |
| **Chi phí adapt / chiến dịch** | \$250 – \$500 (agency/freelancer) hoặc ~\$180 lương nội bộ | **~\$2 – \$5** (~1.700 credits/lần chạy) | **Giảm 97% chi phí sản xuất** |
| **Tổng chi phí 36 chiến dịch / năm** | **\$9.000 – \$18.000 / năm** | **\$1.000/năm phí bản quyền + ~\$150 credits** | **Tiết kiệm ròng \$7.850 – \$16.850 / năm** |
| **Rủi ro sai chữ / mất logo / in hỏng OOH** | Cao khi sửa gấp giá/ưu đãi sát giờ lên sóng; 1 lần in sai pano/LED tốn \$500 – \$2.000 | **0%** (logo nguyên bản 100%, khóa nguyên văn chữ, kiểm tra tự động Safe-Zone & 0 overlap) | Tránh hoàn toàn chi phí in lại & phạt Brand Guideline |
| **Tốc độ ra thị trường (Time-to-Market)** | Chờ 1–3 ngày mỗi khi đổi % chiết khấu hoặc hạn ưu đãi | **Lên sóng ngay trong 10 phút** trên toàn bộ hệ thống màn hình | Tăng doanh thu trực tiếp các đợt Flash Sale / Đổi chính sách |

### 4 Lý Do Thuyết Phục Trực Tiếp CFO & CMO Ký Ngân Sách ≥ 1.000 USD/Năm
1. **ROI gấp 8x – 17x ngay trong năm đầu (hoàn vốn sau đúng 3–4 chiến dịch):** Chỉ cần thay thế 4 lần thuê agency adapt bộ banner OOH (\$250–\$300/lần), doanh nghiệp đã thu hồi trọn vẹn **\$1.000/năm**. Từ chiến dịch thứ 5 trở đi là lợi nhuận ròng.
2. **Xóa sổ "nút cổ chai" sửa gấp (Last-minute Promo Changes):** Trong ngành **Mua bán xe** (đổi mức hỗ trợ trước bạ), **Bất động sản** (đổi chính sách chiết khấu đợt mở bán), **Gọi xe công nghệ** (đổi mã giảm giá theo khung giờ/thời tiết) và **TTTM** (đổi ưu đãi tenant cuối tuần), chỉ cần thay 1 dòng text ở Bước 1 và bấm Chạy — toàn bộ hệ thống màn hình lớn nhỏ cập nhật đồng bộ trong 3 phút.
3. **Bảo vệ tuyệt đối tài sản thương hiệu (Zero Brand-Compliance Risk):** Không giống các tool AI resize thông thường làm biến dạng logo hoặc sai dấu tiếng Việt (khiến phòng Brand/Pháp chế từ chối duyệt), Template 16 khóa cứng tệp logo gốc, kiểm tra tương phản tự động và đối chiếu nguyên văn từng ký tự pháp lý/hotline, đi kèm `00_TONG-HOP-DA-KICH-THUOC.png` giúp Giám đốc Marketing duyệt trọn bộ trên 1 màn hình duy nhất.
4. **Giải phóng Senior Designer khỏi việc "kéo khung cắt ảnh" lặp lại:** Thay vì đốt 40–60% thời gian của đội ngũ thiết kế vào công việc resize cơ học sang hàng chục tỷ lệ màn hình, designer chỉ cần tập trung sáng tạo 1 Master Key Visual thật xuất sắc — phần dàn ra mọi kích thước đã có Template 16 đảm nhiệm chuẩn xác.

---

## 3. Bộ Kiểm Thử Tái Sử Dụng: 3 Brand × 3 Briefs (Không Sửa Bất Kỳ Gì Bên Trong Template)

> Toàn bộ 9 brief dưới đây chạy trên **cùng 1 Template 16 duy nhất** — chỉ cần nhập vào form Bước 1 (`1. Nhập thiết kế gốc & cỡ màn hình`) và bấm **Chạy tất cả bước**.

### BRAND 1 — MUA BÁN XE (`VinFast`)
*(Có sẵn ảnh sản phẩm & `De1-logo-vinfast.png` trong `Thư viện → Đề 1 - Bảng giá`)*

#### Brief 1.1 — Chiến dịch Lái thử & Ưu đãi VF 8 Lux
- **Tên thương hiệu:** `VinFast`
- **Loại ảnh gốc:** Chọn theo ảnh tải lên (Poster có chữ hoặc ảnh xe VF 8 sạch)
- **Tiêu đề chính:** `LÁI THỬ VF 8 LUX · ƯU ĐÃI ĐẾN 120 TRIỆU`
- **Thông điệp phụ / Ưu đãi:** `Miễn phí sạc 2 năm · Trả trước chỉ từ 15% · Giao xe ngay trong tuần`
- **CTA:** `ĐẶT LỊCH LÁI THỬ NGAY`
- **Footer:** `Hotline 1900 23 23 89 · vinfastauto.com · Áp dụng tại showroom toàn quốc đến 30/06`
- **Màu HEX:** `#0A192F, #E63946` *(hoặc để trống tự trích)*
- **Bộ kích thước:** `1920x1080`, `1080x1920`, `2700x600`, `2400x1200`, `1080x1080` + Tùy chỉnh: `3840x960 | LED Cổng Showroom`

#### Brief 1.2 — Chương trình Thu cũ đổi mới Xanh (VF 6 / VF 7)
- **Tên thương hiệu:** `VinFast`
- **Tiêu đề chính:** `THU XE XĂNG ĐỔI XE ĐIỆN · TRỢ GIÁ THÊM 50 TRIỆU`
- **Thông điệp phụ / Ưu đãi:** `Định giá xe cũ trong 30 phút · Lãi suất vay chỉ 5,5%/năm cố định 24 tháng`
- **CTA:** `ĐỊNH GIÁ XE CŨ MIỄN PHÍ`
- **Footer:** `Hotline 1900 23 23 89 · vinfastauto.com · Số lượng suất ưu đãi có hạn`
- **Màu HEX:** *(Để trống — tự trích màu từ ảnh gốc)*
- **Bộ kích thước:** `1920x1080`, `1080x1350`, `2700x600`, `600x1800` + Tùy chỉnh: `1200x628 | Facebook Lead Ad`

#### Brief 1.3 — Đợt mở cọc VF 3 Đô Thị (Phong cách Nền sáng tối giản)
- **Tên thương hiệu:** `VinFast`
- **Tiêu đề chính:** `VF 3 CHÍNH THỨC MỞ CỌC · CHỈ TỪ 240 TRIỆU`
- **Thông điệp phụ / Ưu đãi:** `Miễn phí chọn 9 màu cá tính · Tặng gói phụ kiện chính hãng trị giá 10 triệu`
- **CTA:** `ĐẶT CỌC SỚM NGAY`
- **Footer:** `vinfastauto.com/vf3 · Hotline 1900 23 23 89 · Ưu đãi áp dụng cho 5.000 đơn đầu tiên`
- **Phong cách nền:** `Nền sáng tối giản (Clean Light · Sắc nét, hiện đại)`
- **Bộ kích thước:** `1080x1920`, `1080x1080`, `1080x1350`, `2700x600` + Tùy chỉnh: `728x90 | Web Leaderboard`

---

### BRAND 2 — BẤT ĐỘNG SẢN (`Vinhomes`)
*(Có sẵn ảnh thiết kế/dự án & `De1-logo-vinhomes.png` trong `Thư viện → Đề 1 - Bảng giá` và `Vinhomes (demo)`)*

#### Brief 2.1 — Mở bán Phân khu The Opus *(ĐÃ CHẠY VERIFY THỰC TẾ 6/6 PASS!)*
- **Tên thương hiệu:** `Vinhomes`
- **Tiêu đề chính:** `MỞ BÁN PHÂN KHU THE OPUS · ƯU ĐÃI THANH TOÁN ĐẾN 12%`
- **Thông điệp phụ / Ưu đãi:** `Hỗ trợ lãi suất 0% trong 24 tháng · Tặng gói nội thất 200 triệu`
- **CTA:** `ĐĂNG KÝ XEM NHÀ MẪU`
- **Footer:** `Hotline 1900 23 23 89 · vinhomes.vn · Áp dụng đến 30/06`
- **Màu HEX:** *(Để trống — tự động trích `#0F2744` & `#C8963E`)*
- **Bộ kích thước:** `1920x1080`, `1080x1920`, `2700x600`, `1080x1080`, `600x1800` + Tùy chỉnh: `1200x628 | Facebook Link Ad`

#### Brief 2.2 — Bàn giao Quỹ căn Ven Hồ / Sẵn sàng về ở ngay
- **Tên thương hiệu:** `Vinhomes`
- **Tiêu đề chính:** `NHẬN NHÀ Ở NGAY VEN HỒ · CHỈ THANH TOÁN 20%`
- **Thông điệp phụ / Ưu đãi:** `Miễn phí quản lý 5 năm · Chiết khấu thêm 3% cho khách hàng cư dân giới thiệu`
- **CTA:** `NHẬN BẢNG GIÁ QUỸ CĂN ĐẸP`
- **Footer:** `Sales Gallery Vinhomes Ocean Park · Hotline 1900 23 23 89 · vinhomes.vn`
- **Màu HEX:** `#0B253A, #D4AF37`
- **Bộ kích thước:** `2400x1200`, `1920x1080`, `1080x1350`, `600x1800` + Tùy chỉnh: `2560x1080 | LED Phòng Kinh Doanh`

#### Brief 2.3 — Sự kiện Lễ hội Âm nhạc & Pháo hoa Cuối tuần tại Đại đô thị
- **Tên thương hiệu:** `Vinhomes`
- **Tiêu đề chính:** `ĐẠI NHẠC HỘI PHÁO HOA HÈ 2026 · VÀO CỬA TỰ DO`
- **Thông điệp phụ / Ưu đãi:** `19:00 Thứ Bảy 20/06 · Quảng trường Kinh Đô Ánh Sáng · Quà check-in 1.000 phần`
- **CTA:** `ĐĂNG KÝ VÉ CHECK-IN VIP`
- **Footer:** `Vinhomes Grand Park · Hotline 1900 23 23 89 · Miễn phí gửi xe cho khách tham dự`
- **Màu HEX:** *(Để trống — tự trích màu lễ hội từ ảnh gốc)*
- **Bộ kích thước:** `2700x600`, `1080x1920`, `1080x1080`, `1920x1080` + Tùy chỉnh: `900x2400 | Cột Cổng Chào Sự Kiện`

---

### BRAND 3 — GỌI XE CÔNG NGHỆ (`Xanh SM`)
*(Có sẵn logo & ảnh Green SM trong `Thư viện → Đề 17 - Voucher`)*

#### Brief 3.1 — Chiến dịch Đưa đón Sân bay Chuẩn 5 Sao
- **Tên thương hiệu:** `Xanh SM`
- **Tiêu đề chính:** `ĐẶT XANH SM ĐI SÂN BAY · GIẢM NGAY 25% CHUYẾN ĐI`
- **Thông điệp phụ / Ưu đãi:** `Nhập mã XANHBAY25 · Xe điện không mùi, đón đúng giờ tại sảnh Nội Bài & Tân Sơn Nhất`
- **CTA:** `ĐẶT XE TRÊN APP NGAY`
- **Footer:** `Hotline 1900 2088 · xanhsm.com · Tối đa 60.000đ/chuyến · Áp dụng 01/06 – 30/06`
- **Màu HEX:** `#003B44, #00C2B8`
- **Bộ kích thước:** `1920x1080`, `1080x1920`, `2700x600`, `1080x1080`, `600x1800` + Tùy chỉnh: `1200x400 | Banner Trong Ứng Dụng`

#### Brief 3.2 — Gói Hội Viên Đi Làm Tiết Kiệm Hàng Ngày (Xanh SM Bike & Car)
- **Tên thương hiệu:** `Xanh SM`
- **Tiêu đề chính:** `GÓI XANH PASS ĐI LÀM · CHỈ 49.000Đ/THÁNG`
- **Thông điệp phụ / Ưu đãi:** `Tặng 20 mã giảm 20% mỗi tháng · Áp dụng giờ cao điểm cho cả Xanh SM Bike & Car`
- **CTA:** `MỞ GÓI XANH PASS NGAY`
- **Footer:** `Mở ứng dụng Xanh SM · Hotline 1900 2088 · Không phát sinh phụ phí thời tiết`
- **Phong cách nền:** `Nền sáng tối giản (Clean Light · Sắc nét, hiện đại)`
- **Bộ kích thước:** `1080x1350`, `1080x1920`, `1080x1080`, `2700x600` + Tùy chỉnh: `728x90 | Web Leaderboard`

#### Brief 3.3 — Giải pháp Di chuyển Doanh nghiệp (Xanh SM Business)
- **Tên thương hiệu:** `Xanh SM`
- **Tiêu đề chính:** `XANH SM BUSINESS · QUẢN LÝ ĐI LẠI DOANH NGHIỆP 0 GIẤY TỜ`
- **Thông điệp phụ / Ưu đãi:** `Xuất hóa đơn VAT tự động · Báo cáo phát thải xanh ESG · Chiết khấu doanh nghiệp đến 15%`
- **CTA:** `ĐĂNG KÝ TƯ VẤN DOANH NGHIỆP`
- **Footer:** `business.xanhsm.com · Hotline 1900 2088 · Dùng thử miễn phí 30 ngày cho đối tác mới`
- **Màu HEX:** `#06283D, #00D2C6`
- **Bộ kích thước:** `2400x1200`, `1920x1080`, `1080x1350`, `600x1800` + Tùy chỉnh: `1200x628 | LinkedIn Sponsored Ad`
