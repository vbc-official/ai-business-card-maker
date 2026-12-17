# AI Business Card Maker

> **EN:** Design print-ready and digital QR/vCard business cards with crisp typography and bleed specs | **VI:** Thiết kế danh thiếp in ấn chuẩn kích thước và danh thiếp số tích hợp mã QR
> **Target Users / Đối tượng:** Founders, Sales, Freelancers / Doanh nhân, Kinh doanh | **Group:** Global Bilingual | **Categories:** `Design, Business`

Design print-ready and digital QR/vCard business cards with crisp typography and bleed specs. Thiết kế danh thiếp in ấn chuẩn kích thước và danh thiếp số tích hợp mã QR.

---

## When to Use / Khi nào sử dụng

- When a founder, sales rep, freelancer, or agency needs a new personal or company business card layout.
- Khi doanh nhân, nhân viên kinh doanh hoặc freelancer cần thiết kế danh thiếp mới chuẩn in ấn và kèm mã QR lưu danh bạ nhanh.
- When converting brand guidelines into front/back card specs, vCard QR payloads, and print-house production notes.
- Khi chuyển đổi bộ nhận diện thương hiệu thành bản thiết kế 2 mặt, dữ liệu QR vCard và thông số kỹ thuật gửi nhà in.
- When refreshing an outdated card to improve readability, hierarchy, or digital networking conversion.

## Workflow / Quy trình thực hiện

1. **Lock Canvas & Print Specs (Chốt kích thước & vùng an toàn):**
2. **Structure Front & Back Hierarchy (Phân cấp thông tin 2 mặt):**
3. **Generate vCard 3.0 QR Payload (Tạo dữ liệu mã QR danh bạ):**
4. **Specify Paper Stock & Finishing (Đặc tả giấy & gia công):**
5. **Deliver Production Brief & Digital Companion (Xuất bản đặc tả hoàn chỉnh):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-business-card-maker/SKILL.md](./skills/ai-business-card-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-business-card-maker/references/templates.md](./skills/ai-business-card-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-business-card-maker.git
```

### Antigravity (Plugin)
Copy `ai-business-card-maker/` into your plugins directory / Chép thư mục `ai-business-card-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-business-card-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-business-card-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-business-card-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-business-card-maker/SKILL.md` and bilingual templates in `skills/ai-business-card-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When a founder, sales rep, freelancer, or agency needs a new personal or company business card layout"*
- *"Khi doanh nhân, nhân viên kinh doanh hoặc freelancer cần thiết kế danh thiếp mới chuẩn in ấn và kèm mã QR lưu danh bạ nhanh"*
- *"When converting brand guidelines into front/back card specs, vCard QR payloads, and print-house production notes"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
