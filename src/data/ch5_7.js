// Chương 5 (20 câu: 5.1–5.20) và Chương 7 (8 câu: 7.1–7.7 + 7.8 bổ sung)
export const CH5_7_QUESTIONS = [
  // ==================== CHƯƠNG 5: MÁY BIẾN ÁP ====================
  {
    id: "5.1",
    chapter: 5,
    stem: "Loại máy điện nào sau đây thuộc máy điện tĩnh? Đáp án nào **đúng**?",
    correct: "Máy biến áp.",
    distractors: [
      "Động cơ không đồng bộ.",
      "Máy điện một chiều.",
      "Động cơ điện một chiều.",
      "Máy phát điện đồng bộ."
    ],
    explanation: "**Máy biến áp** là thiết bị điện từ tĩnh (không có bộ phận chuyển động quay), làm việc theo nguyên lý cảm ứng điện từ để biến đổi điện áp xoay chiều nhưng giữ nguyên tần số. Các máy điện còn lại đều là máy điện quay."
  },
  {
    id: "5.2",
    chapter: 5,
    stem: "Tại sao trong các hệ thống truyền tải điện năng đi xa thường dùng các đường dây cao áp? Đáp án nào **sai**?",
    correct: "Để giảm chi phí đầu tư xây dựng đường dây truyền tải.",
    distractors: [
      "Để giảm tổn hao điện áp trên đường dây truyền tải.",
      "Để giảm tổn hao công suất trên đường dây truyền tải.",
      "Để giảm tổn hao điện áp và tổn hao công suất trên đường dây truyền tải."
    ],
    explanation: "Khi tăng điện áp truyền tải $U$ (với cùng công suất $P$), dòng điện $I = \\dfrac{P}{\\sqrt{3}U\\cos\\varphi}$ giảm nên tổn hao công suất $\\Delta P = 3I^2 R_d$ và sụt áp $\\Delta U$ giảm mạnh. Tuy nhiên đường dây cao áp đòi hỏi cột cao, cách điện tốt và trạm biến áp đắt tiền nên **không** làm giảm chi phí đầu tư xây dựng."
  },
  {
    id: "5.3",
    chapter: 5,
    stem: "Tại sao để chế tạo lõi thép máy biến áp người ta thường dùng lá thép kỹ thuật điện? Đáp án nào **sai**?",
    correct: "Để thuận lợi khi lắp đặt dây quấn.",
    distractors: [
      "Để tăng hỗ cảm giữa các cuộn dây.",
      "Để giảm điện kháng tản giữa các dây quấn.",
      "Để giảm dòng điện không tải của máy biến áp."
    ],
    explanation: "Lõi thép kỹ thuật điện có độ từ thẩm lớn giúp dẫn từ tốt, tăng hỗ cảm, giảm từ thông tản (điện kháng tản) và giảm dòng không tải $I_0$, đồng thời ghép từ các lá mỏng cách điện để giảm tổn hao dòng xoáy. Lõi thép **không** nhằm mục đích \"thuận lợi khi lắp đặt dây quấn\"."
  },
  {
    id: "5.4",
    chapter: 5,
    stem: "Nói về cấu tạo của máy biến áp, phát biểu nào dưới đây là **sai**?",
    correct: "Trụ và gông không tạo thành mạch từ khép kín.",
    distractors: [
      "Máy biến áp có hai bộ phận chính là lõi thép và dây quấn.",
      "Lõi thép máy biến áp gồm trụ là nơi để đặt dây quấn và gông là phần khép kín mạch từ giữa các trụ.",
      "Để giảm dòng điện xoáy trong lõi thép, người ta dùng thép lá kỹ thuật điện dày $0,35\\,\\text{mm}$ đến $0,5\\,\\text{mm}$, mặt ngoài có sơn cách điện ghép lại với nhau.",
      "Dây quấn máy biến áp thường làm bằng đồng hoặc nhôm, có tiết diện tròn hoặc chữ nhật, bên ngoài dây dẫn có bọc cách điện."
    ],
    explanation: "Trong lõi thép máy biến áp, **trụ** (để đặt dây quấn) và **gông** (nối các trụ) luôn ghép lại tạo thành một **mạch từ khép kín** để dẫn từ thông chính. Vì vậy nói trụ và gông không tạo thành mạch từ khép kín là **sai**."
  },
  {
    id: "5.5",
    chapter: 5,
    stem: "Nói về các đại lượng định mức của máy biến áp, phát biểu nào dưới đây là **sai**?",
    correct: "Điện áp thứ cấp định mức là điện áp giữa các cực của dây quấn thứ cấp khi máy biến áp mang tải định mức.",
    distractors: [
      "Điện áp sơ cấp định mức là điện áp đã quy định cho dây quấn sơ cấp.",
      "Điện áp thứ cấp định mức là điện áp giữa các cực của dây quấn thứ cấp khi hở mạch và điện áp đặt vào dây quấn sơ cấp là định mức.",
      "Dòng điện định mức là dòng điện đã quy định cho mỗi dây quấn máy biến áp, ứng với công suất và điện áp định mức.",
      "Công suất định mức là công suất biểu kiến thứ cấp ở chế độ làm việc định mức."
    ],
    explanation: "Theo định nghĩa chuẩn, điện áp thứ cấp định mức $U_{2\\text{đm}}$ là điện áp ở đầu cực thứ cấp khi **hở mạch (không tải)** với điện áp sơ cấp bằng $U_{1\\text{đm}}$ — **không phải** khi mang tải định mức."
  },
  {
    id: "5.6",
    chapter: 5,
    stem: "Dòng không tải $I_0$, tổn hao trong lõi thép $\\Delta P_{Fe}\\,(\\Delta P_{st})$ sẽ thay đổi thế nào nếu ta thay đổi độ dày lá thép từ $0,5\\,\\text{mm}$ xuống $0,35\\,\\text{mm}$? Biết tiết diện lõi thép, dây quấn và điện áp đặt vào không đổi. Đáp án nào **đúng**?",
    correct: "$\\Delta P_{Fe}$ giảm xuống.",
    distractors: [
      "$I_0$ không đổi.",
      "$I_0$ tăng lên.",
      "$\\Delta P_{Fe}$ tăng lên."
    ],
    explanation: "Tổn hao do dòng điện xoáy (Foucault) trong lõi thép tỷ lệ thuận với bình phương độ dày lá thép ($\\Delta P_x \\propto d^2$). Khi giảm độ dày lá thép từ $0,5\\,\\text{mm}$ xuống $0,35\\,\\text{mm}$, tổn hao dòng xoáy giảm nên **tổn hao sắt từ $\\Delta P_{Fe}$ giảm xuống** (kéo theo thành phần tác dụng của $I_0$ cũng giảm)."
  },
  {
    id: "5.7",
    chapter: 5,
    stem: "Các máy biến áp được phép làm việc song song với nhau khi (chọn đáp án **đúng**):",
    correct: "Cần cả ba điều kiện: cùng tổ đấu dây, cùng hệ số biến áp (điện áp định mức) và cùng điện áp ngắn mạch $u_n\\%$.",
    distractors: [
      "Chỉ cần có tổ đấu dây giống nhau.",
      "Chỉ cần có hệ số biến áp bằng nhau.",
      "Chỉ cần có điện áp ngắn mạch bằng nhau."
    ],
    explanation: "Để các máy biến áp làm việc song song an toàn và phân bố tải hợp lý theo công suất định mức, phải thỏa mãn đồng thời **cả 3 điều kiện**:\n1. Cùng tổ đấu dây.\n2. Cùng điện áp sơ cấp và thứ cấp định mức (cùng hệ số biến áp $k$).\n3. Cùng điện áp ngắn mạch phần trăm $u_n\\%$."
  },
  {
    id: "5.8",
    chapter: 5,
    stem: "Một máy biến áp ba pha có $S_{\\text{đm}} = 500\\,\\text{kVA}$; công suất đo được trong thí nghiệm ngắn mạch và không tải tương ứng là $P_n = 4000\\,\\text{W}$ và $P_0 = 1000\\,\\text{W}$. Tìm tổn hao sắt từ $\\Delta P_{Fe}\\,(\\Delta P_{st})$ và tổn hao đồng $\\Delta P_{Cu}\\,(\\Delta P_đ)$ khi máy biến áp làm việc với hệ số tải $\\beta = 0,85$. Đáp án nào **đúng**?",
    correct: "$\\Delta P_{Fe} = 1000\\,\\text{W};\\; \\Delta P_{Cu} = 2890\\,\\text{W}$",
    distractors: [
      "$\\Delta P_{Fe} = 1000\\,\\text{W};\\; \\Delta P_{Cu} = 4000\\,\\text{W}$",
      "$\\Delta P_{Fe} = 722\\,\\text{W};\\; \\Delta P_{Cu} = 2890\\,\\text{W}$",
      "$\\Delta P_{Fe} = 1000\\,\\text{W};\\; \\Delta P_{Cu} = 3000\\,\\text{W}$"
    ],
    explanation: "- Tổn hao sắt từ không phụ thuộc vào hệ số tải $\\beta$:\n$$\\Delta P_{Fe} = P_0 = 1000\\,\\text{W}$$\n- Tổn hao đồng tỷ lệ với bình phương hệ số tải $\\beta$:\n$$\\Delta P_{Cu} = \\beta^2 P_n = (0,85)^2 \\times 4000 = 0,7225 \\times 4000 = 2890\\,\\text{W}$$"
  },
  {
    id: "5.9",
    chapter: 5,
    stem: "Hình a) là sơ đồ thay thế tương đương của máy biến áp một pha và hình b) là sơ đồ thay thế đơn giản khi bỏ qua nhánh từ hóa. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_5_9.jpg",
    correct: "$r_1 + r_2' = r_n$ là điện kháng ngắn mạch của máy biến áp.",
    distractors: [
      "$r_1$ và $x_1$ là điện trở và điện kháng dây quấn sơ cấp.",
      "$r_2'$ và $x_2'$ là điện trở và điện kháng dây quấn thứ cấp quy đổi về sơ cấp.",
      "$r_{th}$ và $x_{th}$ là điện trở và điện kháng từ hóa của máy biến áp.",
      "$x_1 + x_2' = x_n$ là điện kháng ngắn mạch của máy biến áp."
    ],
    explanation: "$r_1 + r_2' = r_n$ là **điện trở ngắn mạch** của máy biến áp (không phải điện kháng ngắn mạch; điện kháng ngắn mạch là $x_n = x_1 + x_2'$)."
  },
  {
    id: "5.10",
    chapter: 5,
    stem: "Hình a) là sơ đồ thí nghiệm không tải máy biến áp một pha và hình b) là sơ đồ thay thế tương đương của máy biến áp trong thí nghiệm không tải. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_5_10.jpg",
    correct: "$r_0$ và $x_0$ là điện trở và điện kháng không tải của máy biến áp: $r_0 = r_2' + r_{th};\\; x_0 = x_2' + x_{th}$.",
    distractors: [
      "$r_0$ và $x_0$ là điện trở và điện kháng không tải của máy biến áp: $r_0 = r_1 + r_{th};\\; x_0 = x_1 + x_{th}$.",
      "Khi thí nghiệm không tải, điện áp đặt vào cuộn sơ cấp là $U_{1\\text{đm}}$.",
      "Ampemet trong sơ đồ thí nghiệm đo dòng không tải máy biến áp $I_0$.",
      "Oátmét đo tổn hao không tải của máy biến áp $P_0$."
    ],
    explanation: "Khi thí nghiệm không tải, mạch thứ cấp hở ($I_2' = 0$) nên dòng $I_0$ chỉ chạy qua nhánh sơ cấp $(r_1, x_1)$ nối tiếp nhánh từ hóa $(r_{th}, x_{th})$. Do đó:\n$$r_0 = r_1 + r_{th},\\qquad x_0 = x_1 + x_{th}$$\nViết theo $r_2', x_2'$ là **sai**."
  },
  {
    id: "5.11",
    chapter: 5,
    stem: "Hình a) là sơ đồ thí nghiệm ngắn mạch máy biến áp một pha và hình b) là sơ đồ thay thế tương đương của máy biến áp trong thí nghiệm ngắn mạch. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_5_11.jpg",
    correct: "Khi thí nghiệm ngắn mạch, điện áp đặt vào cuộn sơ cấp là $U_{1\\text{đm}}$.",
    distractors: [
      "Khi thí nghiệm ngắn mạch, điện áp đặt vào cuộn sơ cấp là $U_n$ sao cho dòng trong các cuộn dây là dòng định mức.",
      "Ampemet trong sơ đồ thí nghiệm đo dòng sơ cấp định mức của máy biến áp $I_{1\\text{đm}}$.",
      "Oátmét đo tổn hao ngắn mạch của máy biến áp $P_n$.",
      "Trong thí nghiệm ngắn mạch, cuộn thứ cấp được nối ngắn mạch."
    ],
    explanation: "Trong thí nghiệm ngắn mạch, cuộn thứ cấp bị nối tắt nên chỉ đặt một điện áp rất nhỏ $U_n$ (khoảng $5\\%\\text{–}10\\%\\,U_{1\\text{đm}}$) để dòng sơ cấp đạt đúng $I_{1\\text{đm}}$. Nếu đặt $U_{1\\text{đm}}$ sẽ xảy ra ngắn mạch lớn làm cháy máy biến áp."
  },
  {
    id: "5.12",
    chapter: 5,
    stem: "Theo số liệu thí nghiệm không tải máy biến áp một pha có $P_0 = 200\\,\\text{W}$; $I_0 = 1,2\\,\\text{A}$; $U_{1\\text{đm}} = 400\\,\\text{V}$; $U_{2\\text{đm}} = 36\\,\\text{V}$. Hãy xác định tổn hao sắt từ, các tham số $R_0, X_0$ và hệ số biến áp $k$. Đáp án nào **sai**?",
    correct: "$X_0 = 333\\,\\Omega$",
    distractors: [
      "$\\Delta P_{Fe} = 200\\,\\text{W}$",
      "$R_0 = 139\\,\\Omega$",
      "$k = 11,1$"
    ],
    explanation: "Tính lần lượt từng tham số:\n- $\\Delta P_{Fe} = P_0 = 200\\,\\text{W}$ (đúng)\n- $R_0 = \\dfrac{P_0}{I_0^2} = \\dfrac{200}{1,2^2} = 138,89 \\approx 139\\,\\Omega$ (đúng)\n- $z_0 = \\dfrac{U_{1\\text{đm}}}{I_0} = \\dfrac{400}{1,2} = 333,33\\,\\Omega$\n- $X_0 = \\sqrt{z_0^2 - R_0^2} = \\sqrt{333,33^2 - 138,89^2} \\approx 303\\,\\Omega \\ne 333\\,\\Omega$ (**sai**, $333\\,\\Omega$ là $z_0$)\n- $k = \\dfrac{U_{1\\text{đm}}}{U_{2\\text{đm}}} = \\dfrac{400}{36} \\approx 11,1$ (đúng)."
  },
  {
    id: "5.13",
    chapter: 5,
    stem: "Theo số liệu thí nghiệm ngắn mạch máy biến áp một pha có $P_n = 800\\,\\text{W}$; $I_{1\\text{đm}} = 100\\,\\text{A}$; $U_n = 20\\,\\text{V}$. Hãy xác định các tham số $R_n$ và $X_n$ của máy biến áp. Đáp án nào **đúng**?",
    correct: "$R_n = 0,08\\,\\Omega;\\; X_n = 0,183\\,\\Omega$",
    distractors: [
      "$R_n = 0,08\\,\\Omega;\\; X_n = 0,2\\,\\Omega$",
      "$R_n = 0,8\\,\\Omega;\\; X_n = 0,183\\,\\Omega$",
      "$R_n = 0,08\\,\\Omega;\\; X_n = 0,25\\,\\Omega$"
    ],
    explanation: "Áp dụng công thức thí nghiệm ngắn mạch:\n- Điện trở ngắn mạch: $R_n = \\dfrac{P_n}{I_{1\\text{đm}}^2} = \\dfrac{800}{100^2} = 0,08\\,\\Omega$.\n- Tổng trở ngắn mạch: $z_n = \\dfrac{U_n}{I_{1\\text{đm}}} = \\dfrac{20}{100} = 0,2\\,\\Omega$.\n- Điện kháng ngắn mạch: $X_n = \\sqrt{z_n^2 - R_n^2} = \\sqrt{0,2^2 - 0,08^2} = \\sqrt{0,0336} \\approx 0,183\\,\\Omega$."
  },
  {
    id: "5.14",
    chapter: 5,
    stem: "Nói về các dạng tổn hao trong máy biến áp, phát biểu nào dưới đây là **sai**?",
    correct: "Nếu điện áp đặt vào không đổi, khi tải thay đổi thì tổn hao đồng không đổi, tổn hao sắt từ thay đổi.",
    distractors: [
      "Tổn hao trên điện trở dây quấn sơ cấp và thứ cấp gọi là tổn hao đồng $\\Delta P_đ = I_1^2 R_n = \\beta^2 P_n$.",
      "Tổn hao trong lõi thép do dòng điện xoáy và hiện tượng từ trễ gọi là tổn hao sắt từ $\\Delta P_{st} \\approx P_0$.",
      "Tổn hao sắt từ không phụ thuộc vào tải mà chỉ phụ thuộc vào trị số và tần số của điện áp đặt vào cuộn sơ cấp.",
      "Nếu điện áp đặt vào không đổi, khi tải thay đổi thì tổn hao đồng thay đổi, tổn hao sắt từ không đổi."
    ],
    explanation: "Khi $U_1$ và $f$ không đổi mà tải thay đổi thì:\n- **Tổn hao sắt từ** $\\Delta P_{st} \\approx P_0$ **không đổi** (không phụ thuộc tải).\n- **Tổn hao đồng** $\\Delta P_đ = \\beta^2 P_n$ **thay đổi** theo bình phương dòng tải.\nDo đó phát biểu nói ngược lại là **sai**."
  },
  {
    id: "5.15",
    chapter: 5,
    stem: "Hệ số biến áp $k$ của máy biến áp ba pha được định nghĩa là tỷ số hai điện áp dây nên không những chỉ phụ thuộc vào tỷ số vòng dây mà còn phụ thuộc vào cách nối dây quấn sao hay tam giác. Kết quả nào dưới đây là **sai**?",
    correct: "Khi nối $Y/Y$: $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{U_{f1}}{\\sqrt{3}U_{f2}} = \\dfrac{W_1}{\\sqrt{3}W_2}$",
    distractors: [
      "Khi nối $\\Delta/Y$: $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{U_{f1}}{\\sqrt{3}U_{f2}} = \\dfrac{1}{\\sqrt{3}}\\dfrac{W_1}{W_2}$",
      "Khi nối $\\Delta/\\Delta$: $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{U_{f1}}{U_{f2}} = \\dfrac{W_1}{W_2}$",
      "Khi nối $Y/\\Delta$: $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{\\sqrt{3}U_{f1}}{U_{f2}} = \\sqrt{3}\\dfrac{W_1}{W_2}$",
      "Khi nối $Y/Y$: $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{\\sqrt{3}U_{f1}}{\\sqrt{3}U_{f2}} = \\dfrac{W_1}{W_2}$"
    ],
    explanation: "Với tổ đấu dây $Y/Y$, cả sơ cấp và thứ cấp đều đấu sao nên $U_{d1} = \\sqrt{3}U_{f1}$ và $U_{d2} = \\sqrt{3}U_{f2}$, suy ra $k = \\dfrac{U_{d1}}{U_{d2}} = \\dfrac{W_1}{W_2}$. Công thức thiếu $\\sqrt{3}$ ở tử số cho $Y/Y$ là **sai**."
  },
  {
    id: "5.16",
    chapter: 5,
    stem: "Trên các hình sau mô tả sơ đồ nối dây quấn sơ cấp và thứ cấp của máy biến áp ba pha. Xác định điện áp thứ cấp $U_2$ nếu $U_1 = 6000\\,\\text{V}$, $w_1 = 3000$ vòng, $w_2 = 200$ vòng. Đáp án nào **sai**?",
    image: "diagrams/d_5_16.jpg",
    correct: "Hình 4: $U_2 = 400/\\sqrt{3}\\,\\text{V}$",
    distractors: [
      "Hình 1: $U_2 = 400\\,\\text{V}$",
      "Hình 2: $U_2 = 400\\sqrt{3}\\,\\text{V}$",
      "Hình 3: $U_2 = 400/\\sqrt{3}\\,\\text{V}$"
    ],
    explanation: "Tỷ số vòng dây: $\\dfrac{w_1}{w_2} = \\dfrac{3000}{200} = 15$.\n- **Hình 1** ($Y/Y$): $U_2 = \\dfrac{6000}{15} = 400\\,\\text{V}$ (đúng).\n- **Hình 2** ($\\Delta/Y$): $k = \\dfrac{15}{\\sqrt{3}} \\Rightarrow U_2 = 400\\sqrt{3}\\,\\text{V}$ (đúng).\n- **Hình 3** ($Y/\\Delta$): $k = 15\\sqrt{3} \\Rightarrow U_2 = \\dfrac{400}{\\sqrt{3}}\\,\\text{V}$ (đúng).\n- **Hình 4** ($\\Delta/\\Delta$): $k = 15 \\Rightarrow U_2 = \\dfrac{6000}{15} = 400\\,\\text{V}$. Ghi $400/\\sqrt{3}\\,\\text{V}$ là **sai**."
  },
  {
    id: "5.17",
    chapter: 5,
    stem: "Tổn hao trong lõi thép (tổn hao sắt từ) của máy biến áp có đặc điểm (chọn đáp án **đúng**):",
    correct: "Không phụ thuộc vào hệ số mang tải $k_t$ (hay $\\beta$).",
    distractors: [
      "Tỷ lệ thuận với bình phương hệ số tải $k_t$.",
      "Tỷ lệ thuận với hệ số tải $k_t$.",
      "Tỷ lệ thuận với lập phương hệ số tải $k_t$."
    ],
    explanation: "Tổn hao sắt từ $\\Delta P_{Fe} \\approx P_0$ chỉ phụ thuộc vào điện áp và tần số nguồn sơ cấp, **không phụ thuộc vào hệ số mang tải $k_t$ (hay $\\beta$)**."
  },
  {
    id: "5.18",
    chapter: 5,
    stem: "Tổn hao trong dây quấn (tổn hao đồng) của máy biến áp có đặc điểm (chọn đáp án **đúng**):",
    correct: "Tỷ lệ thuận với bình phương hệ số tải $k_t$.",
    distractors: [
      "Không phụ thuộc vào hệ số mang tải $k_t$ (hay $\\beta$).",
      "Tỷ lệ thuận với hệ số tải $k_t$.",
      "Tỷ lệ thuận với lập phương hệ số tải $k_t$."
    ],
    explanation: "Tổn hao đồng trên điện trở dây quấn là $\\Delta P_{Cu} = k_t^2 P_n$ (hay $\\beta^2 P_n$), nên **tỷ lệ thuận với bình phương hệ số tải $k_t$**."
  },
  {
    id: "5.19",
    chapter: 5,
    stem: "Tổn hao công suất đo được trong thí nghiệm không tải máy biến áp là (chọn đáp án **đúng**):",
    correct: "Tổn hao sắt từ trong máy biến áp.",
    distractors: [
      "Tổn hao đồng trong máy biến áp khi tải khác định mức.",
      "Tổn hao đồng trong máy biến áp khi tải định mức.",
      "Tổn hao sắt từ và tổn hao đồng khi tải định mức."
    ],
    explanation: "Khi không tải, dòng $I_0$ rất nhỏ ($I_0^2 R_1 \\approx 0$) còn điện áp đặt vào là $U_{1\\text{đm}}$, nên công suất $P_0$ đo được chính là **tổn hao sắt từ** trong lõi thép máy biến áp."
  },
  {
    id: "5.20",
    chapter: 5,
    stem: "Tổn hao công suất đo được trong thí nghiệm ngắn mạch máy biến áp là (chọn đáp án **đúng**):",
    correct: "Tổn hao đồng trong máy biến áp khi tải định mức.",
    distractors: [
      "Tổn hao sắt từ trong máy biến áp.",
      "Tổn hao đồng trong máy biến áp khi tải khác định mức.",
      "Tổn hao sắt từ và tổn hao đồng khi tải khác định mức."
    ],
    explanation: "Trong thí nghiệm ngắn mạch, điện áp $U_n$ rất nhỏ (nên tổn hao sắt từ $\\Delta P_{Fe} \\propto U_n^2$ không đáng kể), trong khi dòng qua các cuộn dây bằng đúng dòng định mức $I_{\\text{đm}}$. Do đó $P_n$ chính là **tổn hao đồng khi tải định mức**."
  },

  // ==================== CHƯƠNG 7: MÁY ĐIỆN ĐỒNG BỘ ====================
  {
    id: "7.1",
    chapter: 7,
    stem: "Nói về máy điện đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Ở chế độ xác lập, máy điện đồng bộ có tốc độ quay roto bằng tốc độ từ trường quay và thay đổi khi tải thay đổi.",
    distractors: [
      "Máy điện đồng bộ là loại máy điện xoay chiều, làm việc theo nguyên lý cảm ứng điện từ, có tốc độ quay của roto $n$ bằng với tốc độ của từ trường quay $n_1$.",
      "Ở chế độ xác lập, máy điện đồng bộ có tốc độ quay roto luôn không đổi khi tải thay đổi.",
      "Máy phát điện đồng bộ là nguồn điện chính của lưới điện công nghiệp.",
      "Động cơ điện đồng bộ được sử dụng trong truyền động công suất lớn hoặc có yêu cầu tốc độ không đổi (bơm nước, quạt gió...)."
    ],
    explanation: "Đặc trưng của máy điện đồng bộ ở chế độ xác lập là tốc độ roto luôn bằng tốc độ đồng bộ $n = n_1 = \\dfrac{60f}{p}$ và **không đổi khi tải thay đổi** (chỉ góc tải $\\theta$ thay đổi). Do đó nói tốc độ thay đổi khi tải thay đổi là **sai**."
  },
  {
    id: "7.2",
    chapter: 7,
    stem: "Nói về cấu tạo của máy điện đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Roto cực ẩn thường dùng ở các máy có tốc độ thấp, có nhiều đôi cực.",
    distractors: [
      "Stato của máy điện đồng bộ có cấu tạo tương tự như stato của máy điện không đồng bộ gồm hai phần chính là lõi thép và dây quấn.",
      "Dây quấn stato gọi là dây quấn phần ứng gồm ba cuộn dây, đặt cách nhau $120^\\circ$ điện và thường đấu thành hình sao.",
      "Roto của máy điện đồng bộ gọi là phần cảm, là một nam châm điện được cung cấp nguồn một chiều từ bên ngoài, có 2 kiểu là roto cực ẩn và roto cực lồi.",
      "Roto cực lồi dùng ở các máy có tốc độ thấp, có nhiều đôi cực."
    ],
    explanation: "**Roto cực ẩn** (hình trụ đặc, đường kính nhỏ, độ bền cơ cao) dùng cho máy **tốc độ cao, ít đôi cực** ($p = 1$ hoặc $2$, như tuabin hơi). Còn máy tốc độ thấp, nhiều đôi cực (như tuabin nước) mới dùng **roto cực lồi**."
  },
  {
    id: "7.3",
    chapter: 7,
    stem: "Nói về phản ứng phần ứng của máy điện đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Phản ứng phần ứng dọc trục làm méo từ trường cực từ, phản ứng phần ứng ngang trục làm thay đổi trị số từ trường cực từ.",
    distractors: [
      "Khi máy điện đồng bộ chạy không tải, trong máy chỉ có từ thông chính $\\Phi_0$ do phần cảm gây ra.",
      "Khi máy điện đồng bộ mang tải, dòng tải qua dây quấn phần ứng gây nên từ trường phần ứng.",
      "Từ trường phần ứng không làm thay đổi dòng điện một chiều trong dây quấn phần cảm, do đó nó có tác dụng làm thay đổi về trị số và sự phân bố lại từ trường trong máy. Tác dụng của từ trường phần ứng lên từ trường phần cảm gọi là phản ứng phần ứng.",
      "Phản ứng phần ứng ngang trục làm méo từ trường cực từ, phản ứng phần ứng dọc trục làm thay đổi trị số từ trường cực từ."
    ],
    explanation: "Phát biểu bị đảo ngược tác dụng:\n- **Phản ứng phần ứng ngang trục** làm **méo** từ trường cực từ.\n- **Phản ứng phần ứng dọc trục** làm **thay đổi trị số** (trợ từ hoặc khử từ) của từ trường cực từ."
  },
  {
    id: "7.4",
    chapter: 7,
    stem: "Nói về điều chỉnh công suất tác dụng và công suất phản kháng của máy phát điện đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Muốn thay đổi công suất phản kháng phải điều chỉnh dòng kích từ. Muốn tăng công suất phản kháng phát ra, phải giảm dòng kích từ.",
    distractors: [
      "Máy phát điện biến đổi cơ năng thành điện năng, vì vậy muốn điều chỉnh công suất tác dụng $P$ phải điều chỉnh công suất cơ của động cơ sơ cấp.",
      "Muốn thay đổi công suất phản kháng phải điều chỉnh dòng kích từ. Muốn tăng công suất phản kháng phát ra, phải tăng dòng kích từ.",
      "Khi máy thiếu kích từ nó sẽ nhận công suất phản kháng của lưới điện."
    ],
    explanation: "Để tăng công suất phản kháng $Q$ phát ra lưới của máy phát đồng bộ, ta phải **tăng dòng kích từ $I_{kt}$** (quá kích từ), không phải giảm dòng kích từ."
  },
  {
    id: "7.5",
    chapter: 7,
    stem: "Hệ thống điện gồm nhiều máy phát đồng bộ làm việc song song với nhau. Việc đưa máy phát điện vào làm việc với lưới điện gọi là hòa đồng bộ. Để các máy phát làm việc song song phải đảm bảo điều kiện sau. Đáp án nào **đúng**?",
    correct: "Cả ba điều kiện: điện áp bằng nhau và trùng pha, tần số bằng nhau, thứ tự pha giống nhau.",
    distractors: [
      "Chỉ cần điện áp máy phát bằng điện áp lưới và trùng pha nhau.",
      "Chỉ cần tần số của máy phát bằng tần số của lưới điện.",
      "Chỉ cần thứ tự pha của máy phát giống thứ tự pha của lưới điện."
    ],
    explanation: "Điều kiện hòa đồng bộ máy phát điện vào lưới đòi hỏi phải thỏa mãn đồng thời **cả 3 điều kiện**:\n1. $U_F = U_L$ và trùng pha nhau.\n2. $f_F = f_L$.\n3. Thứ tự pha của máy phát trùng với thứ tự pha của lưới điện."
  },
  {
    id: "7.6",
    chapter: 7,
    stem: "Nói về động cơ đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Động cơ điện đồng bộ có thể tự mở máy được.",
    distractors: [
      "Động cơ đồng bộ không thể tự mở máy được.",
      "Để mở máy động cơ đồng bộ có thể dùng động cơ phụ trợ: dùng động cơ ngoài kéo động cơ đồng bộ đến tốc độ gần bằng tốc độ đồng bộ, sau đó đóng động cơ vào lưới và tách động cơ phụ trợ ra.",
      "Có thể mở máy động cơ đồng bộ theo phương pháp không đồng bộ: chế tạo thêm cuộn dây mở máy ở roto, khởi động như động cơ không đồng bộ rồi mới đóng nguồn kích từ một chiều vào dây quấn roto.",
      "Nhược điểm của động cơ điện đồng bộ là mở máy và cấu tạo phức tạp nên giá thành đắt so với động cơ không đồng bộ."
    ],
    explanation: "Khi đóng lưới trực tiếp, từ trường stato quay với tốc độ $n_1$ còn roto đứng yên do quán tính lớn nên mô men điện từ trung bình bằng $0$. Vì vậy **động cơ đồng bộ không thể tự mở máy được**."
  },
  {
    id: "7.7",
    chapter: 7,
    stem: "Nói về động cơ đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Cấu tạo của máy bù đồng bộ phức tạp hơn động cơ đồng bộ.",
    distractors: [
      "Động cơ đồng bộ có đặc tính quý báu là ta có thể tăng dòng kích từ để động cơ làm việc với $\\cos\\varphi = 1$, và nếu tiếp tục tăng kích từ (quá kích từ) thì động cơ phát công suất phản kháng cho lưới để nâng cao $\\cos\\varphi$ của lưới.",
      "Nếu động cơ đồng bộ chạy không tải (non tải) và quá kích từ để chuyên phát công suất phản kháng cho lưới, nhằm nâng cao hệ số $\\cos\\varphi$ gọi là máy bù đồng bộ.",
      "Cấu tạo của máy bù đồng bộ đơn giản hơn động cơ đồng bộ vì nó không phải truyền mô men quay."
    ],
    explanation: "**Máy bù đồng bộ** thực chất là động cơ đồng bộ chạy không tải quá kích từ để bù công suất phản kháng; do không phải kéo tải cơ (không truyền mô men quay trên trục) nên trục và ổ đỡ nhẹ hơn, cấu tạo **đơn giản hơn** động cơ đồng bộ."
  },
  {
    id: "7.8",
    chapter: 7,
    stem: "Một máy phát điện đồng bộ cực lồi trong nhà máy thủy điện phát ra dòng điện xoay chiều có tần số $f = 50\\,\\text{Hz}$, số đôi cực từ $p = 20$. Xác định tốc độ quay đồng bộ $n_1$ của roto máy phát. Đáp án nào **đúng**?",
    correct: "$n_1 = 150\\,\\text{vg/ph}$",
    distractors: [
      "$n_1 = 300\\,\\text{vg/ph}$",
      "$n_1 = 75\\,\\text{vg/ph}$",
      "$n_1 = 1500\\,\\text{vg/ph}$"
    ],
    explanation: "Tốc độ quay của roto máy điện đồng bộ luôn bằng tốc độ đồng bộ:\n$$n = n_1 = \\dfrac{60 f}{p} = \\dfrac{60 \\times 50}{20} = 150\\,\\text{vg/ph}$$\n(Máy thủy điện tốc độ thấp, nhiều đôi cực nên dùng roto cực lồi.)"
  }
];
