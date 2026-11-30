/**
 * Đọc khung điểm iGLOBAL từ file Excel của trung tâm, ghi ra data/khung-iglobal.json.
 *   node scripts/doc-khung-iglobal.mjs "C:/.../Khung điểm iGLOBAL.xlsx"
 * Sau đó chạy `npm run tao-template` để sinh lại template, CSV và dữ liệu mẫu.
 *
 * Đọc tab tên "iGlobal" nếu có, không thì tab đầu tiên. Cấu trúc:
 *   - Dòng kỹ năng:   A = LISTENING / READING / WRITING / SPEAKING, B = điểm tối đa
 *   - Dòng khoảng:    B = "0-5", D = mô tả tóm tắt (nội bộ), F = Option 1
 *     2 dòng kế tiếp: F = Option 2, Option 3
 *   - Bảng "THANG XẾP LỚP": A = "0 - 18", B = lớp xếp, C = CEFR, D = kỹ năng,
 *     E = mô tả năng lực đầu vào (dòng đầu), F = mô tả năng lực đầu ra theo kỹ năng
 */
import * as XLSX from "xlsx";
import { readFileSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const nguon = process.argv[2];
if (!nguon) {
  console.error('Thiếu đường dẫn file Excel. Ví dụ: node scripts/doc-khung-iglobal.mjs "C:/.../Khung điểm iGLOBAL.xlsx"');
  process.exit(1);
}

const wb = XLSX.read(readFileSync(nguon)); // ESM build của xlsx không có readFile
const tenTab = wb.SheetNames.find((n) => n.trim().toLowerCase() === "iglobal") ?? wb.SheetNames[0];
const rows = XLSX.utils.sheet_to_json(wb.Sheets[tenTab], { header: 1, defval: "", raw: false });
const o = (r, c) => String(rows[r]?.[c] ?? "").replace(/\s+/g, " ").trim();

const TEN_KY_NANG = { LISTENING: "Listening", READING: "Reading", WRITING: "Writing", SPEAKING: "Speaking" };
const khoangRe = /^(\d+)\s*-\s*(\d+)$/;

/** Lỗi gõ trong file gốc — sửa ở đây để chạy lại script không mất bản đã sửa. */
const suaLoiGo = (s) => s.replace(/^ó khả năng/, "Có khả năng");

const kyNang = [];
let i = 0;
for (; i < rows.length; i++) {
  if (/THANG XẾP LỚP/i.test(o(i, 0))) break;
  const ten = TEN_KY_NANG[o(i, 0).toUpperCase()];
  if (ten) {
    kyNang.push({ ten, toiDa: Number(o(i, 1)), khoang: [] });
    continue;
  }
  const m = khoangRe.exec(o(i, 1));
  if (m && kyNang.length) {
    const options = [o(i, 5), o(i + 1, 5), o(i + 2, 5)].filter(Boolean).map(suaLoiGo);
    kyNang.at(-1).khoang.push({ tu: Number(m[1]), den: Number(m[2]), tomTat: o(i, 3), options });
  }
}

const level = [];
for (; i < rows.length; i++) {
  const m = khoangRe.exec(o(i, 0));
  if (m) {
    level.push({ tu: Number(m[1]), den: Number(m[2]), lop: o(i, 1), cefr: o(i, 2), dauVao: o(i, 4), dauRa: {} });
  }
  const kn = TEN_KY_NANG[o(i, 3).toUpperCase()];
  if (kn && level.length) level.at(-1).dauRa[kn] = o(i, 5);
}

// Mốc tổng điểm xếp lớp theo bảng "Tổng điểm & Xếp lớp (iGLOBAL)" của đề V3 (tổng 65, 4 khoảng đều).
// File Excel khung điểm còn ghi 0–75 (sao từ iLEAD) nên ghi đè ở đây. Chỉ dùng để sắp thứ tự lớp.
const MOC_TONG = [[0, 16], [17, 32], [33, 48], [49, 65]];
level.forEach((l, i) => { if (MOC_TONG[i]) [l.tu, l.den] = MOC_TONG[i]; });

// Kiểm tra: khoảng liền nhau từ 0 tới tối đa, mỗi khoảng đủ 3 option.
const loi = [];
for (const k of kyNang) {
  let ke = 0;
  for (const kh of k.khoang) {
    if (kh.tu !== ke) loi.push(`${k.ten}: khoảng ${kh.tu}-${kh.den} không nối tiếp (mong đợi bắt đầu từ ${ke})`);
    if (kh.options.length !== 3) loi.push(`${k.ten} ${kh.tu}-${kh.den}: có ${kh.options.length} option, cần 3`);
    ke = kh.den + 1;
  }
  if (ke - 1 !== k.toiDa) loi.push(`${k.ten}: khoảng cuối kết thúc ở ${ke - 1}, tối đa là ${k.toiDa}`);
}
const tong = kyNang.reduce((s, k) => s + k.toiDa, 0);
// Khoảng tổng điểm trong bảng xếp lớp chỉ còn dùng để SẮP THỨ TỰ lớp (xếp lớp theo kỹ năng thấp nhất),
// nên lệch với tổng điểm chỉ cảnh báo, không chặn.
if (level.at(-1)?.den !== tong) console.warn(`Lưu ý: thang xếp lớp kết thúc ở ${level.at(-1)?.den}, tổng điểm khung là ${tong}.`);
const soKhoang = new Set(kyNang.map((k) => k.khoang.length));
if (soKhoang.size !== 1 || !soKhoang.has(level.length)) loi.push(`Số khoảng mỗi kỹ năng phải bằng số lớp (${level.length}).`);
if (loi.length) {
  console.error("File Excel có chỗ chưa khớp:\n  " + loi.join("\n  "));
  process.exit(1);
}

const out = join(ROOT, "data", "khung-iglobal.json");
writeFileSync(out, JSON.stringify({ nguon: `Khung điểm iGLOBAL.xlsx / tab ${tenTab.trim()}`, tong, kyNang, level }, null, 2) + "\n");
console.log(`Đã ghi ${out}`);
for (const k of kyNang) console.log(`  ${k.ten.padEnd(9)} /${k.toiDa}: ${k.khoang.map((x) => `${x.tu}-${x.den}`).join(" · ")}`);
console.log(`  Tổng /${tong}: ${level.map((l) => `${l.tu}-${l.den} ${l.lop}`).join(" · ")}`);
