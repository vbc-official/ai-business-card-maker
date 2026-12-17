---
name: ai-business-card-maker
description: "Design print-ready and digital QR/vCard business cards with crisp typography and bleed specs. Thiết kế danh thiếp in ấn chuẩn kích thước và danh thiếp số tích hợp mã QR."
metadata:
  title: "AI Business Card Maker"
  group: "Global Bilingual"
  target_users: "Founders, Sales, Freelancers / Doanh nhân, Kinh doanh"
  menu_categories: ["Design", "Business"]
  version: "1.0.0"
---

# AI Business Card Maker

Design print-ready physical business cards and digital vCard/QR equivalents with clean typographic hierarchy, accurate trim/bleed margins, and tactile print finish specifications.
Thiết kế danh thiếp in ấn chuyên nghiệp và danh thiếp số tích hợp mã QR với phân cấp chữ rõ ràng, chuẩn vùng xén/tràn lề và thông số gia công bề mặt sắc nét.

**Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When a founder, sales rep, freelancer, or agency needs a new personal or company business card layout.
- Khi doanh nhân, nhân viên kinh doanh hoặc freelancer cần thiết kế danh thiếp mới chuẩn in ấn và kèm mã QR lưu danh bạ nhanh.
- When converting brand guidelines into front/back card specs, vCard QR payloads, and print-house production notes.
- Khi chuyển đổi bộ nhận diện thương hiệu thành bản thiết kế 2 mặt, dữ liệu QR vCard và thông số kỹ thuật gửi nhà in.
- When refreshing an outdated card to improve readability, hierarchy, or digital networking conversion.
- Khi muốn làm mới danh thiếp cũ bị rối chữ, thiếu điểm nhấn hoặc chưa tối ưu cho việc quét lưu thông tin trên điện thoại.
- **Example Triggers / Ví dụ yêu cầu:**
  - *"Design a minimalist 90x54mm business card with QR vCard for my architecture studio."*
  - *"Thiết kế danh thiếp 2 mặt cho giám đốc kinh doanh bất động sản, tông xanh navy ép kim vàng."*
  - *"Convert my contact info into an offline vCard 3.0 payload and print-ready bleed spec."*

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Required / Bắt buộc | Smart Default / Mặc định thông minh |
| --- | --- | --- |
| Contact details (Name, Role, Company, Phone, Email, Web) | Yes / Có | Placeholder fields clearly marked `[Edit]` |
| Print region / Standard size | No / Không | `90 x 54 mm` (VN/EU) or `3.5 x 2 in` (US) |
| Orientation / Hướng thẻ | No / Không | Horizontal (`Ngang`) |
| Brand colors & typography | No / Không | High-contrast 2-color palette + sans-serif pairing |
| QR Code destination | No / Không | Offline `BEGIN:VCARD` 3.0 payload |
| Paper & finish / Chất liệu | No / Không | 350gsm Couche Matte / Cán mờ 2 mặt |

- Ask at most 3 focused questions if contact info or brand tone is missing; otherwise proceed with smart defaults and label assumptions clearly.
- Nếu thiếu thông tin liên hệ hoặc phong cách thương hiệu, chỉ hỏi tối đa 3 câu ngắn; nếu đủ ngữ cảnh hãy triển khai ngay với mặc định chuẩn.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Lock Canvas & Print Specs (Chốt kích thước & vùng an toàn):**
   - Select standard trim size: `90 x 54 mm` (Vietnam/Asia), `85 x 55 mm` (EU), or `88.9 x 50.8 mm` / `3.5 x 2 in` (US).
   - Add `3 mm` (`0.125 in`) full bleed on all edges and keep all text/logos inside a `5 mm` safe zone from the trim line.
   - Set color mode to CMYK (`300 DPI` minimum) for print and sRGB for digital preview.
   - Chú ý không đặt khung viền mỏng sát mép cắt vì sai số dao xén `0.5-1 mm` sẽ làm lộ viền lệch.
2. **Structure Front & Back Hierarchy (Phân cấp thông tin 2 mặt):**
   - **Front (Brand Identity / Mặt trước):** Logo mark, brand name, tagline (optional), generous whitespace (at least 35% open area).
   - **Back (Actionable Contact / Mặt sau):** Full Name (10-12 pt bold), Job Title (7.5-8.5 pt), Phone/Email/Website (7.5-8 pt, `>= 1.35` line-height), and QR code (`>= 18 x 18 mm` with `2 mm` quiet zone).
   - Group contact lines logically (Direct phone/email vs. office address/website) with subtle spacing rather than heavy divider boxes.
3. **Generate vCard 3.0 QR Payload (Tạo dữ liệu mã QR danh bạ):**
   - Format a valid `BEGIN:VCARD` block containing `FN`, `ORG`, `TITLE`, `TEL`, `EMAIL`, and `URL` so phones scan offline without needing internet.
   - Keep QR foreground dark (`K100` or `#111111`) on a light solid background for reliable camera recognition.
   - Avoid embedding long URLs with tracking parameters inside QR codes; shorter payloads keep QR modules larger and easier to scan in low light.
