# HÀNỘI: design Figma (bản 2) + motion outthere.studio

Chạy: mở thẳng `index.html`, hoặc `python -m http.server 5500` trong thư mục này → http://127.0.0.1:5500
Bản trước (900k) lưu ở `../hanoi-site-v1/`.

## Nguồn
- Figma: 7 artboard rộng 1800px (Trang chủ + 6 di tích). Toạ độ, màu, font, ảnh lấy nguyên từ Figma.
- Font tự host trong `assets/fonts/`: Cal Sans (OFL) cho chữ thân, Don't Waste That Napkin cho tiêu đề + "next".
  **Napkin là Freeware, Non-Commercial** — dùng cho dự án thương mại cần mua license của Chequered Ink.
- Màu: đỏ `#AB1111`, xanh `#002ED3`, xanh nhạt `#ADC3E4`, chữ trong tag `#A7C4E8`, kẻ đen 2px.

## Trang
| File | Nội dung |
|---|---|
| index.html | Logo HÀNỘI (thu nhỏ khi cuộn), collage 5 ảnh link sang di tích, 2 đoạn giới thiệu |
| landmark.html?id=… | 6 di tích, mỗi trang bố cục ảnh riêng; khối NEXT nối vòng Temple → One Pillar → Turtle → Flag → Mausoleum → West Lake → Temple |
| project.html | Chưa có artboard Figma: dùng khung trang di tích. Tiêu đề PROJECT, lưới 3 cột, ARCHIVES; bộ lọc là tag đỏ dưới menu (khối `.side-extra`, main.js chuyển vào cột menu) |
| contact.html | Artboard CONTACT: tiêu đề, đoạn giới thiệu, khối LEAVE A MESSAGE (mailto) ở vị trí khối NEXT. Toạ độ trong `CONTACT` (data.js) |

Mọi trang dùng chung cột menu dính bên phải (trang chủ ghi HANOI, trang khác HOME) và footer 3 tag Tel / Email / Web.

## Sửa nội dung
- `js/data.js`
  - `LANDMARKS[].layout`: toạ độ `[x, y, w, h]` theo px Figma của tiêu đề, đoạn văn, ảnh, ảnh trong khối NEXT.
  - Ảnh có `crop: [rộng, cao, trái, trên]` (%) khi Figma phóng/dịch ảnh khác `object-fit: cover` (trang chủ: Flag Tower, cổng Văn Miếu, West Lake; NEXT trang Mausoleum).
  - `HOME`: bố cục trang chủ. `SITE`: số điện thoại / email / web ở footer.
  - `ORIGINALS`: danh sách ảnh có bản màu gốc (xem bên dưới).
- Ảnh halftone: `assets/img/*.jpg` (xuất từ Figma, đã nén). Đã đối chiếu 30/30 ô ảnh với bản export Figma.
  Tên: `<di tích>-<số thứ tự trên trang, từ trên xuống>`; `<di tích>-cover` = ảnh chỉ dùng ở trang chủ / khối NEXT.

  | Trang | Ảnh trên trang (theo thứ tự) | Ảnh khối NEXT |
  |---|---|---|
  | Trang chủ | flag-tower-cover, turtle-tower-2, temple-2, west-lake-cover, pagoda-1 | — |
  | Temple of Literature | temple-1 … temple-5 | pagoda-2 |
  | One Pillar Pagoda | pagoda-1, pagoda-2 | turtle-tower-2 |
  | Turtle Tower | turtle-tower-1 … 3 | flag-tower-cover |
  | Hanoi Flag Tower | flag-tower-1 … 3 | mausoleum-cover |
  | Ho Chi Minh Mausoleum | mausoleum-1 … 3 | west-lake-cover |
  | West Lake | west-lake-1 … 3 | temple-2 |

- Ảnh màu gốc cho hover: `assets/img/orig/<cùng tên>.jpg`, rồi thêm tên vào `ORIGINALS`.
  Đủ 22/22 (20 từ Figma: node 113:x, 23:114, 116:57 khue-van-cac → temple-2, 118:62 Pagoda 2 → pagoda-2 (xuất đúng bản Figma hiển thị: đã lật ngang + cắt khung); turtle-tower-2, turtle-tower-3 từ ảnh bản 1).
  temple-5 và turtle-tower-1: ảnh màu trong Figma chỉ 159px / 185px nên hơi mờ khi hover.
  pagoda-2 và temple-2: ảnh màu hơi lệch khung so với halftone nên khi hover ảnh hơi xê dịch; ảnh gốc Pagoda 2 trong Figma chỉ 554px.
- Ảnh bản 1 (flag-1, khuevan-1…) đã bỏ khỏi `assets/`, còn trong `../hanoi-site-v1/assets/`.

## Animation
| # | Phần tử | Trigger | Thông số |
|---|---|---|---|
| A1 | section (Project/Contact) | vào viewport | opacity 0→1, 250ms easeOut |
| A2 | kẻ dọc giữa 2 cột | tải trang | scaleY 0→1 từ trên xuống, 1750ms inOutExpo |
| A2 | kẻ dưới menu, kẻ footer, divider | vào viewport (-5%) | chạy ra 0→100%, 1750ms inOutExpo |
| A3 | ảnh | vào viewport | scale 1.1→1 1000ms outExpo; ảnh collage opacity 0→1 800ms |
| A4 | link menu | hover | gạch chân 0→100% 500ms outExpo; ra →0 750ms inOutExpo |
| A5 | ảnh halftone (chỉ trang di tích) | hover ảnh, khối NEXT | lớp halftone mờ đi 600ms → hiện ảnh màu gốc. Trang chủ / Project không đổi màu |
| A7 | logo HÀNỘI trang chủ | cuộn 0 → cao logo | scale 1→0.22, dịch lên sát mép, easeOutCubic |
| A11 | tiêu đề, đoạn văn, tag footer | vào viewport | trượt lên 100px + hiện, 1000ms outQuart, trễ 150ms + 100ms/phần tử |
| A12 | khối NEXT | hover | nền xanh → đỏ 500ms, chữ "next" trượt phải, ảnh phóng 1.06 + A5 |
| A13 | bộ lọc Project | hover / click | hover nền 15%; chọn → đảo màu; thẻ fade/scale 250ms; Reset |
| A14 | bôi đen chữ | — | chữ màu nền trên nền màu chữ |
| A15 | tag footer có link | hover | đảo màu 300ms |
| A16 | ảnh (collage, khối NEXT, thẻ Project) | hover | nổi lên 14px + scale 1.015 + bóng đổ, 800ms outQuint; rời chuột hạ xuống cùng nhịp |

Bỏ so với bản 1: A6 (sidebar info), A8 (logo mini hiện dần), A10 (nút Say hello).
`?static` trên URL tắt toàn bộ animation (để so bố cục với Figma). Tôn trọng `prefers-reduced-motion`.

## Còn lại
- Responsive / mobile cho trang chủ + di tích (hiện co theo tỉ lệ 1800px).
- Bản nét hơn cho ảnh màu temple-5, turtle-tower-1, pagoda-2.
