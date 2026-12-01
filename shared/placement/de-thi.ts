/**
 * Đề iGLOBAL Online Placement Test — phần HIỂN THỊ (không có đáp án).
 * Nội dung lấy từ Google Form "iGLOBAL PLACEMENT TEST V3 TH".
 * File này được đóng gói vào trình duyệt. Đáp án nằm riêng ở dap-an.ts, chỉ server đọc.
 *
 * Sửa câu chữ → sửa ở đây. Thêm/bớt câu → sửa cả dap-an.ts (id phải khớp).
 */

export type KyNangTest = "listening" | "reading" | "writing";

export type LuaChon = { gt: string; nhan?: string; anh?: string };

export type Cau =
  /** Chọn một đáp án (chữ cái, True/False, hoặc câu trả lời có hình). */
  | { id: string; kieu: "chon"; de?: string; anh?: string; luaChon: LuaChon[]; hang?: boolean }
  /** Điền một từ / một số vào chỗ trống: truoc ____ sau. */
  | { id: string; kieu: "dien"; de?: string; truoc?: string; sau?: string }
  /** Sắp xếp chữ cái thành từ, có hình gợi ý. */
  | { id: string; kieu: "sap-xep"; chu: string; anh: string }
  /** Trả lời bằng một câu hoàn chỉnh. */
  | { id: string; kieu: "cau"; de: string }
  /** Viết một bài ngắn (email): đề + các ý cần có + số từ. */
  | { id: string; kieu: "viet"; de: string; yeuCau?: string[]; soTu?: [number, number] };

export type Phan = {
  id: string;
  kyNang: KyNangTest;
  tieuDe: string;
  huongDan: string;
  /** File ghi âm của phần nghe (trong public/). */
  amThanh?: string;
  /** Video YouTube chứa audio — chỉ dùng khi chưa có file ghi âm. */
  youtube?: string;
  /** Bảng hình A–F dùng chung cho các câu chọn chữ cái. */
  luoiAnh?: { chu: string; anh: string }[];
  /** Một hình lớn dùng chung cho cả phần. */
  anhChung?: string;
  doanVan?: { tieuDe: string; doan: string[] };
  viDu?: { hoi: string; traLoi: string };
  cauHoi: Cau[];
};

const A = (ten: string) => `/images/placement/${ten}.webp`;
const CHU = "ABCDEF";
/** ["6:00", ...] → [{ gt: "A", nhan: "6:00" }, ...] */
const chonChu = (ds: string[]): LuaChon[] => ds.map((nhan, j) => ({ gt: CHU[j], nhan }));

/** 6 nghĩa A–F dùng chung cho Reading Part 1 (3 nghĩa thừa). */
const NGHIA_R1 = chonChu([
  "You can use the library in the afternoon.",
  "You must pay before you enter.",
  "Emma should begin working alone.",
  "You must eat outside this room.",
  "Students must wear a uniform here.",
  "This room is only for teachers.",
]);

