// Ngân hàng 200 câu Kỹ thuật điện (8 chương), 8 đề cố định phủ trọn ngân hàng, Đề mẫu HUMG Mã 195 và bộ Tạo đề riêng
import { CH1_2_QUESTIONS } from "./ch1_2.js";
import { CH3_4_QUESTIONS } from "./ch3_4.js";
import { CH5_7_QUESTIONS } from "./ch5_7.js";
import { CH6_QUESTIONS } from "./ch6.js";
import { CH8_QUESTIONS } from "./ch8.js";
import { applyNumericVariant, createRng, shuffleWithRng } from "./variants.js";

export const CHAPTER_NAMES = {
  1: "Chương 1: Khái niệm cơ bản về mạch điện",
  2: "Chương 2: Dòng điện xoay chiều hình sin một pha",
  3: "Chương 3: Phương pháp giải mạch điện tuyến tính",
  4: "Chương 4: Mạch điện ba pha",
  5: "Chương 5: Máy biến áp",
  6: "Chương 6: Động cơ không đồng bộ",
  7: "Chương 7: Máy điện đồng bộ",
  8: "Chương 8: Máy điện một chiều"
};

export const CHAPTER_SHORT = {
  1: "Ch.1",
  2: "Ch.2",
  3: "Ch.3",
  4: "Ch.4",
  5: "Ch.5",
  6: "Ch.6",
  7: "Ch.7",
  8: "Ch.8"
};

export const ALL_QUESTIONS = [
  ...CH1_2_QUESTIONS,
  ...CH3_4_QUESTIONS,
  ...CH5_7_QUESTIONS,
  ...CH6_QUESTIONS,
  ...CH8_QUESTIONS
];

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

export const QUESTIONS_BY_CHAPTER = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [] };
for (const q of ALL_QUESTIONS) {
  QUESTIONS_BY_CHAPTER[q.chapter].push(q);
}

// Ma trận phân phối 8 đề cố định x 25 câu = đúng 200 câu (mỗi đề đủ cả 8 chương, không trùng lặp câu nào giữa 8 đề)
const FIXED_MATRIX = [
  { 1: 2, 2: 3, 3: 1, 4: 3, 5: 3, 6: 7, 7: 1, 8: 5 }, // Đề 1 (25)
  { 1: 2, 2: 3, 3: 1, 4: 3, 5: 3, 6: 7, 7: 1, 8: 5 }, // Đề 2 (25)
  { 1: 2, 2: 3, 3: 1, 4: 3, 5: 3, 6: 7, 7: 1, 8: 5 }, // Đề 3 (25)
  { 1: 1, 2: 3, 3: 1, 4: 3, 5: 3, 6: 8, 7: 1, 8: 5 }, // Đề 4 (25)
  { 1: 1, 2: 3, 3: 1, 4: 3, 5: 2, 6: 9, 7: 1, 8: 5 }, // Đề 5 (25)
  { 1: 1, 2: 3, 3: 1, 4: 3, 5: 2, 6: 9, 7: 1, 8: 5 }, // Đề 6 (25)
  { 1: 1, 2: 3, 3: 2, 4: 3, 5: 2, 6: 8, 7: 1, 8: 5 }, // Đề 7 (25)
  { 1: 1, 2: 3, 3: 2, 4: 3, 5: 2, 6: 8, 7: 1, 8: 5 }  // Đề 8 (25)
];

function buildFixedBankExams() {
  const poolRng = createRng(20260419);
  const pools = {};
  for (let ch = 1; ch <= 8; ch++) {
    pools[ch] = shuffleWithRng(QUESTIONS_BY_CHAPTER[ch], poolRng);
  }
  const cursors = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };

  return FIXED_MATRIX.map((dist, idx) => {
    const num = idx + 1;
    const picked = [];
    for (let ch = 1; ch <= 8; ch++) {
      const count = dist[ch];
      const slice = pools[ch].slice(cursors[ch], cursors[ch] + count);
      cursors[ch] += count;
      picked.push(...slice);
    }
    // Xáo trộn vị trí 25 câu trong mỗi đề để không xếp liền theo thứ tự chương
    const examOrderRng = createRng(5500 + num * 313);
    const questions = shuffleWithRng(picked, examOrderRng);
    return {
      id: `de-${num}`,
      code: `Đề ${num}`,
      title: `Đề thi số ${num}`,
      subtitle: "25 câu trắc nghiệm • Đủ 8 chương",
      badge: "Ngân hàng",
      timeMinutes: 60,
      seed: 1000 + num * 137,
      distribution: dist,
      questions
    };
  });
}

