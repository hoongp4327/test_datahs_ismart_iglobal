/**
 * ĐÁP ÁN + BIỂU ĐIỂM iGLOBAL — chỉ server đọc file này (Netlify Function / Vite dev server).
 * KHÔNG import file này từ src/ — làm vậy là đáp án lộ ra trình duyệt.
 *
 * Câu có `dung: null` = CHƯA CÓ ĐÁP ÁN: bài vẫn nộp được, câu trả lời vẫn ghi vào sheet,
 * nhưng câu đó tạm tính 0 điểm và cột ghi_chu báo "chưa có đáp án".
 *
 * Tổng phần online: Listening 20 + Reading 15 + Writing 10 = 45
 * (Speaking 20 thi trực tiếp → tổng khung iGLOBAL 65).
 */
import { DAI_TOI_DA, MOI_CAU, type KyNangTest } from "./de-thi";

type DapAnCau =
  /** Một trong các đáp án đúng (so sánh không phân biệt hoa thường, dấu câu, khoảng trắng). */
  | { diem: number; dung: string[] | null }
  /** Giáo viên chấm tay. goiY hiện ở trang chấm và ghi chú tiêu đề cột trên sheet. */
  | { diem: number; giaoVienCham: true; goiY: string };

export const DAP_AN: Record<string, DapAnCau> = {
  // ---------- LISTENING (20) ----------
  // Nguồn: sheet "iGLOBAL_Diagnostic Test V3 TH", tab LISTENING.
  // Part 1: 3 câu × 1 = 3 (MCQ A/B/C)
  "L1-1": { diem: 1, dung: ["A"] }, // 6:00
  "L1-2": { diem: 1, dung: ["B"] }, // science
  "L1-3": { diem: 1, dung: ["B"] }, // a green jacket
  // Part 2: 4 câu × 2 = 8 (điền MỘT TỪ hoặc MỘT SỐ, không phân biệt hoa thường)
  "L2-1": { diem: 2, dung: ["wetlands"] }, // Marshview Wetlands Centre
  "L2-2": { diem: 2, dung: ["15", "15th", "fifteenth"] },
  "L2-3": { diem: 2, dung: ["7:00", "7", "seven", "7am", "7 am", "7 a.m.", "7.00", "07:00", "7:00 am", "7:00 a.m."] },
  "L2-4": { diem: 2, dung: ["hat"] },
  // Part 3: 3 câu × 3 = 9 (MCQ A/B/C)
  "L3-1": { diem: 3, dung: ["A"] }, // He needs his phone to contact his family.
  "L3-2": { diem: 3, dung: ["B"] }, // It took too much lesson time.
  "L3-3": { diem: 3, dung: ["B"] }, // How phone use in lessons should be controlled

  // ---------- READING (15) ----------
  // Part 1: 3 câu × 1 = 3. Hình: thư viện đóng cửa tới 2 p.m. · tin nhắn của Sofia · cấm ăn uống phòng máy
  "R1-1": { diem: 1, dung: ["A"] },
  "R1-2": { diem: 1, dung: ["C"] },
  "R1-3": { diem: 1, dung: ["D"] },
  // Part 2: 3 câu × 2 = 6 (blog Pinewood)
  "R2-1": { diem: 2, dung: ["True"] }, // "much cooler than in the city"
  "R2-2": { diem: 2, dung: ["B"] }, // "more expensive than the ones in the supermarket"
  "R2-3": { diem: 2, dung: ["A"] }, // "never seen a lake as beautiful as that one"
  // Part 3: 2 câu × 3 = 6 (bài báo Learning Without the Bell)
  "R3-1": { diem: 3, dung: ["B"] }, // Đoạn C: Problems that still need solving
  "R3-2": { diem: 3, dung: ["Not Given"] }, // chỉ nói timetable chỉnh 2 lần, không nói vì học sinh đi xe buýt

  // ---------- WRITING (10) ----------
  // Part 1: 3 câu × 1 = 3 (chia dạng đúng của từ trong ngoặc)
  "W1-1": { diem: 1, dung: ["is raining", "'s raining"] },
  "W1-2": { diem: 1, dung: ["went"] },
  "W1-3": { diem: 1, dung: ["taller"] },
  // Part 2: 1 email × 7 — GIÁO VIÊN CHẤM, nhập vào cột diem_writing_p2_gv trên sheet.
  "W2-1": {
    diem: 7,
    giaoVienCham: true,
    // Nguồn: cột "Mô tả" của rubric Viết trong "iGLOBAL Online_Diagnostic_Test_Guidelines TH.docx".
    // Mỗi dòng một ý; dòng bắt đầu bằng "A. " / "B. " / "C. " là tiêu đề tiêu chí (trang chấm in đậm).
    goiY: [
      "Đánh giá độc lập 3 tiêu chí theo mô tả từng mức điểm, không chấm cảm tính hoặc chấm ngược. Tổng = A + B + C, tối đa 7 điểm.",
      "A. Nội dung & mức độ hoàn thành yêu cầu (0–3)",
      "3 — Đáp ứng đầy đủ 3 yêu cầu nội dung; mỗi ý được phát triển bằng thông tin bổ sung, giải thích hoặc ví dụ phù hợp.",
      "2 — Đáp ứng đủ 3 yêu cầu nội dung nhưng ít nhất một ý chưa được phát triển, chỉ dừng ở mức nêu thông tin.",
      "1 — Chỉ đáp ứng 1–2 yêu cầu nội dung hoặc có phần đáng kể của bài viết lạc đề.",
      "0 — Không thực hiện yêu cầu đề bài; bài viết lạc đề hoàn toàn hoặc chủ yếu sao chép nội dung đề.",
      "B. Tổ chức & phát triển ý (0–2)",
      "2 — Bố cục đầy đủ, phù hợp thể loại; bao gồm cả lời chào đầu thư, câu mở, câu kết và chữ ký cuối thư. Các ý được sắp xếp logic, liên kết mạch lạc bằng các phương tiện nối ý đa dạng.",
      "1 — Có tổ chức ý cơ bản nhưng bố cục chưa hoàn chỉnh, mang tính liệt kê hơn là một đoạn văn có tính kết nối xuyên suốt; liên kết giữa các câu còn hạn chế hoặc lặp lại nhiều lần.",
      "0 — Thiếu bố cục và trình tự logic; các ý không được liên kết rõ ràng, gây khó khăn cho việc theo dõi nội dung.",
      "C. Phạm vi & độ chính xác ngôn ngữ (0–2)",
      "2 — Sử dụng chính xác đa dạng thì (>1) phù hợp; vận dụng cấu trúc câu đa dạng (ít nhất 2 câu đa mệnh đề), có câu phức và vốn từ vượt mức cơ bản. Lỗi nhỏ không ảnh hưởng đến khả năng hiểu.",
      "1 — Chủ yếu sử dụng câu đơn và thì hiện tại đơn, mặc dù đề bài yêu cầu sử dụng thêm thì khác. Cấu trúc ngữ pháp và từ vựng cơ bản; còn lỗi ngôn ngữ nhưng nội dung nhìn chung vẫn hiểu được.",
      "0 — Vốn từ và cấu trúc quá hạn chế hoặc lỗi ngôn ngữ nghiêm trọng, khiến phần lớn nội dung không thể hiểu được.",
      "Tham khảo: 7 ≈ iGLOBAL 3+ · 6 ≈ iGLOBAL 3 · 5 ≈ iGLOBAL 2–3 · 3–4 ≈ iGLOBAL 2 · 1–2 ≈ iGLOBAL 1.",
    ].join("\n"),
  },
};