export const DE_THI = {
  ten: "iGLOBAL Online Placement Test",
  moTa: "Bài kiểm tra xếp lớp đầu vào chương trình iGLOBAL",
  thoiGianPhut: 35,
  youtubeKiemTraLoa: "BoiOoVqfbdI",
  tongKet: [
    { kyNang: "listening" as const, ten: "Listening", soCau: 10, diem: 20 },
    { kyNang: "reading" as const, ten: "Reading", soCau: 8, diem: 15 },
    { kyNang: "writing" as const, ten: "Writing", soCau: 4, diem: 10 },
  ],
  phan: [
    {
      id: "L1",
      kyNang: "listening",
      tieuDe: "Listening – Part 1",
      huongDan: "Listen and choose the correct answer for Questions 1–3. You will hear the audio TWICE.",
      amThanh: "/audio/placement/L1.mp3",
      cauHoi: [
        ["What time does Emma get up on school days?", ["6:00", "6:30", "7:00"]],
        ["What is Alex's favourite subject?", ["Maths", "Science", "English"]],
        ["What is Rachel wearing today?", ["a blue jacket", "a green jacket", "a green shirt"]],
      ].map(([de, chon], i) => ({
        id: `L1-${i + 1}`,
        kieu: "chon" as const,
        de: `Question ${i + 1}: ${de}`,
        luaChon: chonChu(chon as string[]),
      })),
    },
    {
      id: "L2",
      kyNang: "listening",
      tieuDe: "Listening – Part 2",
      huongDan:
        "Listen to Ms. Palmer talking to her class about a school trip. Complete the notes for Questions 4–7. Write ONE WORD OR A NUMBER for each answer. You will hear the audio TWICE.",
      amThanh: "/audio/placement/L2.mp3",
      cauHoi: [
        { id: "L2-1", kieu: "dien", de: "Question 4 · SCHOOL TRIP — Destination", truoc: "Marshview", sau: "Centre" },
        { id: "L2-2", kieu: "dien", de: "Question 5 · Date", truoc: "Saturday,", sau: "April" },
        { id: "L2-3", kieu: "dien", de: "Question 6 · The bus leaves the school gate at", sau: "a.m." },
        { id: "L2-4", kieu: "dien", de: "Question 7 · Students must bring", truoc: "a" },
      ],
    },
    {
      id: "L3",
      kyNang: "listening",
      tieuDe: "Listening – Part 3",
      huongDan:
        "Listen to a teacher, Ms. Reid, and three students — Ben, Sofia and Jack — discussing a new school rule about phones. Then choose the correct answer for Questions 8–10. You will hear the audio TWICE.",
      amThanh: "/audio/placement/L3.mp3",
      cauHoi: [
        [
          "Why does Ben disagree with a complete ban?",
          [
            "He needs his phone to contact his family.",
            "He uses his phone to study in lessons.",
            "He thinks teachers also use their phones.",
          ],
        ],
        [
          "What happened when Jack's class collected phones at the start of lessons?",
          ["Some phones were lost.", "It took too much lesson time.", "Students complained to their parents."],
        ],
        [
          "What is the main topic of the discussion?",
          [
            "Whether phones should be banned from the school entirely",
            "How phone use in lessons should be controlled",
            "Which phones students are allowed to buy",
          ],
        ],
      ].map(([de, chon], i) => ({
        id: `L3-${i + 1}`,
        kieu: "chon" as const,
        de: `Question ${i + 8}: ${de}`,
        luaChon: chonChu(chon as string[]),
      })),
    },
    {
      id: "R1",
      kyNang: "reading",
      tieuDe: "Reading – Part 1",
      huongDan:
        "Look at the signs and messages in Questions 1–3. Match each one with the correct meaning A–F. There are three extra meanings you do not need.",
      cauHoi: [1, 2, 3].map((n) => ({
        id: `R1-${n}`,
        kieu: "chon" as const,
        de: `Question ${n}`,
        anh: A(`r1-${n}`),
        luaChon: NGHIA_R1,
      })),
    },
    {
      id: "R2",
      kyNang: "reading",
      tieuDe: "Reading – Part 2",
      huongDan: "Read Lucy's blog post and answer Questions 4–6.",
      doanVan: {
        tieuDe: "A Weekend in Pinewood",
        doan: [
          "Last weekend my family went to Pinewood for the first time. We left home at five in the morning and arrived at about eleven. The weather was much cooler than in the city, so I wore a jacket all day — something I never do at home!",
          "On Saturday, we visited a flower garden and a strawberry farm. My younger brother Sam wanted to pick the strawberries himself, but they were more expensive than the ones in the supermarket, so my mother bought only a small box.",
          "On Sunday morning, we walked around Mirror Lake. I have been to a lot of beautiful places, but I have never seen a lake as beautiful as that one. We got home late on Sunday night, and I fell asleep on the bus.",
        ],
      },
      cauHoi: [
        {
          id: "R2-1",
          kieu: "chon",
          de: "Question 4: The weather in Pinewood was colder than in the city.",
          luaChon: [{ gt: "True" }, { gt: "False" }],
          hang: true,
        },
        {
          id: "R2-2",
          kieu: "chon",
          de: "Question 5: Why did Lucy's mother buy only a small box of strawberries?",
          luaChon: chonChu(["Sam did not like them.", "They cost more than in the supermarket.", "The farm was closing."]),
        },
        {
          id: "R2-3",
          kieu: "chon",
          de: "Question 6: What does Lucy say about Mirror Lake?",
          luaChon: chonChu([
            "It is the most beautiful lake she has seen.",
            "It was too crowded.",
            "She has visited it many times.",
          ]),
        },
      ],
    },
    {
      id: "R3",
      kyNang: "reading",
      tieuDe: "Reading – Part 3",
      huongDan: "Read the article and answer Questions 7–8.",
      doanVan: {
        tieuDe: "Learning Without the Bell",
        doan: [
          "A. For most students, the school day is organised around a bell. It rings at the start of a lesson, and it rings again forty-five minutes later, whether the class has finished its work or not. Two years ago, a secondary school in Ashford decided to switch the bell off for one morning a week. Teachers were told to end their lessons when the work was done, not when the clock said so. Nobody at the school expected the change to last more than a term.",
          "B. The results surprised almost everyone. Teachers reported that the noise in the corridors dropped sharply, because students were no longer moving between rooms at the same moment. Several teachers said that they had been rushing the last ten minutes of every lesson for years without realising it. One science teacher, whose classes often involve experiments, explained that her students were finally able to finish an experiment and then discuss it in the same session — something that had almost never happened before.",
          "C. Not everything worked. Students who travelled to school by bus found the new system confusing at first, and a few complained that they had no idea when to eat lunch. The school has been collecting feedback since the trial began, and the timetable has been adjusted twice. Even so, when parents were asked last month whether the school should continue, more than eighty per cent said yes.",
        ],
      },
      cauHoi: [
        {
          id: "R3-1",
          kieu: "chon",
          de: "Question 7: Choose the correct heading for Paragraph C.",
          luaChon: chonChu([
            "A change that began as an experiment",
            "Problems that still need solving",
            "Unexpected benefits for teachers and students",
            "Why the school bell was invented",
            "A plan to close the school",
          ]),
        },
        {
          id: "R3-2",
          kieu: "chon",
          de: "Question 8: The school has introduced a new timetable to help students who travel to school by bus.",
          luaChon: [{ gt: "True" }, { gt: "False" }, { gt: "Not Given" }],
          hang: true,
        },
      ],
    },
    {
      id: "W1",
      kyNang: "writing",
      tieuDe: "Writing – Part 1",
      huongDan: "Complete each sentence with the correct form of the word in brackets.",
      cauHoi: [
        { id: "W1-1", kieu: "dien", de: "Question 1", truoc: "Look! It", sau: "again.  (rain)" },
        { id: "W1-2", kieu: "dien", de: "Question 2", truoc: "We", sau: "to the museum last Friday.  (go)" },
        { id: "W1-3", kieu: "dien", de: "Question 3", truoc: "Lucy is", sau: "than her brother.  (tall)" },
      ],
    },
    {
      id: "W2",
      kyNang: "writing",
      tieuDe: "Writing – Part 2",
      huongDan: "Read the task and write an email. Write 50–70 words.",
      cauHoi: [
        {
          id: "W2-1",
          kieu: "viet",
          de: "You are going to move to a new school next month. Write an email to your friend Ben.",
          yeuCau: [
            "tell him why you are moving",
            "say what you will miss about your school and why",
            "ask him one question about his school",
          ],
          soTu: [50, 70],
        },
      ],
    },
  ] satisfies Phan[] as Phan[],
};

