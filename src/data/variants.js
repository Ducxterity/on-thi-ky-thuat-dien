// Bộ sinh biến thể số liệu cho các câu bài tập tính toán (100% chạy tại trình duyệt, không gọi API)

export function createRng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng(items, rng) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function vn(num, decimals = null) {
  let s;
  if (decimals !== null) {
    s = Number(num.toFixed(decimals)).toString();
  } else {
    s = Number(num.toPrecision(10)).toString();
  }
  return s.replace(".", "{,}");
}

function uniqueDistractors(correct, candidates) {
  const out = [];
  const seen = new Set([correct]);
  for (const c of candidates) {
    if (!seen.has(c)) {
      seen.add(c);
      out.push(c);
    }
  }
  return out;
}

const GENERATORS = {
  "2.8": (q, rng) => {
    const [R, I, phi] = pick([
      [100, 2, 30],
      [120, 1.5, 40],
      [150, 2, 20],
      [200, 1.2, 35],
      [250, 1.6, 15]
    ], rng);
    const U = R * I;
    const P = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần trở $R = ${R}\\,\\Omega$ có dòng $i_r = \\sqrt{2}\\cdot ${vn(I)}\\sin(314t + ${phi}^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?`,
      correct: `$u_r = \\sqrt{2}\\cdot ${vn(U)}\\cos(314t + ${phi}^\\circ)\\,\\text{V}$`,
      distractors: [
        `$u_r = \\sqrt{2}\\cdot ${vn(U)}\\sin(314t + ${phi}^\\circ)\\,\\text{V}$`,
        `$U_r = ${vn(U)}\\,\\text{V};\\; \\psi_{ur} = ${phi}^\\circ$`,
        `$P_r = ${vn(P)}\\,\\text{W}$`
      ],
      explanation: `Ta có $U_r = R I_r = ${R}\\cdot ${vn(I)} = ${vn(U)}\\,\\text{V}$, $\\psi_{ur} = \\psi_{ir} = ${phi}^\\circ$ và $P_r = U_r I_r = ${vn(P)}\\,\\text{W}$. Do $i_r$ cho dưới dạng hàm **$\\sin$** nên $u_r$ cũng phải là hàm **$\\sin$**; viết hàm $\\cos$ là **sai**.`
    };
  },

  "2.9": (q, rng) => {
    const [R, U, phi] = pick([
      [20, 120, 45],
      [40, 200, 25],
      [50, 150, 30],
      [30, 180, 15],
      [25, 150, 40]
    ], rng);
    const I = U / R;
    const P = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần trở $R = ${R}\\,\\Omega$ biết điện áp trên nhánh $u_r = \\sqrt{2}\\cdot ${U}\\cos(314t + ${phi}^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?`,
      correct: `$i_r = \\sqrt{2}\\cdot ${vn(I)}\\sin(314t + ${phi}^\\circ)\\,\\text{A}$`,
      distractors: [
        `$I_r = ${vn(I)}\\,\\text{A};\\; \\psi_{ir} = ${phi}^\\circ$`,
        `$P_r = ${vn(P)}\\,\\text{W}$`,
        `$i_r = \\sqrt{2}\\cdot ${vn(I)}\\cos(314t + ${phi}^\\circ)\\,\\text{A}$`
      ],
      explanation: `$I_r = U_r / R = ${U}/${R} = ${vn(I)}\\,\\text{A}$, $P_r = ${U}\\cdot ${vn(I)} = ${vn(P)}\\,\\text{W}$. Vì $u_r$ dạng hàm **$\\cos$** và điện trở không làm lệch pha nên $i_r$ phải dạng **$\\cos$**; viết $\\sin$ là **sai**.`
    };
  },

  "2.11": (q, rng) => {
    const [L, I, phi] = pick([
      [0.2, 2, 40],
      [0.15, 2, 50],
      [0.3, 1.5, 35],
      [0.4, 1.2, 25]
    ], rng);
    const xL = 1000 * L;
    const U = xL * I;
    const phiU = phi + 90;
    const Q = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần cảm $L = ${vn(L)}\\,\\text{H}$ có dòng $i_L = \\sqrt{2}\\cdot ${vn(I)}\\sin(10^3 t + ${phi}^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?`,
      correct: `$u_L = \\sqrt{2}\\cdot ${vn(U)}\\cos(10^3 t + ${phiU}^\\circ)\\,\\text{V}$`,
      distractors: [
        `$u_L = \\sqrt{2}\\cdot ${vn(U)}\\sin(10^3 t + ${phiU}^\\circ)\\,\\text{V}$`,
        `$U_L = ${vn(U)}\\,\\text{V};\\; \\psi_{uL} = ${phiU}^\\circ$`,
        `$P_L = 0;\\; Q_L = ${vn(Q)}\\,\\text{VAr}$`
      ],
      explanation: `$x_L = \\omega L = 10^3\\cdot ${vn(L)} = ${vn(xL)}\\,\\Omega$; $U_L = ${vn(xL)}\\cdot ${vn(I)} = ${vn(U)}\\,\\text{V}$; $\\psi_{uL} = ${phi}^\\circ + 90^\\circ = ${phiU}^\\circ$; $Q_L = ${vn(U)}\\cdot ${vn(I)} = ${vn(Q)}\\,\\text{VAr}$. Do $i_L$ dạng $\\sin$ nên $u_L$ phải dạng $\\sin$; viết $\\cos$ là **sai**.`
    };
  },

  "2.12": (q, rng) => {
    const [L, U, phi] = pick([
      [0.1, 120, 40],
      [0.25, 150, 35],
      [0.4, 200, 28],
      [0.5, 250, 42]
    ], rng);
    const xL = 1000 * L;
    const I = U / xL;
    const phiI = phi - 90;
    const Q = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần cảm $L = ${vn(L)}\\,\\text{H}$ có điện áp $u_L = \\sqrt{2}\\cdot ${U}\\sin(10^3 t + ${phi}^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?`,
      correct: `$i_L = \\sqrt{2}\\cdot ${vn(I)}\\cos(10^3 t - ${Math.abs(phiI)}^\\circ)\\,\\text{A}$`,
      distractors: [
        `$i_L = \\sqrt{2}\\cdot ${vn(I)}\\sin(10^3 t - ${Math.abs(phiI)}^\\circ)\\,\\text{A}$`,
        `$I_L = ${vn(I)}\\,\\text{A};\\; \\psi_{iL} = ${phiI}^\\circ$`,
        `$P_L = 0;\\; Q_L = ${vn(Q)}\\,\\text{VAr}$`
      ],
      explanation: `$x_L = 10^3\\cdot ${vn(L)} = ${vn(xL)}\\,\\Omega$; $I_L = ${U}/${vn(xL)} = ${vn(I)}\\,\\text{A}$; $\\psi_{iL} = ${phi}^\\circ - 90^\\circ = ${phiI}^\\circ$; $Q_L = ${U}\\cdot ${vn(I)} = ${vn(Q)}\\,\\text{VAr}$. Vì $u_L$ dạng $\\sin$ nên $i_L$ phải dạng $\\sin$; viết $\\cos$ là **sai**.`
    };
  },

  "2.14": (q, rng) => {
    const [C_uF, I, phi] = pick([
      [20, 2, 30],
      [25, 1.5, 20],
      [5, 1.2, 35],
      [10, 2.5, 18]
    ], rng);
    const xC = 1000 / C_uF;
    const U = xC * I;
    const phiU = phi - 90;
    const Q = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần dung $C = ${C_uF}\\,\\mu\\text{F}$ có dòng $i_C = \\sqrt{2}\\cdot ${vn(I)}\\sin(10^3 t + ${phi}^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?`,
      correct: `$x_C = ${vn(xC)}\\,\\Omega;\\; Q_C = ${vn(Q)}\\,\\text{VAr}$`,
      distractors: [
        `$u_C = \\sqrt{2}\\cdot ${vn(U)}\\sin(10^3 t - ${Math.abs(phiU)}^\\circ)\\,\\text{V}$`,
        `$U_C = ${vn(U)}\\,\\text{V};\\; \\psi_{uC} = ${phiU}^\\circ$`,
        `$P_C = 0;\\; Q_C = -${vn(Q)}\\,\\text{VAr}$`
      ],
      explanation: `$x_C = \\dfrac{1}{10^3\\cdot ${C_uF}\\cdot 10^{-6}} = ${vn(xC)}\\,\\Omega$; $U_C = ${vn(xC)}\\cdot ${vn(I)} = ${vn(U)}\\,\\text{V}$; $\\psi_{uC} = ${phi}^\\circ - 90^\\circ = ${phiU}^\\circ$. Công suất phản kháng của tụ mang dấu âm: $Q_C = -U_C I_C = -${vn(Q)}\\,\\text{VAr}$. Viết $+${vn(Q)}\\,\\text{VAr}$ là **sai**.`
    };
  },

  "2.15": (q, rng) => {
    const [C_uF, U, phiAbs] = pick([
      [20, 150, 20],
      [25, 120, 35],
      [5, 200, 30],
      [10, 180, 24]
    ], rng);
    const xC = 1000 / C_uF;
    const I = U / xC;
    const phiI = -phiAbs + 90;
    const Q = U * I;
    return {
      ...q,
      isVariant: true,
      stem: `Xét nhánh thuần dung $C = ${C_uF}\\,\\mu\\text{F}$ biết áp trên nhánh $u_C = \\sqrt{2}\\cdot ${U}\\cos(10^3 t - ${phiAbs}^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?`,
      correct: `$P_C = 0;\\; Q_C = ${vn(Q)}\\,\\text{VAr}$`,
      distractors: [
        `$i_C = \\sqrt{2}\\cdot ${vn(I)}\\cos(10^3 t + ${phiI}^\\circ)\\,\\text{A}$`,
        `$x_C = ${vn(xC)}\\,\\Omega;\\; Q_C = -${vn(Q)}\\,\\text{VAr}$`,
        `$I_C = ${vn(I)}\\,\\text{A};\\; \\psi_{iC} = +${phiI}^\\circ$`
      ],
      explanation: `$x_C = ${vn(xC)}\\,\\Omega$; $I_C = ${U}/${vn(xC)} = ${vn(I)}\\,\\text{A}$; $\\psi_{iC} = -${phiAbs}^\\circ + 90^\\circ = +${phiI}^\\circ$; $Q_C = -U_C I_C = -${vn(Q)}\\,\\text{VAr}$. Viết $+${vn(Q)}\\,\\text{VAr}$ là **sai**.`
    };
  },

  "2.19": (q, rng) => {
    const [U, Ur, Uc, UL] = pick([
      [100, 60, 30, 110],
      [100, 80, 40, 100],
      [130, 50, 30, 150],
      [50, 40, 25, 55],
      [150, 90, 40, 160]
    ], rng);
    const correct = `$${UL}\\,\\text{V}$`;
    const diff = UL - Uc;
    const distractors = uniqueDistractors(correct, [
      `$${UL + 20}\\,\\text{V}$`,
      `$${UL - 20}\\,\\text{V}$`,
      `$${U + Uc}\\,\\text{V}$`,
      `$${diff}\\,\\text{V}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định $U_L$ trong sơ đồ mạch điện xoay chiều điều hòa như hình vẽ nếu biết $U = ${U}\\,\\text{V};\\; U_C = ${Uc}\\,\\text{V};\\; U_r = ${Ur}\\,\\text{V}$. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `Mạch nối tiếp C–L–R: $U^2 = U_r^2 + (U_L - U_C)^2 \\Rightarrow ${U}^2 = ${Ur}^2 + (U_L - ${Uc})^2 \\Rightarrow |U_L - ${Uc}| = \\sqrt{${U * U} - ${Ur * Ur}} = ${diff}$. Vì $U_L > 0$ và theo các đáp án: $U_L = ${Uc} + ${diff} = \\mathbf{${UL}\\,\\text{V}}$.`
    };
  },

  "2.20": (q, rng) => {
    const [Ueff, Ieff, phiU, phiI] = pick([
      [100, 10, 80, 50],
      [200, 5, 70, 10],
      [100, 20, 90, 30],
      [200, 10, 75, 15],
      [100, 10, 60, 0]
    ], rng);
    const Um = Math.round(Ueff * 1.414);
    const Im = Number((Ieff * 1.414).toFixed(1));
    const phi = phiU - phiI;
    const P = Math.round(Ueff * Ieff * Math.cos((phi * Math.PI) / 180));
    const S = Ueff * Ieff;
    const Q = Math.round(Ueff * Ieff * Math.sin((phi * Math.PI) / 180));
    const correct = `$${P}\\,\\text{W}$`;
    const distractors = uniqueDistractors(correct, [
      `$${S}\\,\\text{W}$`,
      `$${Q}\\,\\text{W}$`,
      `$${P * 2}\\,\\text{W}$`,
      `$${Math.round(P * 0.6)}\\,\\text{W}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Trong mạch điện xoay chiều biết $u = ${Um}\\sin(314t + ${phiU}^\\circ)\\,\\text{V};\\; i = ${vn(Im)}\\sin(314t + ${phiI}^\\circ)\\,\\text{A}$. Tính công suất tác dụng trong mạch. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `$U = \\dfrac{${Um}}{\\sqrt{2}} \\approx ${Ueff}\\,\\text{V}$, $I = \\dfrac{${vn(Im)}}{\\sqrt{2}} \\approx ${Ieff}\\,\\text{A}$, góc lệch pha $\\varphi = ${phiU}^\\circ - ${phiI}^\\circ = ${phi}^\\circ$.\nCông suất tác dụng: $P = U I \\cos\\varphi = ${Ueff}\\cdot ${Ieff}\\cdot\\cos ${phi}^\\circ \\approx \\mathbf{${P}\\,\\text{W}}$.`
    };
  },

  "2.21": (q, rng) => {
    const [Ueff, Ieff, phiU, phiI] = pick([
      [40, 2, 70, 40],
      [50, 4, 85, 55],
      [100, 2, 65, 35],
      [60, 5, 90, 60]
    ], rng);
    const Um = Number((Ueff * 1.414).toFixed(1));
    const Im = Number((Ieff * 1.414).toFixed(2));
    const phi = phiU - phiI;
    const Q = Math.round(Ueff * Ieff * Math.sin((phi * Math.PI) / 180));
    const S = Ueff * Ieff;
    const P = Math.round(Ueff * Ieff * Math.cos((phi * Math.PI) / 180));
    const correct = `$${Q}\\,\\text{VAr}$`;
    const distractors = uniqueDistractors(correct, [
      `$${S}\\,\\text{VAr}$`,
      `$${P}\\,\\text{VAr}$`,
      `$${Q * 2}\\,\\text{VAr}$`,
      `$${Math.round(Q * 1.5)}\\,\\text{VAr}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Mạch xoay chiều có áp và dòng thay đổi theo quy luật $u = ${vn(Um)}\\sin(618t + ${phiU}^\\circ)\\,\\text{V};\\; i = ${vn(Im)}\\sin(618t + ${phiI}^\\circ)\\,\\text{A}$. Tính công suất phản kháng trong mạch. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `$U = \\dfrac{${vn(Um)}}{\\sqrt{2}} \\approx ${Ueff}\\,\\text{V}$, $I = \\dfrac{${vn(Im)}}{\\sqrt{2}} \\approx ${Ieff}\\,\\text{A}$, $\\varphi = ${phiU}^\\circ - ${phiI}^\\circ = ${phi}^\\circ$.\nCông suất phản kháng: $Q = U I \\sin\\varphi = ${Ueff}\\cdot ${Ieff}\\cdot\\sin ${phi}^\\circ = \\mathbf{${Q}\\,\\text{VAr}}$.`
    };
  },

  "2.22": (q, rng) => {
    const [Z, R, XC, I] = pick([
      [25, 20, 15, 4],
      [50, 30, 40, 5],
      [13, 12, 5, 10],
      [26, 24, 10, 5],
      [100, 80, 60, 2]
    ], rng);
    const U = Z * I;
    const P = I * I * R;
    const correct = `$${XC}\\,\\Omega$`;
    const distractors = uniqueDistractors(correct, [
      `$${R}\\,\\Omega$`,
      `$${Z}\\,\\Omega$`,
      `$${Z - R}\\,\\Omega$`,
      `$${XC + 10}\\,\\Omega$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định điện kháng điện dung $X_C$ trong sơ đồ mạch điện xoay chiều như hình vẽ nếu $U = ${U}\\,\\text{V}$; Oátmét chỉ $${P}\\,\\text{W}$; Ampemet chỉ $${I}\\,\\text{A}$. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `- Tổng trở: $Z = \\dfrac{U}{I} = \\dfrac{${U}}{${I}} = ${Z}\\,\\Omega$.\n- Điện trở: $R = \\dfrac{P}{I^2} = \\dfrac{${P}}{${I}^2} = ${R}\\,\\Omega$.\n- Dung kháng: $X_C = \\sqrt{Z^2 - R^2} = \\sqrt{${Z}^2 - ${R}^2} = \\mathbf{${XC}\\,\\Omega}$.`
    };
  },

  "2.23": (q, rng) => {
    const [I1, I2, I, R1, R2, R] = pick([
      [3, 4, 5, 3, 3, 2],
      [3, 4, 5, 4, 4, 2],
      [2, 3, 4, 5, 5, 3],
      [4, 3, 6, 2, 2, 3],
      [2, 5, 6, 3, 3, 2]
    ], rng);
    const P = I1 * I1 * R1 + I2 * I2 * R2 + I * I * R;
    const correct = `$${P}\\,\\text{W}$`;
    const distractors = uniqueDistractors(correct, [
      `$${P + 25}\\,\\text{W}$`,
      `$${P - 25}\\,\\text{W}$`,
      `$${(I1 + I2 + I) * R1 * 4}\\,\\text{W}$`,
      `$${P * 2}\\,\\text{W}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định công suất tác dụng trong sơ đồ mạch điện xoay chiều như hình vẽ biết $I_1 = ${I1}\\,\\text{A};\\; I_2 = ${I2}\\,\\text{A};\\; I = ${I}\\,\\text{A};\\; R_1 = R_2 = ${R1}\\,\\Omega;\\; R = ${R}\\,\\Omega$. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `Công suất tác dụng chỉ tiêu tán trên các điện trở:\n$$P = I_1^2 R_1 + I_2^2 R_2 + I^2 R = ${I1}^2\\cdot ${R1} + ${I2}^2\\cdot ${R2} + ${I}^2\\cdot ${R} = ${I1 * I1 * R1} + ${I2 * I2 * R2} + ${I * I * R} = \\mathbf{${P}\\,\\text{W}}$$`
    };
  },

  "4.11": (q, rng) => {
    const Ud = pick([220, 400, 440, 360], rng);
    const UA = Ud / 4;
    const UB = (3 * Ud) / 4;
    const Uf = Math.round(Ud / Math.sqrt(3));
    return {
      ...q,
      isVariant: true,
      stem: `Mạch điện ba pha hình vẽ có $U_d = ${Ud}\\,\\text{V}$, tải thắp sáng (coi là thuần trở). Xác định điện áp $U_A$ và $U_B$ khi ngắt mạch khóa K đồng thời đứt dây trung tính. Giả thiết các bóng đèn cùng loại và điện trở không đổi. Đáp án nào **đúng**?`,
      correct: `$U_A = ${UA}\\,\\text{V};\\; U_B = ${UB}\\,\\text{V}$`,
      distractors: [
        `$U_A = U_B = ${Ud / 2}\\,\\text{V}$`,
        `$U_A = ${UB}\\,\\text{V};\\; U_B = ${UA}\\,\\text{V}$`,
        `$U_A = U_B = ${Uf}\\,\\text{V}$`
      ],
      explanation: `Pha A có 3 bóng song song ($R_A = R/3$), pha B có 1 bóng ($R_B = R$). Khi ngắt K và đứt dây trung tính, hai pha nối tiếp dưới $U_{AB} = ${Ud}\\,\\text{V}$:\n$$U_A = ${Ud}\\cdot\\frac{R/3}{R/3 + R} = \\mathbf{${UA}\\,\\text{V}},\\qquad U_B = ${Ud}\\cdot\\frac{R}{R/3 + R} = \\mathbf{${UB}\\,\\text{V}}$$`
    };
  },

  "4.22": (q, rng) => {
    const [Ud, Uf] = pick([
      [380, 220],
      [400, 231],
      [660, 381],
      [200, 115]
    ], rng);
    const correct = `$${Uf}\\,\\text{V}$`;
    const distractors = uniqueDistractors(correct, [
      `$${Ud / 2}\\,\\text{V}$`,
      `$${Ud}\\,\\text{V}$`,
      `$${Math.round(Ud * 1.5)}\\,\\text{V}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định số chỉ của Vônmet trong sơ đồ mạch điện ba pha như hình vẽ nếu $X_L = X_C = R$, nguồn ba pha đối xứng có $U_d = ${Ud}\\,\\text{V}$. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `Vì $X_L = X_C$ nên đoạn $L\\text{–}C$ cộng hưởng ($Z_{LC} = 0$), đầu dưới vôn kế đẳng thế với pha $A$, đầu trên là trung tính sao đối xứng $O$. Vậy vôn kế đo điện áp pha:\n$$U_V = U_f = \\dfrac{U_d}{\\sqrt{3}} = \\dfrac{${Ud}}{\\sqrt{3}} \\approx \\mathbf{${Uf}\\,\\text{V}}$$`
    };
  },

  "4.23": (q, rng) => {
    const Ud = pick([220, 400, 660], rng);
    const Uf = Ud / Math.sqrt(3);
    const UV = Math.round((Uf * (Math.sqrt(3) + 1)) / 2);
    const UfR = Math.round(Uf);
    const correct = `$${UV}\\,\\text{V}$`;
    const distractors = uniqueDistractors(correct, [
      `$${UfR}\\,\\text{V}$`,
      `$${Ud}\\,\\text{V}$`,
      `$${Math.round(Ud / 2)}\\,\\text{V}$`,
      `$${Math.round((Uf * (Math.sqrt(3) - 1)) / 2)}\\,\\text{V}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định số chỉ của Vônmet trong sơ đồ mạch điện ba pha như hình vẽ nếu $X_C = R$, nguồn ba pha đối xứng thứ tự pha thuận có $U_d = ${Ud}\\,\\text{V}$. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `Điện áp pha $U_f = \\dfrac{${Ud}}{\\sqrt{3}} \\approx ${UfR}\\,\\text{V}$. Tương tự bài gốc với thứ tự pha thuận:\n$$U_V = U_f \\dfrac{\\sqrt{3} + 1}{2} \\approx ${UfR} \\times 1{,}366 \\approx \\mathbf{${UV}\\,\\text{V}}$$`
    };
  },

  "4.24": (q, rng) => {
    const I1 = pick([5, 6, 8, 12, 15, 20], rng);
    const Ians = Number((I1 * Math.sqrt(3)).toFixed(1));
    const I2sqrt = Number((I1 * Math.sqrt(2)).toFixed(1));
    const correct = `$${vn(Ians)}\\,\\text{A}$`;
    const distractors = uniqueDistractors(correct, [
      `$${I1}\\,\\text{A}$`,
      `$${2 * I1}\\,\\text{A}$`,
      `$${vn(I2sqrt)}\\,\\text{A}$`
    ]);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định dòng điện dây $I$ trong sơ đồ mạch điện ba pha như hình vẽ nếu biết $I_1 = I_2 = ${I1}\\,\\text{A}$ và nguồn ba pha đối xứng thứ tự pha thuận. Đáp án nào **đúng**?`,
      correct,
      distractors,
      explanation: `Dòng qua nhánh thuần trở pha A là $\\dot{I}_1 = ${I1}\\angle 0^\\circ\\,\\text{A}$. Dòng qua cuộn cảm thuần nối giữa A và B chậm pha $90^\\circ$ so với $\\dot{U}_{AB}$ (mà $\\dot{U}_{AB}$ sớm $30^\\circ$ so với $\\dot{U}_A$) nên $\\dot{I}_2 = ${I1}\\angle -60^\\circ\\,\\text{A}$.\nDo đó: $I = |\\dot{I}_1 + \\dot{I}_2| = ${I1}\\sqrt{3} \\approx \\mathbf{${vn(Ians)}\\,\\text{A}}$.`
    };
  },

  "5.8": (q, rng) => {
    const [S, Pn, P0, beta] = pick([
      [400, 5000, 1200, 0.8],
      [630, 6000, 1500, 0.7],
      [250, 3200, 800, 0.75],
      [1000, 10000, 2000, 0.6]
    ], rng);
    const dPCu = Math.round(beta * beta * Pn);
    const dPFeWrong = Math.round(beta * beta * P0);
    return {
      ...q,
      isVariant: true,
      stem: `Một máy biến áp ba pha có $S_{\\text{đm}} = ${S}\\,\\text{kVA}$; công suất đo được trong thí nghiệm ngắn mạch và không tải tương ứng là $P_n = ${Pn}\\,\\text{W}$ và $P_0 = ${P0}\\,\\text{W}$. Tìm tổn hao sắt từ $\\Delta P_{Fe}$ và tổn hao đồng $\\Delta P_{Cu}$ khi máy biến áp làm việc với hệ số tải $\\beta = ${vn(beta)}$. Đáp án nào **đúng**?`,
      correct: `$\\Delta P_{Fe} = ${P0}\\,\\text{W};\\; \\Delta P_{Cu} = ${dPCu}\\,\\text{W}$`,
      distractors: [
        `$\\Delta P_{Fe} = ${P0}\\,\\text{W};\\; \\Delta P_{Cu} = ${Pn}\\,\\text{W}$`,
        `$\\Delta P_{Fe} = ${dPFeWrong}\\,\\text{W};\\; \\Delta P_{Cu} = ${dPCu}\\,\\text{W}$`,
        `$\\Delta P_{Fe} = ${P0}\\,\\text{W};\\; \\Delta P_{Cu} = ${Math.round(beta * Pn)}\\,\\text{W}$`
      ],
      explanation: `- Tổn hao sắt từ không phụ thuộc hệ số tải: $\\Delta P_{Fe} = P_0 = ${P0}\\,\\text{W}$.\n- Tổn hao đồng: $\\Delta P_{Cu} = \\beta^2 P_n = (${vn(beta)})^2 \\times ${Pn} = \\mathbf{${dPCu}\\,\\text{W}}$.`
    };
  },

  "5.12": (q, rng) => {
    const [P0, I0, U1, U2] = pick([
      [180, 1.5, 600, 40],
      [240, 2.0, 500, 50],
      [160, 1.0, 400, 25],
      [320, 2.0, 800, 40]
    ], rng);
    const R0 = Math.round(P0 / (I0 * I0));
    const z0 = Math.round(U1 / I0);
    const X0 = Math.round(Math.sqrt(z0 * z0 - R0 * R0));
    const k = Number((U1 / U2).toFixed(1));
    return {
      ...q,
      isVariant: true,
      stem: `Theo số liệu thí nghiệm không tải máy biến áp một pha có $P_0 = ${P0}\\,\\text{W}$; $I_0 = ${vn(I0)}\\,\\text{A}$; $U_{1\\text{đm}} = ${U1}\\,\\text{V}$; $U_{2\\text{đm}} = ${U2}\\,\\text{V}$. Hãy xác định tổn hao sắt từ, các tham số $R_0, X_0$ và hệ số biến áp $k$. Đáp án nào **sai**?`,
      correct: `$X_0 = ${z0}\\,\\Omega$`,
      distractors: [
        `$\\Delta P_{Fe} = ${P0}\\,\\text{W}$`,
        `$R_0 = ${R0}\\,\\Omega$`,
        `$k = ${vn(k)}$`
      ],
      explanation: `- $\\Delta P_{Fe} = P_0 = ${P0}\\,\\text{W}$; $R_0 = \\dfrac{${P0}}{${vn(I0)}^2} = ${R0}\\,\\Omega$; $k = \\dfrac{${U1}}{${U2}} = ${vn(k)}$.\n- $z_0 = \\dfrac{${U1}}{${vn(I0)}} = ${z0}\\,\\Omega \\Rightarrow X_0 = \\sqrt{${z0}^2 - ${R0}^2} \\approx ${X0}\\,\\Omega \\ne ${z0}\\,\\Omega$ (**sai**).`
    };
  },

  "5.13": (q, rng) => {
    const [Pn, I1, Un] = pick([
      [600, 50, 25],
      [1200, 100, 30],
      [450, 50, 15],
      [1000, 100, 25]
    ], rng);
    const Rn = Number((Pn / (I1 * I1)).toFixed(3));
    const zn = Number((Un / I1).toFixed(3));
    const Xn = Number(Math.sqrt(zn * zn - Rn * Rn).toFixed(3));
    return {
      ...q,
      isVariant: true,
      stem: `Theo số liệu thí nghiệm ngắn mạch máy biến áp một pha có $P_n = ${Pn}\\,\\text{W}$; $I_{1\\text{đm}} = ${I1}\\,\\text{A}$; $U_n = ${Un}\\,\\text{V}$. Hãy xác định các tham số $R_n$ và $X_n$ của máy biến áp. Đáp án nào **đúng**?`,
      correct: `$R_n = ${vn(Rn)}\\,\\Omega;\\; X_n = ${vn(Xn)}\\,\\Omega$`,
      distractors: [
        `$R_n = ${vn(Rn)}\\,\\Omega;\\; X_n = ${vn(zn)}\\,\\Omega$`,
        `$R_n = ${vn(Rn * 10)}\\,\\Omega;\\; X_n = ${vn(Xn)}\\,\\Omega$`,
        `$R_n = ${vn(Rn)}\\,\\Omega;\\; X_n = ${vn(Number((zn + 0.05).toFixed(2)))}\\,\\Omega$`
      ],
      explanation: `- $R_n = \\dfrac{P_n}{I_{1\\text{đm}}^2} = \\dfrac{${Pn}}{${I1}^2} = ${vn(Rn)}\\,\\Omega$.\n- $z_n = \\dfrac{U_n}{I_{1\\text{đm}}} = \\dfrac{${Un}}{${I1}} = ${vn(zn)}\\,\\Omega$.\n- $X_n = \\sqrt{z_n^2 - R_n^2} = \\sqrt{${vn(zn)}^2 - ${vn(Rn)}^2} \\approx \\mathbf{${vn(Xn)}\\,\\Omega}$.`
    };
  },

  "5.16": (q, rng) => {
    const [U1, w1, w2] = pick([
      [10000, 5000, 200],
      [6000, 2400, 200],
      [3000, 1500, 200],
      [12000, 6000, 200]
    ], rng);
    const Ubase = (U1 * w2) / w1;
    return {
      ...q,
      isVariant: true,
      stem: `Trên các hình sau mô tả sơ đồ nối dây quấn sơ cấp và thứ cấp của máy biến áp ba pha. Xác định điện áp thứ cấp $U_2$ nếu $U_1 = ${U1}\\,\\text{V}$, $w_1 = ${w1}$ vòng, $w_2 = ${w2}$ vòng. Đáp án nào **sai**?`,
      correct: `Hình 4: $U_2 = ${Ubase}/\\sqrt{3}\\,\\text{V}$`,
      distractors: [
        `Hình 1: $U_2 = ${Ubase}\\,\\text{V}$`,
        `Hình 2: $U_2 = ${Ubase}\\sqrt{3}\\,\\text{V}$`,
        `Hình 3: $U_2 = ${Ubase}/\\sqrt{3}\\,\\text{V}$`
      ],
      explanation: `Tỷ số vòng dây $w_1/w_2 = ${w1}/${w2} = ${w1 / w2}$. Hình 1 ($Y/Y$) cho $U_2 = ${Ubase}\\,\\text{V}$; Hình 2 ($\\Delta/Y$) cho $${Ubase}\\sqrt{3}\\,\\text{V}$; Hình 3 ($Y/\\Delta$) cho $${Ubase}/\\sqrt{3}\\,\\text{V}$; Hình 4 ($\\Delta/\\Delta$) phải cho $U_2 = ${Ubase}\\,\\text{V}$ (ghi $${Ubase}/\\sqrt{3}\\,\\text{V}$ là **sai**).`
    };
  },

  "6.5": (q, rng) => {
    const [p, f, s] = pick([
      [2, 50, 0.04],
      [3, 50, 0.05],
      [5, 50, 0.04],
      [4, 60, 0.05]
    ], rng);
    const n1 = (60 * f) / p;
    const n = Math.round((1 - s) * n1);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = ${p}$, tần số nguồn $f = ${f}\\,\\text{Hz}$, hệ số trượt của động cơ $s = ${vn(s)}$. Đáp án nào **đúng**?`,
      correct: `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n}\\,\\text{vg/ph}$`,
      distractors: [
        `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n + 15}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 + 200}\\,\\text{vg/ph};\\quad n = ${n + 200}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 / 2}\\,\\text{vg/ph};\\quad n = ${Math.round(n / 2)}\\,\\text{vg/ph}$`
      ],
      explanation: `- $n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times ${f}}{${p}} = ${n1}\\,\\text{vg/ph}$.\n- $n = (1 - s)n_1 = (1 - ${vn(s)}) \\times ${n1} = \\mathbf{${n}\\,\\text{vg/ph}}$.`
    };
  },

  "6.6": (q, rng) => {
    const [p, f, s] = pick([
      [1, 400, 0.05],
      [2, 400, 0.04],
      [1, 300, 0.05],
      [2, 500, 0.04]
    ], rng);
    const n1 = (60 * f) / p;
    const n = Math.round((1 - s) * n1);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = ${p}$, tần số nguồn $f = ${f}\\,\\text{Hz}$, hệ số trượt của động cơ $s = ${vn(s)}$. Đáp án nào **đúng**?`,
      correct: `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n}\\,\\text{vg/ph}$`,
      distractors: [
        `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n + Math.round(n1 * 0.02)}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 / 10}\\,\\text{vg/ph};\\quad n = ${Math.round(n / 10)}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n - Math.round(n1 * 0.02)}\\,\\text{vg/ph}$`
      ],
      explanation: `- $n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times ${f}}{${p}} = ${n1}\\,\\text{vg/ph}$.\n- $n = (1 - s)n_1 = (1 - ${vn(s)}) \\times ${n1} = \\mathbf{${n}\\,\\text{vg/ph}}$.`
    };
  },

  "6.7": (q, rng) => {
    const [p, f, s] = pick([
      [3, 1000, 0.03],
      [4, 1000, 0.04],
      [2, 800, 0.05],
      [3, 600, 0.02]
    ], rng);
    const n1 = (60 * f) / p;
    const n = Math.round((1 - s) * n1);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = ${p}$, tần số nguồn $f = ${f}\\,\\text{Hz}$, hệ số trượt của động cơ $s = ${vn(s)}$. Đáp án nào **đúng**?`,
      correct: `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n}\\,\\text{vg/ph}$`,
      distractors: [
        `$n_1 = ${n1 / 10}\\,\\text{vg/ph};\\quad n = ${n}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${Math.round(n1 * (1 - s - 0.02))}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 / 10}\\,\\text{vg/ph};\\quad n = ${Math.round(n / 10)}\\,\\text{vg/ph}$`
      ],
      explanation: `- $n_1 = \\dfrac{60 \\times ${f}}{${p}} = ${n1}\\,\\text{vg/ph}$.\n- $n = (1 - ${vn(s)}) \\times ${n1} = \\mathbf{${n}\\,\\text{vg/ph}}$.`
    };
  },

  "6.8": (q, rng) => {
    const [p, f, s] = pick([
      [10, 50, 0.05],
      [6, 50, 0.04],
      [15, 50, 0.05],
      [8, 60, 0.04]
    ], rng);
    const n1 = (60 * f) / p;
    const n = Math.round((1 - s) * n1);
    return {
      ...q,
      isVariant: true,
      stem: `Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = ${p}$, tần số nguồn $f = ${f}\\,\\text{Hz}$, hệ số trượt của động cơ $s = ${vn(s)}$. Đáp án nào **đúng**?`,
      correct: `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n}\\,\\text{vg/ph}$`,
      distractors: [
        `$n_1 = ${n1 + 50}\\,\\text{vg/ph};\\quad n = ${n + 50}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1}\\,\\text{vg/ph};\\quad n = ${n - 10}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 + 50}\\,\\text{vg/ph};\\quad n = ${n + 35}\\,\\text{vg/ph}$`
      ],
      explanation: `- $n_1 = \\dfrac{60 \\times ${f}}{${p}} = ${n1}\\,\\text{vg/ph}$.\n- $n = (1 - ${vn(s)}) \\times ${n1} = \\mathbf{${n}\\,\\text{vg/ph}}$.`
    };
  },

  "6.18": (q, rng) => {
    const [PkW, cosPhi, eta] = pick([
      [15, 0.86, 0.88],
      [22, 0.88, 0.90],
      [30, 0.87, 0.89],
      [11, 0.85, 0.86]
    ], rng);
    const Idm = Number(((PkW * 1000) / (Math.sqrt(3) * 380 * cosPhi * eta)).toFixed(1));
    const Iwrong1 = Number(((PkW * 1000) / (Math.sqrt(3) * 380 * cosPhi)).toFixed(1));
    const Iwrong2 = Number(((PkW * 1000) / (380 * cosPhi * eta)).toFixed(1));
    const Iwrong3 = Number((Idm * 0.72).toFixed(1));
    return {
      ...q,
      isVariant: true,
      stem: `Xác định dòng điện định mức của động cơ không đồng bộ ba pha có số liệu: $P_{\\text{đm}} = ${PkW}\\,\\text{kW}$; ký hiệu dây quấn nối $Y/\\Delta - 380/220\\,\\text{V}$; $\\cos\\varphi_{\\text{đm}} = ${vn(cosPhi)}$; $\\eta_{\\text{đm}} = ${vn(eta)}$; động cơ làm việc với lưới có $U_d = 380\\,\\text{V}$. Đáp án nào **đúng**?`,
      correct: `$I_{\\text{đm}} = ${vn(Idm)}\\,\\text{A}$`,
      distractors: uniqueDistractors(`$I_{\\text{đm}} = ${vn(Idm)}\\,\\text{A}$`, [
        `$I_{\\text{đm}} = ${vn(Iwrong1)}\\,\\text{A}$`,
        `$I_{\\text{đm}} = ${vn(Iwrong2)}\\,\\text{A}$`,
        `$I_{\\text{đm}} = ${vn(Iwrong3)}\\,\\text{A}$`
      ]),
      explanation: `$$I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,\\cos\\varphi_{\\text{đm}}\\,\\eta_{\\text{đm}}} = \\dfrac{${PkW * 1000}}{\\sqrt{3} \\times 380 \\times ${vn(cosPhi)} \\times ${vn(eta)}} \\approx \\mathbf{${vn(Idm)}\\,\\text{A}}$$`
    };
  },

  "6.19": (q, rng) => {
    const [PkW, I380, eta] = pick([
      [30, 58, 0.90],
      [45, 86, 0.91],
      [55, 104, 0.91],
      [22, 44, 0.89]
    ], rng);
    const I220 = Math.round(I380 * Math.sqrt(3));
    const cosPhi = Number(((PkW * 1000) / (Math.sqrt(3) * 380 * I380 * eta)).toFixed(2));
    return {
      ...q,
      isVariant: true,
      stem: `Xác định hệ số công suất định mức $\\cos\\varphi_{\\text{đm}}$ của động cơ không đồng bộ ba pha có số liệu: $P_{\\text{đm}} = ${PkW}\\,\\text{kW}$; $U_{\\text{đm}} = 380/220\\,\\text{V}$; $I_{\\text{đm}} = ${I380}/${I220}\\,\\text{A}$; $\\eta_{\\text{đm}} = ${vn(eta)}$. Đáp án nào **đúng**?`,
      correct: `$\\cos\\varphi_{\\text{đm}} = ${vn(cosPhi)}$`,
      distractors: uniqueDistractors(`$\\cos\\varphi_{\\text{đm}} = ${vn(cosPhi)}$`, [
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.14).toFixed(2)))}$`,
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.08).toFixed(2)))}$`,
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.22).toFixed(2)))}$`
      ]),
      explanation: `Chọn cặp $(U_d, I_d) = (380\\,\\text{V}, ${I380}\\,\\text{A})$:\n$$\\cos\\varphi_{\\text{đm}} = \\dfrac{${PkW * 1000}}{\\sqrt{3} \\times 380 \\times ${I380} \\times ${vn(eta)}} \\approx \\mathbf{${vn(cosPhi)}}$$`
    };
  },

  "6.20": (q, rng) => {
    const [ratio, mcRatio, kGood, kBad] = pick([
      [1.6, 0.9, 1.3, 1.5],
      [1.8, 1.0, 1.3, 1.5],
      [1.4, 0.8, 1.25, 1.45]
    ], rng);
    const mGood = Number((ratio / (kGood * kGood)).toFixed(2));
    const mReact = Number((0.49 * ratio).toFixed(2));
    const mBad = Number((ratio / (kBad * kBad)).toFixed(2));
    return {
      ...q,
      isVariant: true,
      stem: `Một động cơ không đồng bộ roto lồng sóc có $M_{\\text{đm}} = 50\\,\\text{Nm}$, ký hiệu $Y/\\Delta - 380/220\\,\\text{V}$; $M_m/M_{\\text{đm}} = ${vn(ratio)}$. Mô men cản ban đầu trên trục là $M_c = ${vn(mcRatio)} M_{\\text{đm}}$. Lưới điện có $U_d = 380\\,\\text{V}$. Trong các phương án mở máy sau, phương án nào **có thể mở máy được**?`,
      correct: `Dùng biến áp tự ngẫu với $k_{BA} = ${vn(kGood)}$.`,
      distractors: [
        "Dùng cuộn kháng giảm $30\\%$ điện áp.",
        "Dùng đổi nối tam giác sang sao.",
        `Dùng biến áp tự ngẫu với $k_{BA} = ${vn(kBad)}$.`
      ],
      explanation: `Điều kiện mở máy được là $M_{mm}' > M_c = ${vn(mcRatio)} M_{\\text{đm}}$:\n- Cuộn kháng giảm $30\\%$ áp: $M_{mm}' = 0{,}7^2 \\times ${vn(ratio)} = ${vn(mReact)} M_{\\text{đm}} < ${vn(mcRatio)} M_{\\text{đm}}$.\n- BATN $k_{BA} = ${vn(kBad)}$: $M_{mm}' = ${vn(ratio)}/${vn(kBad)}^2 = ${vn(mBad)} M_{\\text{đm}} < ${vn(mcRatio)} M_{\\text{đm}}$.\n- Đổi nối $\\Delta - Y$ không áp dụng được với lưới $380\\,\\text{V}$ (bình thường đã đấu $Y$).\n- **BATN $k_{BA} = ${vn(kGood)}$**: $M_{mm}' = ${vn(ratio)}/${vn(kGood)}^2 \\approx ${vn(mGood)} M_{\\text{đm}} > ${vn(mcRatio)} M_{\\text{đm}}$ (**mở máy được**).`
    };
  },

  "6.23": (q, rng) => {
    const [PkW, I380, eta] = pick([
      [75, 140, 0.92],
      [18.5, 37, 0.89],
      [11, 23, 0.87]
    ], rng);
    const I220 = Math.round(I380 * Math.sqrt(3));
    const cosPhi = Number(((PkW * 1000) / (Math.sqrt(3) * 380 * I380 * eta)).toFixed(2));
    return {
      ...q,
      isVariant: true,
      stem: `Xác định hệ số công suất $\\cos\\varphi_{\\text{đm}}$ của động cơ không đồng bộ ba pha có số liệu định mức: $P_{\\text{đm}} = ${vn(PkW)}\\,\\text{kW}$; $U_{\\text{đm}} = 380/220\\,\\text{V}$; $I_{\\text{đm}} = ${I380}/${I220}\\,\\text{A}$; $\\eta_{\\text{đm}} = ${vn(eta)}$. Đáp án nào **đúng**?`,
      correct: `$\\cos\\varphi_{\\text{đm}} = ${vn(cosPhi)}$`,
      distractors: uniqueDistractors(`$\\cos\\varphi_{\\text{đm}} = ${vn(cosPhi)}$`, [
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.12).toFixed(2)))}$`,
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.25).toFixed(2)))}$`,
        `$\\cos\\varphi_{\\text{đm}} = ${vn(Number((cosPhi - 0.07).toFixed(2)))}$`
      ]),
      explanation: `$$\\cos\\varphi_{\\text{đm}} = \\dfrac{${PkW * 1000}}{\\sqrt{3} \\times 380 \\times ${I380} \\times ${vn(eta)}} \\approx \\mathbf{${vn(cosPhi)}}$$`
    };
  },

  "7.8": (q, rng) => {
    const [p, f] = pick([
      [15, 50],
      [25, 50],
      [30, 50],
      [12, 60]
    ], rng);
    const n1 = (60 * f) / p;
    return {
      ...q,
      isVariant: true,
      stem: `Một máy phát điện đồng bộ cực lồi trong nhà máy thủy điện phát ra dòng điện xoay chiều có tần số $f = ${f}\\,\\text{Hz}$, số đôi cực từ $p = ${p}$. Xác định tốc độ quay đồng bộ $n_1$ của roto máy phát. Đáp án nào **đúng**?`,
      correct: `$n_1 = ${n1}\\,\\text{vg/ph}$`,
      distractors: uniqueDistractors(`$n_1 = ${n1}\\,\\text{vg/ph}$`, [
        `$n_1 = ${n1 * 2}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 / 2}\\,\\text{vg/ph}$`,
        `$n_1 = ${n1 * 5}\\,\\text{vg/ph}$`
      ]),
      explanation: `Tốc độ đồng bộ của roto máy phát điện đồng bộ:\n$$n = n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times ${f}}{${p}} = \\mathbf{${n1}\\,\\text{vg/ph}}$$`
    };
  }
};

export const VARIANT_IDS = new Set(Object.keys(GENERATORS));

export function applyNumericVariant(question, rng) {
  const fn = GENERATORS[question.id];
  if (!fn) return { ...question, isVariant: false };
  return fn(question, rng);
}