// Đề thi mẫu thực tế HUMG – Mã đề 195 (25 câu, đối chiếu nguyên bản từ đề thi kết thúc học phần)
function buildHumg195Exam() {
  const get = (id) => QUESTION_MAP.get(id);

  const q1 = {
    ...get("2.23"),
    id: "195-1",
    sourceId: "2.23",
    stem: "Xác định công suất tác dụng trong sơ đồ mạch điện xoay chiều như hình vẽ biết $I_1 = 3\\,\\text{A};\\; I_2 = 4\\,\\text{A};\\; I = 5\\,\\text{A};\\; R_1 = R_2 = 3\\,\\Omega;\\; R = 2\\,\\Omega$. Đáp án nào **đúng**?",
    correct: "$125\\,\\text{W}$",
    distractors: ["$100\\,\\text{W}$", "$150\\,\\text{W}$", "$288\\,\\text{W}$"],
    explanation: "Công suất tác dụng chỉ tiêu tán trên các phần tử điện trở:\n$$P = I_1^2 R_1 + I_2^2 R_2 + I^2 R = 3^2\\cdot 3 + 4^2\\cdot 3 + 5^2\\cdot 2 = 27 + 48 + 50 = \\mathbf{125\\,\\text{W}}$$"
  };

  const q3 = {
    ...get("2.20"),
    id: "195-3",
    sourceId: "2.20",
    stem: "Trong mạch điện xoay chiều biết $u = 141\\sin(314t + 80^\\circ)\\,\\text{V};\\; i = 14{,}1\\sin(314t + 50^\\circ)\\,\\text{A}$. Tính công suất tác dụng trong mạch. Đáp án nào **đúng**?",
    correct: "$866\\,\\text{W}$",
    distractors: ["$500\\,\\text{W}$", "$1000\\,\\text{W}$", "$616\\,\\text{W}$"],
    explanation: "$U = \\dfrac{141}{\\sqrt{2}} \\approx 100\\,\\text{V}$, $I = \\dfrac{14{,}1}{\\sqrt{2}} \\approx 10\\,\\text{A}$, góc lệch pha $\\varphi = 80^\\circ - 50^\\circ = 30^\\circ$.\nCông suất tác dụng: $P = U I \\cos\\varphi = 100 \\cdot 10 \\cdot \\cos 30^\\circ \\approx \\mathbf{866\\,\\text{W}}$."
  };

  const q4 = {
    ...get("1.3"),
    id: "195-4",
    sourceId: "1.3",
    correct: "Mạch điện đơn giản nhất là mạch không có nút, chỉ có bốn nhánh và có một vòng.",
    explanation: "Mạch điện đơn giản nhất là mạch không có nút, chỉ có **một nhánh** khép kín và có **một vòng** (không phải bốn nhánh)."
  };

  const q19 = {
    id: "195-19",
    sourceId: "6.52–6.54",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Biết tần số dòng điện stato $f_1 = 50\\,\\text{Hz}$ và sức điện động roto khi đứng yên $E_{20} = 200\\,\\text{V}$. Hãy xác định độ trượt $s$, sức điện động $E_2$ và tần số dòng điện roto $f_2$ tại điểm làm việc $b$. Đáp án nào **đúng**?",
    image: "diagrams/d_6_52.jpg",
    correct: "$s = 0{,}5;\\; E_2 = 100\\,\\text{V};\\; f_2 = 25\\,\\text{Hz}$",
    distractors: [
      "$s = 1{,}5;\\; E_2 = 300\\,\\text{V};\\; f_2 = 75\\,\\text{Hz}$",
      "$s = 0{,}5;\\; E_2 = 300\\,\\text{V};\\; f_2 = 25\\,\\text{Hz}$",
      "$s = 1;\\; E_2 = 200\\,\\text{V};\\; f_2 = 50\\,\\text{Hz}$"
    ],
    explanation: "Điểm $b$ nằm trên đường đặc tính cơ nét liền, ở chính giữa vạch $s = 0$ và trục $M$ ($s = 1$) nên độ trượt **$s = 0{,}5$**.\nTừ đó:\n- $E_2 = |s|\\,E_{20} = 0{,}5 \\times 200 = \\mathbf{100\\,\\text{V}}$\n- $f_2 = |s|\\,f_1 = 0{,}5 \\times 50 = \\mathbf{25\\,\\text{Hz}}$."
  };

  const q23 = {
    id: "195-23",
    sourceId: "6.47",
    chapter: 6,
    stem: "Sơ đồ nào trong các sơ đồ khởi động động cơ không đồng bộ sau vừa cho phép giảm dòng điện khởi động, đồng thời làm tăng mô men khởi động? Đáp án nào **đúng**?",
    image: "diagrams/d_6_47_exam.jpg",
    correct: "Sơ đồ hình 3.",
    distractors: ["Sơ đồ hình 1.", "Sơ đồ hình 2.", "Sơ đồ hình 4."],
    explanation: "Quan sát thứ tự hình trong Mã đề 195:\n- Hình 1: Cuộn kháng; Hình 2: Biến áp tự ngẫu; Hình 4: Đổi nối $\\Delta - Y$ (đều giảm điện áp stato nên làm giảm mô men khởi động).\n- **Hình 3**: Mắc thêm điện trở phụ vào mạch roto dây quấn — là phương pháp duy nhất **vừa giảm dòng khởi động vừa tăng mô men khởi động**."
  };

  const questions = [
    q1,
    get("1.8"),
    q3,
    q4,
    get("1.10"),
    get("2.2"),
    get("4.24"),
    get("4.23"),
    get("4.7"),
    get("4.1"),
    get("4.19"),
    get("4.9"),
    get("5.16"),
    get("5.8"),
    get("5.17"),
    get("5.15"),
    get("5.4"),
    get("8.36"),
    q19,
    get("6.8"),
    get("6.57"),
    get("6.31"),
    q23,
    get("6.37"),
    get("6.19")
  ];

  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };
  for (const q of questions) dist[q.chapter]++;

  return {
    id: "humg-195",
    code: "Mã đề 195",
    title: "Đề thi mẫu HUMG – Mã 195",
    subtitle: "25 câu • Đề thi kết thúc học phần tham khảo",
    badge: "Đề mẫu thực tế",
    isReferenceExam: true,
    timeMinutes: 60,
    seed: 1952026,
    distribution: dist,
    questions
  };
}