/** Chữ thường, bỏ dấu câu, gộp khoảng trắng: " Tram. " → "tram", "can't" → "can t". */
export function chuanHoa(s: string) {
  return String(s ?? "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type KetQuaCau = {
  id: string;
  kyNang: KyNangTest;
  traLoi: string;
  diem: number;
  toiDa: number;
  /** dung / sai / trong / chua-co-dap-an / gv-cham (giáo viên chấm tay, máy tính 0 điểm) */
  trangThai: "dung" | "sai" | "trong" | "chua-co-dap-an" | "gv-cham";
};

function chamCau(id: string, traLoiGoc: string): Omit<KetQuaCau, "kyNang"> {
  const da = DAP_AN[id];
  const traLoi = String(traLoiGoc ?? "").trim().slice(0, DAI_TOI_DA({ id }));
  const toiDa = da?.diem ?? 0;
  if (!da) return { id, traLoi, diem: 0, toiDa, trangThai: "chua-co-dap-an" };
  if ("giaoVienCham" in da) return { id, traLoi, diem: 0, toiDa, trangThai: "gv-cham" };
  if (!traLoi) return { id, traLoi, diem: 0, toiDa, trangThai: "trong" };

  if (!da.dung) return { id, traLoi, diem: 0, toiDa, trangThai: "chua-co-dap-an" };
  const dung = da.dung.some((d) => chuanHoa(d) === chuanHoa(traLoi));
  return { id, traLoi, diem: dung ? toiDa : 0, toiDa, trangThai: dung ? "dung" : "sai" };
}

export function chamBai(traLoi: Record<string, string>) {
  const chiTiet: KetQuaCau[] = MOI_CAU.map((c) => ({ ...chamCau(c.id, traLoi[c.id] ?? ""), kyNang: c.kyNang }));
  const tong = (kn?: KyNangTest) =>
    chiTiet.filter((c) => !kn || c.kyNang === kn).reduce((s, c) => s + c.diem, 0);
  const chuaCoDapAn = chiTiet.filter((c) => c.trangThai === "chua-co-dap-an").map((c) => c.id);
  /** Điểm tối đa phần giáo viên chấm (Writing Part 2 = 7). */
  const toiDaGv = chiTiet.filter((c) => c.trangThai === "gv-cham").reduce((s, c) => s + c.toiDa, 0);
  return {
    listening: tong("listening"),
    reading: tong("reading"),
    writing: tong("writing"),
    tong: tong(),
    chiTiet,
    chuaCoDapAn,
    toiDaGv,
  };
}
