#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-business-card-maker",
  "title": "AI Business Card Maker - Design print-ready and digital QR/vCard business cards with crisp typography and bleed specs | Thiết kế danh thiếp in ấn chuẩn kích thước và danh thiếp số tích hợp mã QR",
  "description": "Design print-ready and digital QR/vCard business cards with crisp typography and bleed specs. Thiết kế danh thiếp in ấn chuẩn kích thước và danh thiếp số tích hợp mã QR. Target: Founders, Sales, Freelancers / Doanh nhân, Kinh doanh.",
  "prompts": [
    "When a founder, sales rep, freelancer, or agency needs a new personal or company business card layout",
    "Khi doanh nhân, nhân viên kinh doanh hoặc freelancer cần thiết kế danh thiếp mới chuẩn in ấn và kèm mã QR lưu danh bạ nhanh",
    "When converting brand guidelines into front/back card specs, vCard QR payloads, and print-house production notes"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