export const BANK_EXAMS = buildFixedBankExams();
export const REFERENCE_EXAM = buildHumg195Exam();
export const FIXED_EXAMS = [...BANK_EXAMS, REFERENCE_EXAM];

export const DEFAULT_CUSTOM_COUNTS = { 1: 2, 2: 3, 3: 1, 4: 3, 5: 3, 6: 7, 7: 1, 8: 5 };

// Tự động tạo phân phối ngẫu nhiên đủ cả 8 chương (mỗi lần tạo đề phân phối khác nhau một chút như đề thật)
export function buildRandomEightChapterCounts(totalCount = 25, rng = Math.random) {
  const target = Math.max(8, Math.min(ALL_QUESTIONS.length, Math.floor(totalCount)));
  // Trọng số bám sát tỉ trọng thực tế của ngân hàng 8 chương
  const weights = { 1: 11, 2: 24, 3: 10, 4: 24, 5: 20, 6: 63, 7: 8, 8: 40 };
  const counts = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 };
  let remaining = target - 8;

  // Nhiễu nhẹ trọng số mỗi lần tạo đề để phân phối tự nhiên và đa dạng
  const jittered = {};
  for (let ch = 1; ch <= 8; ch++) {
    jittered[ch] = weights[ch] * (0.72 + rng() * 0.56);
  }

  while (remaining > 0) {
    let sumW = 0;
    const eligible = [];
    for (let ch = 1; ch <= 8; ch++) {
      const cap = QUESTIONS_BY_CHAPTER[ch].length;
      // Giữ giới hạn tự nhiên để không dồn quá lệch vào 1 chương nhỏ
      const softCap = Math.min(cap, Math.max(2, Math.ceil((weights[ch] / 200) * target * 1.45)));
      if (counts[ch] < softCap) {
        eligible.push(ch);
        sumW += jittered[ch];
      }
    }
    if (eligible.length === 0) {
      // Fallback sang cap thật nếu target lớn
      for (let ch = 1; ch <= 8; ch++) {
        if (counts[ch] < QUESTIONS_BY_CHAPTER[ch].length) {
          eligible.push(ch);
          sumW += jittered[ch];
        }
      }
    }
    if (eligible.length === 0) break;

    let r = rng() * sumW;
    let chosen = eligible[eligible.length - 1];
    for (const ch of eligible) {
      r -= jittered[ch];
      if (r <= 0) {
        chosen = ch;
        break;
      }
    }
    counts[chosen] += 1;
    remaining -= 1;
  }

  return counts;
}