4. **Specify Paper Stock & Finishing (Đặc tả giấy & gia công):**
   - Recommend stock weight (`300-400 gsm` Couche, Kraft, or textured Ivory/My Tho art paper).
   - Define specialty finishes clearly: Matte lamination (`Cán mờ`), Spot UV (`Phủ UV định hình` on logo), Embossing (`Dập nổi`), or Foil stamping (`Ép kim` gold/silver).
   - Remind user to convert all fonts to outlines/curves (`Create Outlines`) and avoid rich black on small 7-8 pt text (use `C0 M0 Y0 K100`).
5. **Deliver Production Brief & Digital Companion (Xuất bản đặc tả hoàn chỉnh):**
   - Provide copy-pasteable layout coordinates, typography scale, vCard snippet, and print-house checklist.
   - Optionally include a digital card variant (`1080 x 1920 px` mobile wallet/lockscreen card) for instant sharing over Zalo, WhatsApp, or AirDrop.
   - **Common Pitfalls to Avoid (Lỗi thường gặp cần tránh):**
     - Using RGB neon colors (`#00FF88`) that turn dull when converted to CMYK offset ink.
     - Setting contact text below `7 pt` or using thin hairline fonts (`100-200` weight) on dark backgrounds.
     - Placing QR codes smaller than `16 mm` or without a `2 mm` clean margin around the finder squares.
     - Leaving fonts un-outlined or missing `3 mm` bleed on full-bleed color backgrounds.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

- **1. Print & Canvas Spec Sheet:** Trim size, bleed (`+3 mm`), safe margin (`5 mm`), CMYK/DPI settings.
- **2. Front & Back Layout Wireframe:** Visual ASCII/structured grid showing exact placement and font sizes.
- **3. Brand Palette & Typography Pairing:** Primary/accent HEX + approximate CMYK values, font weights, and tracking.
- **4. Ready-to-Encode vCard 3.0 Payload:** Clean code block ready for any QR generator.
- **5. Paper, Finish & Pre-Press Notes:** Stock recommendation, finishing callouts, and printer handoff reminders.
- **6. Digital Companion Spec (Optional):** `1080 x 1920 px` mobile contact card layout for instant messaging.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Trim size matches target region (`90x54mm` VN or `3.5x2in` US) with `3 mm` bleed and `5 mm` safe zone.
- [ ] Body contact text is `>= 7.5 pt` and never uses 4-color rich black (single `K100` ink for sharp registration).
- [ ] QR code is `>= 18 x 18 mm` with high contrast and a clean quiet zone; vCard 3.0 syntax has `BEGIN:VCARD` and `END:VCARD`.
- [ ] Specialty finishes (Spot UV, Foil) are isolated on a separate vector layer (`Spot Color`) in printer notes.
- [ ] No neon RGB-only colors are left unmapped from CMYK equivalents.
- [ ] Bilingual output or user-selected language is consistent without mixing broken fragments.
- [ ] Reference templates checked in [references/templates.md](./references/templates.md).

### Quick Size Reference (Bảng kích thước chuẩn)
- **Vietnam / Asia:** `90 x 54 mm` trim -> `96 x 60 mm` with `3 mm` bleed (`80 x 44 mm` safe area).
- **Europe (ISO 7810 ID-1):** `85 x 55 mm` trim -> `91 x 61 mm` with `3 mm` bleed (`75 x 45 mm` safe area).
- **US / Canada:** `3.5 x 2.0 in` (`88.9 x 50.8 mm`) trim -> `3.75 x 2.25 in` with `0.125 in` bleed.
- **Square / Boutique:** `65 x 65 mm` trim -> `71 x 71 mm` with `3 mm` bleed.

### Paper & Finish Selection Guide (Gợi ý chọn giấy & gia công)
- **Corporate / B2B (Doanh nghiệp):** Couche `350 gsm` + Matte lamination (`Cán mờ 2 mặt`) + Spot UV on logo.
- **Luxury / Executive (Cao cấp):** Textured Art Paper (`Giấy mỹ thuật có gân 300-350 gsm`) + Gold/Silver Foil Stamp (`Ép kim`) + Debossing (`Dập chìm`).
- **Eco / Craft / Handmade:** Kraft `350 gsm` or Recycled Cotton `400 gsm` + Single-color `K100` or deep forest ink (no lamination).
- **Tech / Startup (Hiện đại):** PVC Matte Black or Frosted Plastic `0.76 mm` + White/Metallic screen print + Dynamic vCard QR.
- **Pre-Press Handoff Rule:** Export two PDFs when finishing is used: `Print_CMYK.pdf` (with crop marks + `3 mm` bleed) and `Finish_Mask.pdf` (100% black vector mask showing exact Spot UV or Foil areas).