/** Đề bài đầy đủ dạng chữ (đề + các ý + số từ) — dùng cho trang chấm và ghi chú trên sheet. */
export function deDayDu(c: Cau): string {
  if (c.kieu !== "viet") return "de" in c ? c.de ?? "" : "";
  const y = (c.yeuCau ?? []).map((x) => `• ${x}`).join("\n");
  return [c.de, y && `In your email:\n${y}`, c.soTu && `Write ${c.soTu[0]}–${c.soTu[1]} words.`]
    .filter(Boolean)
    .join("\n");
}

/** Đếm từ trong bài viết. */
export const demTu = (s: string) => (String(s ?? "").trim().match(/\S+/g) ?? []).length;

/** Độ dài tối đa (ký tự) của một câu trả lời: bài viết dài hơn câu trả lời ngắn. */
export const DAI_TOI_DA = (c: { id: string }) => (MOI_CAU_VIET.has(c.id) ? 3000 : 300);

/** Danh sách id mọi câu, theo đúng thứ tự trong đề. */
export const MOI_CAU = DE_THI.phan.flatMap((p) => p.cauHoi.map((c) => ({ id: c.id, phan: p.id, kyNang: p.kyNang })));

const MOI_CAU_VIET = new Set(DE_THI.phan.flatMap((p) => p.cauHoi.filter((c) => c.kieu === "viet").map((c) => c.id)));