const LABELS = ["A", "B", "C", "D"];

function prepareQuestionItem(rawQ, index, rng, varyNumbers) {
  const q = varyNumbers ? applyNumericVariant(rawQ, rng) : { ...rawQ, isVariant: false };
  const pickedDistractors = shuffleWithRng(q.distractors, rng).slice(0, 3);
  const rawOptions = [
    { text: q.correct, isCorrect: true },
    ...pickedDistractors.map((text) => ({ text, isCorrect: false }))
  ];
  const shuffled = shuffleWithRng(rawOptions, rng);
  const options = shuffled.map((opt, idx) => ({
    label: LABELS[idx],
    text: opt.text,
    isCorrect: opt.isCorrect
  }));
  const correctLabel = options.find((o) => o.isCorrect).label;

  return {
    order: index + 1,
    id: q.id,
    sourceId: q.sourceId || q.id,
    chapter: q.chapter,
    stem: q.stem,
    image: q.image || null,
    isVariant: Boolean(q.isVariant),
    options,
    correctLabel,
    explanation: q.explanation
  };
}

export function startFixedExam(examId, { varyNumbers = false } = {}) {
  const def = FIXED_EXAMS.find((e) => e.id === examId);
  if (!def) throw new Error(`Không tìm thấy đề: ${examId}`);
  const seed = varyNumbers ? ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0) : def.seed;
  const rng = createRng(seed);
  const items = def.questions.map((q, idx) => prepareQuestionItem(q, idx, rng, varyNumbers));
  return {
    examId: def.id,
    code: def.code,
    title: varyNumbers ? `${def.title} (đã đổi số liệu)` : def.title,
    isCustom: false,
    varyNumbers,
    timeMinutes: def.timeMinutes,
    seed,
    distribution: def.distribution,
    items
  };
}

export function generateCustomExam({
  countsByChapter = null,
  totalCount = 25,
  varyNumbers = true,
  timeMinutes = 60,
  seed = null
} = {}) {
  const actualSeed = seed !== null ? (seed >>> 0) : ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  const rng = createRng(actualSeed);
  const targetCounts = countsByChapter || buildRandomEightChapterCounts(totalCount, rng);
  const selected = [];
  const actualDist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };

  for (let ch = 1; ch <= 8; ch++) {
    const avail = QUESTIONS_BY_CHAPTER[ch];
    const req = Math.max(0, Math.min(avail.length, Number(targetCounts[ch] || 0)));
    if (req > 0) {
      const picked = shuffleWithRng(avail, rng).slice(0, req);
      selected.push(...picked);
      actualDist[ch] = req;
    }
  }

  const ordered = shuffleWithRng(selected, rng);
  const items = ordered.map((q, idx) => prepareQuestionItem(q, idx, rng, varyNumbers));
  const codeTag = String(actualSeed % 9000 + 1000);

  return {
    examId: `custom-${codeTag}`,
    code: `Đề tự tạo #${codeTag}`,
    title: `Đề tự tạo #${codeTag}`,
    isCustom: true,
    varyNumbers,
    timeMinutes,
    seed: actualSeed,
    distribution: actualDist,
    items
  };
}

export function buildRetryWrongExam(wrongItems, parentTitle) {
  const seed = ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  const rng = createRng(seed);
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };

  const items = wrongItems.map((item, idx) => {
    dist[item.chapter]++;
    const shuffled = shuffleWithRng(item.options, rng);
    const options = shuffled.map((o, i) => ({
      label: LABELS[i],
      text: o.text,
      isCorrect: o.isCorrect
    }));
    return {
      ...item,
      order: idx + 1,
      options,
      correctLabel: options.find((o) => o.isCorrect).label
    };
  });

  return {
    examId: `retry-${seed % 9000 + 1000}`,
    code: "Luyện câu sai",
    title: `Luyện lại ${items.length} câu sai (${parentTitle})`,
    isCustom: true,
    varyNumbers: false,
    timeMinutes: Math.max(15, items.length * 2),
    seed,
    distribution: dist,
    items
  };
}
