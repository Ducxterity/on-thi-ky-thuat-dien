// Chương 3 (10 câu: 3.1–3.10) và Chương 4 (24 câu: 4.1–4.23 + 4.24 từ Câu 7 đề HUMG 195)
export const CH3_4_QUESTIONS = [
  // ==================== CHƯƠNG 3 ====================
  {
    id: "3.1",
    chapter: 3,
    stem: "Xét một sơ đồ mạch điện tuyến tính có $n$ nhánh, $N$ nút. Phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp dòng điện nhánh cần phải lập $n$ phương trình độc lập theo định luật Kirchhoff 2.",
    distractors: [
      "Phương pháp dòng điện nhánh chọn ẩn số là $n$ dòng điện trên các nhánh với chiều tùy ý.",
      "Phương pháp dòng điện nhánh cần phải lập $N - 1$ phương trình độc lập theo định luật Kirchhoff 1.",
      "Phương pháp dòng điện nhánh cần phải lập $n - (N - 1)$ phương trình độc lập theo định luật Kirchhoff 2."
    ],
    explanation: "Phương pháp dòng điện nhánh cần tổng cộng $n$ phương trình, gồm $N - 1$ phương trình theo K1 và chỉ $n - (N - 1)$ phương trình theo K2 (không phải $n$ phương trình K2)."
  },
  {
    id: "3.2",
    chapter: 3,
    stem: "Xét một sơ đồ mạch điện tuyến tính có $n$ nhánh, $N$ nút. Phát biểu nào dưới đây là **sai**?",
    correct: "Số phương trình phải lập theo phương pháp dòng điện vòng và phương pháp dòng điện nhánh là bằng nhau.",
    distractors: [
      "Phương pháp dòng điện vòng chọn ẩn số là $n - (N - 1)$ dòng điện vòng độc lập với chiều tùy ý.",
      "Phương pháp dòng điện vòng chỉ phải lập $n - (N - 1)$ phương trình độc lập theo định luật Kirchhoff 2.",
      "So với phương pháp dòng điện nhánh, phương pháp dòng điện vòng giảm được $N - 1$ phương trình phải lập theo định luật Kirchhoff 1."
    ],
    explanation: "Phương pháp dòng điện vòng chỉ lập $n - (N - 1)$ phương trình, ít hơn phương pháp dòng điện nhánh ($n$ phương trình) đúng $N - 1$ phương trình."
  },
  {
    id: "3.3",
    chapter: 3,
    stem: "Xét một sơ đồ mạch điện tuyến tính có $n$ nhánh, $N$ nút. Phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp điện thế nút không áp dụng được cho mạch điện có nhiều nhánh mắc song song nhưng chỉ có hai nút.",
    distractors: [
      "Phương pháp điện thế nút chọn ẩn số là thế ở $N - 1$ nút so với nút chuẩn.",
      "Phương pháp điện thế nút chỉ phải lập $N - 1$ phương trình độc lập theo luật Kirchhoff 1.",
      "So với phương pháp dòng điện nhánh, phương pháp điện thế nút giảm được $n - (N - 1)$ phương trình phải lập theo định luật Kirchhoff 2."
    ],
    explanation: "Ngược lại, mạch có nhiều nhánh song song chỉ có 2 nút ($N = 2$) là trường hợp **áp dụng hiệu quả nhất** của phương pháp điện thế nút vì chỉ cần lập đúng $N - 1 = 1$ phương trình (phương pháp điện áp hai nút)."
  },
  {
    id: "3.4",
    chapter: 3,
    stem: "Xét một sơ đồ mạch điện tuyến tính có $n$ nhánh, $N$ nút. Phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp dòng điện nhánh cần lập $N - 1$ phương trình độc lập theo định luật Kirchhoff 2 và $n - (N - 1)$ phương trình độc lập theo định luật Kirchhoff 1.",
    distractors: [
      "Phương pháp dòng điện nhánh cần lập hệ $n$ phương trình độc lập theo các định luật Kirchhoff.",
      "Phương pháp dòng điện vòng cần lập hệ $n - (N - 1)$ phương trình độc lập theo định luật Kirchhoff 2.",
      "Phương pháp điện thế nút cần lập hệ $N - 1$ phương trình độc lập theo định luật Kirchhoff 1."
    ],
    explanation: "Phát biểu bị đảo ngược định luật K1 và K2: đúng phải là $N - 1$ phương trình **K1** và $n - (N - 1)$ phương trình **K2**."
  },
  {
    id: "3.5",
    chapter: 3,
    stem: "Trong các biểu thức tính tổng trở (trở kháng) phức tương đương của hai tổng trở $Z_1$ và $Z_2$ mắc song song dưới đây, biểu thức nào viết **sai**?",
    correct: "$z_{tđ} = \\dfrac{z_1 z_2}{z_1 + z_2}$",
    distractors: [
      "$Z_{tđ} = Z_1 // Z_2$",
      "$Z_{tđ} = \\dfrac{Z_1 Z_2}{Z_1 + Z_2}$",
      "$\\dfrac{1}{Z_{tđ}} = \\dfrac{1}{Z_1} + \\dfrac{1}{Z_2}$"
    ],
    explanation: "Trong ký hiệu kỹ thuật điện, chữ hoa $Z$ là **tổng trở phức**, còn chữ thường $z = |Z|$ là **mô-đun (trị số)**. Với hai nhánh lệch pha, $|Z_1 + Z_2| \\neq |Z_1| + |Z_2|$ nên không thể viết $z_{tđ} = \\dfrac{z_1 z_2}{z_1 + z_2}$ bằng mô-đun."
  },
  {
    id: "3.6",
    chapter: 3,
    stem: "Biểu thức nào trong các biểu thức dưới đây cho phép xác định trực tiếp công suất tác dụng của mạch điện xoay chiều?",
    correct: "$P = U I \\cos\\varphi$",
    distractors: [
      "$P = U \\cdot I$",
      "$\\tilde{S} = \\dot{U}\\dot{I}$",
      "$P = U I \\sin\\varphi$"
    ],
    explanation: "Công suất tác dụng $P = U I \\cos\\varphi$. Còn $UI$ là công suất biểu kiến $S$, $UI\\sin\\varphi$ là công suất phản kháng $Q$, và công suất phức đúng phải là $\\tilde{S} = \\dot{U}\\overset{*}{I}$."
  },
  {
    id: "3.7",
    chapter: 3,
    stem: "Đáp án nào **sai** trong các phép tính số phức dưới đây?",
    correct: "$Z = \\dfrac{\\dot{U}}{\\dot{I}} = \\dfrac{10j\\angle 30^\\circ}{2j\\angle 60^\\circ} = 5j$",
    distractors: [
      "$\\dot{I} = \\dfrac{\\dot{U}}{Z} = \\dfrac{30 - j40}{6 - j8} = 5$",
      "$\\dot{U} = \\dot{I}Z = 10\\angle 30^\\circ(5 - j10) \\approx 93{,}3 - j61{,}6$",
      "$\\tilde{S} = \\dot{U}\\overset{*}{I} = (5 + j10)(8 - j20) = 240 - j20$",
      "$\\dot{I} = \\dfrac{\\dot{U}}{Z} = \\dfrac{30 + j40}{6 + j8} = 5$"
    ],
    explanation: "Ta có $Z = \\dfrac{10j\\angle 30^\\circ}{2j\\angle 60^\\circ} = \\dfrac{10}{2}\\angle(30^\\circ - 60^\\circ) = \\mathbf{5\\angle -30^\\circ} \\neq 5j$ (vì $j$ ở tử và mẫu triệt tiêu nhau). *(Ghi chú: trong sách in nhầm phần ảo của ý $10\\angle 30^\\circ(5-j10)$ thành $-j51{,}3$, ở đây đã hiệu đính về $-j61{,}6$ để câu hỏi chỉ có duy nhất 1 đáp án sai.)*"
  },
  {
    id: "3.8",
    chapter: 3,
    stem: "Đáp án nào **sai** trong các phép tính số phức dưới đây?",
    correct: "$\\dot{I} = \\dot{I}_1 + \\dot{I}_2 = -40j\\angle 90^\\circ + 30\\angle -90^\\circ = 50\\angle 37^\\circ$",
    distractors: [
      "$\\dot{I} = \\dfrac{\\dot{U}}{Z} = \\dfrac{100\\angle 90^\\circ}{5\\angle 30^\\circ} = 20\\angle 60^\\circ$",
      "$Z = \\dfrac{\\dot{U}}{\\dot{I}} = \\dfrac{100\\angle 30^\\circ}{10 + j10} = 7{,}07\\angle -15^\\circ$",
      "$\\dot{U} = \\dot{I}Z = 100(1 - j)\\angle 150^\\circ = 141\\angle 105^\\circ$"
    ],
    explanation: "Ta có $-40j\\angle 90^\\circ = (-40j)(j) = +40$ và $30\\angle -90^\\circ = -j30$.\\nDo đó $\\dot{I} = 40 - j30 = \\mathbf{50\\angle -36{,}87^\\circ} \\approx 50\\angle -37^\\circ$, không phải $+37^\\circ$."
  },
  {
    id: "3.9",
    chapter: 3,
    stem: "Tìm tổng trở phức $Z_{ab}$ trong sơ đồ mạch như hình vẽ biết $R_2 = 100\\,\\Omega;\\; X_C = 200\\,\\Omega;\\; X_{L2} = 400\\,\\Omega$. Đáp án nào **đúng**?",
    image: "diagrams/d_3_9.jpg",
    correct: "$Z_{ab} = 400\\angle -36{,}86^\\circ = 320 - j240\\,\\Omega$",
    distractors: [
      "$Z_{ab} = 400\\angle -53{,}13^\\circ = 240 - j320\\,\\Omega$",
      "$Z_{ab} = 400\\angle 36{,}86^\\circ = 320 + j240\\,\\Omega$",
      "$Z_{ab} = 200\\angle -36{,}86^\\circ = 160 - j120\\,\\Omega$"
    ],
    explanation: "Hai nhánh song song giữa $a$ và $b$: $Z_2 = 100 - j200$ và $Z_3 = j400$.\\n$$Z_{ab} = \\frac{(100 - j200)(j400)}{(100 - j200) + j400} = \\frac{400(200 + j100)}{100 + j200} = 320 - j240 = \\mathbf{400\\angle -36{,}87^\\circ\\,\\Omega}$$"
  },
  {
    id: "3.10",
    chapter: 3,
    stem: "Tìm tổng trở phức tương đương $Z_{tđ}$ của sơ đồ mạch như hình vẽ biết $R_1 = 120\\,\\Omega;\\; X_{L1} = 240\\,\\Omega;\\; Z_{ab} = 400\\angle -36{,}86^\\circ\\,\\Omega$. Đáp án nào **đúng**?",
    image: "diagrams/d_3_9.jpg",
    correct: "$Z_{tđ} = 440\\,\\Omega$",
    distractors: [
      "$Z_{tđ} = 240\\,\\Omega$",
      "$Z_{tđ} = 240\\angle 30^\\circ\\,\\Omega$",
      "$Z_{tđ} = 440 + j480\\,\\Omega$"
    ],
    explanation: "Đổi $Z_{ab} = 400\\angle -36{,}86^\\circ = 320 - j240\\,\\Omega$.\\nTổng trở toàn mạch: $Z_{tđ} = (R_1 + jX_{L1}) + Z_{ab} = (120 + j240) + (320 - j240) = \\mathbf{440\\,\\Omega}$ (mạch xảy ra cộng hưởng toàn phần)."
  },

  // ==================== CHƯƠNG 4 ====================
  {
    id: "4.1",
    chapter: 4,
    stem: "Phát biểu nào dưới đây về mạch điện ba pha là **sai**?",
    correct: "Mạch ba pha không đối xứng là mạch ba pha phải có cả nguồn và tải đều không đối xứng.",
    distractors: [
      "Mạch ba pha có nguồn đối xứng, tổng trở các pha đường dây bằng nhau, tải đối xứng gọi là mạch ba pha đối xứng.",
      "Mạch ba pha đối xứng có nguồn đối xứng.",
      "Mạch ba pha đối xứng có tải đối xứng.",
      "Mạch ba pha đối xứng có nguồn và tải đối xứng."
    ],
    explanation: "Chỉ cần **một** trong các bộ phận (nguồn, đường dây, hoặc tải) không đối xứng thì mạch ba pha đã là mạch không đối xứng, không cần cả nguồn và tải đều không đối xứng."
  },
  {
    id: "4.2",
    chapter: 4,
    stem: "Phát biểu nào dưới đây là **sai** khi nói về mạch ba pha đối xứng đấu sao?",
    correct: "Điện áp dây bằng điện áp pha.",
    distractors: [
      "Điện áp và dòng điện ở mọi bộ phận đều đối xứng.",
      "Dòng điện dây bằng dòng điện pha.",
      "Điện áp dây có trị hiệu dụng gấp $\\sqrt{3}$ lần điện áp pha, có pha vượt trước điện áp pha tương ứng một góc $30^\\circ$.",
      "Quan hệ giữa điện áp dây và điện áp pha tương ứng có dạng $\\dot{U}_d = \\sqrt{3}\\dot{U}_f e^{j30^\\circ}$."
    ],
    explanation: "Trong mạch ba pha đối xứng đấu sao ($Y$): $I_d = I_f$ và $U_d = \\sqrt{3}U_f$. Do đó nói điện áp dây bằng điện áp pha là **sai**."
  },
  {
    id: "4.3",
    chapter: 4,
    stem: "Phát biểu nào dưới đây là **sai** khi nói về mạch ba pha đối xứng đấu tam giác?",
    correct: "Dòng điện dây bằng dòng điện pha.",
    distractors: [
      "Dòng điện và điện áp ở mọi bộ phận đều đối xứng.",
      "Điện áp dây bằng điện áp pha.",
      "Dòng điện dây có trị hiệu dụng gấp $\\sqrt{3}$ lần dòng điện pha, có pha chậm sau dòng điện pha tương ứng một góc $30^\\circ$.",
      "Quan hệ giữa dòng điện dây và dòng điện pha tương ứng có dạng $\\dot{I}_d = \\sqrt{3}\\dot{I}_f e^{-j30^\\circ}$."
    ],
    explanation: "Trong mạch ba pha đối xứng đấu tam giác ($\\Delta$): $U_d = U_f$ và $I_d = \\sqrt{3}I_f$. Nói dòng điện dây bằng dòng điện pha là **sai**."
  },
  {
    id: "4.4",
    chapter: 4,
    stem: "Phát biểu nào dưới đây là **sai** khi nói về tác dụng của dây trung tính trong mạch ba pha 4 dây (coi nguồn đối xứng và bỏ qua trở kháng dây dẫn)?",
    correct: "Nếu tải ba pha đối xứng đấu sao bắt buộc phải có dây trung tính.",
    distractors: [
      "Hệ thống điện áp pha trên tải luôn đối xứng mặc dù tải không đối xứng.",
      "Hệ thống điện áp pha trên tải đối xứng và tương ứng bằng hệ thống điện áp pha của nguồn.",
      "Khi đứt cầu chì của tải pha A, điện áp trên tải hai pha còn lại vẫn không thay đổi.",
      "Khi đứt cầu chì của tải pha A và B, điện áp trên tải pha C vẫn không thay đổi."
    ],
    explanation: "Khi tải ba pha **đối xứng** đấu sao, $\\dot{I}_N = \\dot{I}_A + \\dot{I}_B + \\dot{I}_C = 0$ nên **không bắt buộc** phải có dây trung tính."
  },
  {
    id: "4.5",
    chapter: 4,
    stem: "Phát biểu nào dưới đây về cách đấu nối mạch ba pha là **sai**?",
    correct: "Cách đấu dây của tải không phụ thuộc vào điện áp của lưới mà chỉ phụ thuộc vào điện áp định mức của tải.",
    distractors: [
      "Mạch ba pha có nguồn đấu sao, tải có thể đấu sao hoặc đấu tam giác.",
      "Mạch ba pha có nguồn đấu tam giác, tải có thể đấu tam giác hoặc đấu sao.",
      "Cách đấu dây của nguồn và tải là không phụ thuộc vào nhau.",
      "Cách đấu dây của tải tùy thuộc vào điện áp định mức của tải và điện áp của lưới."
    ],
    explanation: "Cách đấu dây của tải ($Y$ hay $\\Delta$) phụ thuộc đồng thời vào **điện áp định mức của tải** và **điện áp dây của lưới** sao cho điện áp đặt lên mỗi pha tải bằng đúng điện áp pha định mức."
  },
  {
    id: "4.6",
    chapter: 4,
    stem: "Trong sơ đồ mạch điện ba pha như hình vẽ, tải nào đấu tam giác? Đáp án nào **đúng**?",
    image: "diagrams/d_4_6.jpg",
    correct: "Tất cả (a, b, c, d và e).",
    distractors: [
      "Sơ đồ b.",
      "Sơ đồ b và c.",
      "Sơ đồ b, c và d."
    ],
    explanation: "Kiểm tra điểm nối của cả 5 sơ đồ a, b, c, d, e đều thấy 3 nhánh tải mắc khép kín giữa 3 cặp dây pha $A\\text{–}B$, $B\\text{–}C$ và $C\\text{–}A$. Vậy **tất cả 5 sơ đồ** đều đấu tam giác ($\\Delta$)."
  },
  {
    id: "4.7",
    chapter: 4,
    stem: "Mạch điện ba pha như hình vẽ, hãy xác định tải nào đấu sao, tải nào đấu tam giác? Đáp án nào **đúng**?",
    image: "diagrams/d_4_7.jpg",
    correct: "Đấu sao – sơ đồ e, đấu tam giác – sơ đồ d.",
    distractors: [
      "Đấu sao – các sơ đồ a và b, đấu tam giác – sơ đồ c.",
      "Đấu sao – sơ đồ c và d, đấu tam giác – sơ đồ b.",
      "Đấu sao – các sơ đồ b và c, đấu tam giác – sơ đồ e."
    ],
    explanation: "Quan sát kỹ 4 đường dây $A, B, C, N$ (dây dưới cùng nét đứt là dây trung tính $N$):\\n- Sơ đồ **a)** và **c)** nối vào $A, C$ và dây trung tính $N$ (thiếu pha $B$) nên không phải tải ba pha đúng quy cách.\\n- Sơ đồ **b)** nối điểm chung vào pha $B$ và nhánh dưới vào $N$ (đấu sai).\\n- Chỉ có **d)** nối kín 3 pha $A, B, C$ thành **tam giác ($\\Delta$)** và **e)** nối 3 pha $A, B, C$ chụm đầu dưới thành **sao ($Y$)**."
  },
  {
    id: "4.8",
    chapter: 4,
    stem: "Các dòng điện trong mạch điện ba pha hình vẽ thay đổi như thế nào sau khi đóng khóa K? Biết $R_A = R_B = R_C = R$. Đáp án nào **sai**?",
    image: "diagrams/d_4_8.jpg",
    correct: "$I_A$ giảm.",
    distractors: [
      "$I_B$ không thay đổi.",
      "$I_C$ không thay đổi.",
      "$I_N$ tăng."
    ],
    explanation: "Nhờ dây trung tính $N$, điện áp pha trên cả 3 pha không đổi. Khi đóng $K$, mắc thêm một điện trở $R$ song song với $R_A \\Rightarrow R_{\\text{pha }A} = R/2$, nên dòng $I_A$ **tăng gấp 2 lần** (không phải giảm). Dòng $I_B, I_C$ không đổi và $I_N$ tăng từ $0$ lên $U_f/R$."
  },
  {
    id: "4.9",
    chapter: 4,
    stem: "Mạch điện ba pha nguồn đối xứng như hình vẽ có $R_B = R_C = 2R_A$. Dòng điện trong mạch thay đổi như thế nào khi đứt cầu chì pha A? Đáp án nào **sai**?",
    image: "diagrams/d_4_9.jpg",
    correct: "$I_N$ giảm.",
    distractors: [
      "$I_B$ không thay đổi.",
      "$I_C$ không thay đổi.",
      "$I_A$ giảm."
    ],
    explanation: "Đặt $I_B = I_C = I_0 \\Rightarrow I_A = 2I_0$.\\n- Trước khi đứt cầu chì A: $\\dot{I}_B + \\dot{I}_C = -I_0\\angle 0^\\circ \\Rightarrow \\dot{I}_N = 2I_0 - I_0 = +I_0\\angle 0^\\circ \\Rightarrow I_N = I_0$.\\n- Sau khi đứt cầu chì A: $I_A' = 0$ ($I_A$ giảm), $I_B, I_C$ không đổi nhờ dây trung tính, còn $\\dot{I}_N' = \\dot{I}_B + \\dot{I}_C = -I_0\\angle 0^\\circ \\Rightarrow I_N' = I_0$.\\nVậy độ lớn dòng trung tính $I_N$ **không thay đổi**, nói \"$I_N$ giảm\" là **sai**."
  },
  {
    id: "4.10",
    chapter: 4,
    stem: "Mạch điện ba pha nguồn đối xứng như hình vẽ có $R_A = R_B = R_C = R$. Dòng điện trong mạch thay đổi như thế nào khi ngắt khóa K? Đáp án nào **sai**?",
    image: "diagrams/d_4_10.jpg",
    correct: "$I_N$ giảm.",
    distractors: [
      "$I_B$ không thay đổi.",
      "$I_C$ không thay đổi.",
      "$I_A$ giảm."
    ],
    explanation: "Trước khi ngắt $K$, tải đối xứng nên $I_N = 0$. Khi ngắt $K$ pha A: $I_A$ giảm về $0$, $I_B$ và $I_C$ không đổi, còn $I_N = |\\dot{I}_B + \\dot{I}_C| = U_f/R > 0$, tức $I_N$ **tăng** (nói giảm là **sai**)."
  },
  {
    id: "4.11",
    chapter: 4,
    stem: "Mạch điện ba pha hình vẽ có $U_d = 380\\,\\text{V}$, tải thắp sáng (coi là thuần trở). Xác định điện áp $U_A$ và $U_B$ khi ngắt mạch khóa K đồng thời đứt dây trung tính. Giả thiết các bóng đèn cùng loại và điện trở không đổi. Đáp án nào **đúng**?",
    image: "diagrams/d_4_11.jpg",
    correct: "$U_A = 95\\,\\text{V};\\; U_B = 285\\,\\text{V}$",
    distractors: [
      "$U_A = U_B = 190\\,\\text{V}$",
      "$U_A = 285\\,\\text{V};\\; U_B = 95\\,\\text{V}$",
      "$U_A = U_B = 220\\,\\text{V}$"
    ],
    explanation: "Quan sát hình: pha A có **3 bóng đèn mắc song song** ($R_A = R/3$), pha B có **1 bóng** ($R_B = R$).\\nKhi mở khóa K (ngắt pha C) và đứt dây trung tính $N$, pha A và pha B mắc **nối tiếp** nhau dưới điện áp dây $U_{AB} = 380\\,\\text{V}$:\\n$$U_A = 380\\cdot\\frac{R/3}{R/3 + R} = \\mathbf{95\\,\\text{V}},\\qquad U_B = 380\\cdot\\frac{R}{R/3 + R} = \\mathbf{285\\,\\text{V}}$$"
  },
  {
    id: "4.12",
    chapter: 4,
    stem: "Độ sáng các đèn trong mạch ba pha như hình vẽ thay đổi như thế nào nếu đứt cầu chì pha A? Giả thiết nguồn ba pha đối xứng và các bóng đèn cùng loại. Đáp án nào **đúng**?",
    image: "diagrams/d_4_12.jpg",
    correct: "Độ sáng các đèn nhóm a, c thay đổi; nhóm b không thay đổi.",
    distractors: [
      "Độ sáng tất cả các đèn không thay đổi.",
      "Độ sáng các đèn mắc ở nhóm a và nhóm c tăng.",
      "Độ sáng các đèn nhóm a và c không thay đổi; nhóm b tăng."
    ],
    explanation: "Các nhóm đèn đấu tam giác ($\\Delta$): nhóm $b$ nối trực tiếp giữa hai dây pha $B$ và $C$, còn nhóm $a$ và $c$ chung dây $A$.\\nKhi đứt cầu chì dây $A$, nhóm $b$ vẫn nhận đủ $U_{BC} = U_d$ nên **không đổi độ sáng**; còn nhóm $a$ và $c$ mắc nối tiếp chia nhau điện áp $U_{BC}$ nên **độ sáng thay đổi (giảm)**."
  },
  {
    id: "4.13",
    chapter: 4,
    stem: "Độ sáng các đèn trong mạch ba pha như hình vẽ thay đổi như thế nào nếu ngắt khóa K đồng thời đứt dây trung tính? Giả thiết nguồn ba pha đối xứng và các bóng đèn cùng loại. Đáp án nào **đúng**?",
    image: "diagrams/d_4_13.jpg",
    correct: "Độ sáng các đèn nhóm a giảm; nhóm b tăng.",
    distractors: [
      "Độ sáng các đèn nhóm a và b không thay đổi.",
      "Độ sáng các đèn nhóm a tăng, nhóm b giảm.",
      "Độ sáng các đèn nhóm a và b giảm."
    ],
    explanation: "Bình thường có dây trung tính nên $U_a = U_b = U_f = U_d/\\sqrt{3} \\approx 0{,}577 U_d$.\\nNhóm $a$ gồm 3 bóng mắc song song ($R_a = R/3$), nhóm $b$ có 1 bóng ($R_b = R$). Khi mở K và đứt dây $N$, hai nhóm nối tiếp dưới $U_d$: $U_a = 0{,}25 U_d < 0{,}577 U_d$ (**nhóm a giảm sáng**) và $U_b = 0{,}75 U_d > 0{,}577 U_d$ (**nhóm b tăng sáng**)."
  },
  {
    id: "4.14",
    chapter: 4,
    stem: "Vì sao đứt dây trung tính trong mạch ba pha bốn dây được gọi là chế độ sự cố? Đáp án nào **đúng**?",
    correct: "Trên một pha của tải đấu sao điện áp tăng, trên các pha khác điện áp giảm.",
    distractors: [
      "Vì làm tăng điện áp ở tất cả các pha của tải đấu tam giác.",
      "Một trong các pha của tải đấu tam giác điện áp tăng, ở các pha khác điện áp giảm.",
      "Trên tất cả các pha của tải nối sao điện áp đều tăng quá định mức."
    ],
    explanation: "Khi đứt dây trung tính ở mạch ba pha 4 dây có tải sao không đối xứng, điểm trung tính bị dịch chuyển làm **điện áp trên pha tải nhẹ tăng vượt định mức** (gây cháy hỏng thiết bị), còn **trên các pha tải nặng điện áp giảm thấp**."
  },
  {
    id: "4.15",
    chapter: 4,
    stem: "Dòng trong mạch ba pha đối xứng như hình vẽ thay đổi như thế nào khi ngắt khóa K? Đáp án nào **sai**?",
    image: "diagrams/d_4_15.jpg",
    correct: "$I_A$ giảm.",
    distractors: [
      "$I_B$ giảm.",
      "$I_{AB}$ không thay đổi.",
      "$I_{CA}$ không thay đổi.",
      "$I_C$ giảm."
    ],
    explanation: "Khóa $K$ nằm trên nhánh pha $BC$ của tải tam giác. Khi mở $K$: $I_{BC} = 0$, nhưng hai nhánh $AB$ và $CA$ vẫn nối trực tiếp vào nguồn nên $I_{AB}, I_{CA}$ không đổi.\\nTại nút $A$: $\\dot{I}_A = \\dot{I}_{AB} - \\dot{I}_{CA}$ hoàn toàn **không đổi** (còn $I_B, I_C$ giảm từ $\\sqrt{3}I_f$ xuống $I_f$). Nên nói \"$I_A$ giảm\" là **sai**."
  },
  {
    id: "4.16",
    chapter: 4,
    stem: "Ba tải thuần trở $R_1 = R_2 = R_3 = R$ nối tam giác và đấu vào mạch ba pha như hình a. Dòng điện dây sẽ thay đổi như thế nào nếu đấu chúng thành sao như hình b? Đáp án nào **đúng**?",
    image: "diagrams/d_4_16.jpg",
    correct: "Giảm 3 lần.",
    distractors: [
      "Không thay đổi.",
      "Giảm $\\sqrt{3}$ lần.",
      "Giảm 2 lần."
    ],
    explanation: "Khi đấu $\\Delta$: $I_{d\\Delta} = \\sqrt{3}\\dfrac{U_d}{R}$. Khi chuyển sang đấu $Y$: $U_{fY} = \\dfrac{U_d}{\\sqrt{3}} \\Rightarrow I_{dY} = I_{fY} = \\dfrac{U_d}{\\sqrt{3}R} = \\dfrac{1}{3}I_{d\\Delta}$. Vậy dòng điện dây **giảm 3 lần**."
  },
  {
    id: "4.17",
    chapter: 4,
    stem: "Biểu thức nào dưới đây viết cho mạch ba pha đối xứng là **sai**?",
    correct: "Khi tải đấu sao: $I_d = \\sqrt{3}I_f$.",
    distractors: [
      "Khi tải đấu tam giác: $U_f = U_d$.",
      "Khi tải đấu tam giác: $I_d = \\sqrt{3}I_f$.",
      "Khi tải đấu tam giác: $P = \\sqrt{3}U_d I_d \\cos\\varphi$.",
      "Khi tải đấu sao: $U_d = \\sqrt{3}U_f$."
    ],
    explanation: "Khi tải đấu **sao ($Y$)**, dòng điện dây bằng dòng điện pha ($I_d = I_f$), không phải $\\sqrt{3}I_f$."
  },
  {
    id: "4.18",
    chapter: 4,
    stem: "Biểu thức nào trong các biểu thức dưới đây viết cho sơ đồ mạch điện ba pha như hình vẽ là **sai** nếu $X_L > R$ và $X_C > R$?",
    image: "diagrams/d_4_18.jpg",
    correct: "$\\vec{I}_{AB} + \\vec{I}_{BC} + \\vec{I}_{CA} = 0$",
    distractors: [
      "$i_A + i_B + i_C = 0$",
      "$\\vec{I}_A + \\vec{I}_B + \\vec{I}_C = 0$",
      "$\\dot{I}_A + \\dot{I}_B + \\dot{I}_C = 0$",
      "$\\vec{I}_A = \\vec{I}_{AB} - \\vec{I}_{CA}$"
    ],
    explanation: "Mạch 3 pha 3 dây nên tổng 3 dòng dây (tức thời, véc-tơ hay phức) luôn bằng $0$, và tại nút $A$ luôn có $\\vec{I}_A = \\vec{I}_{AB} - \\vec{I}_{CA}$.\\nTuy nhiên 3 nhánh tải tam giác **không đối xứng** ($R - jX_C$, $R + jX_L$, $R$ với $X_L, X_C > R$), nên tổng 3 dòng pha $\\vec{I}_{AB} + \\vec{I}_{BC} + \\vec{I}_{CA} \\neq 0$."
  },
  {
    id: "4.19",
    chapter: 4,
    stem: "Dòng trong mạch điện ba pha hình vẽ thay đổi như thế nào nếu đứt cầu chì CC1? Đáp án nào **sai**? Giả thiết nguồn đối xứng và không thay đổi.",
    image: "diagrams/d_4_19.jpg",
    correct: "$I_B$ giảm.",
    distractors: [
      "$I_A$ giảm.",
      "$I_C$ giảm.",
      "$I_{AB}$ không thay đổi.",
      "$I_{BC}$ không thay đổi."
    ],
    explanation: "Cầu chì $CC1$ nằm trên nhánh pha $CA$. Khi đứt $CC1$: $I_{CA} = 0$, hai nhánh $AB$ và $BC$ vẫn giữ nguyên dòng $I_{AB}, I_{BC}$.\\nTại nút $B$: $\\dot{I}_B = \\dot{I}_{BC} - \\dot{I}_{AB}$ nên $I_B$ **không thay đổi** (chỉ $I_A, I_C$ giảm từ $\\sqrt{3}I_f$ xuống $I_f$)."
  },
  {
    id: "4.20",
    chapter: 4,
    stem: "Dòng trong mạch điện ba pha hình vẽ thay đổi như thế nào nếu khóa K hở mạch? Đáp án nào **sai**? Giả thiết nguồn đối xứng và không thay đổi.",
    image: "diagrams/d_4_20.jpg",
    correct: "$I_B$ không thay đổi.",
    distractors: [
      "$I_{AB}$ giảm.",
      "$I_{BC}$ không thay đổi.",
      "$I_{CA}$ giảm.",
      "$I_C$ giảm."
    ],
    explanation: "Khóa $K$ nằm trên **dây pha A** của tải tam giác đối xứng ($R$). Khi mở $K$: nhánh $BC$ vẫn giữ $I_{BC} = I_f$; hai nhánh $AB$ và $CA$ mắc nối tiếp dưới $U_{BC}$ nên $I_{AB} = I_{CA} = I_f/2$ (giảm).\\nDòng dây $I_B = I_C = I_f + 0{,}5I_f = 1{,}5I_f < \\sqrt{3}I_f \\approx 1{,}732I_f$, tức cả $I_B$ và $I_C$ đều **giảm**."
  },
  {
    id: "4.21",
    chapter: 4,
    stem: "Xác định dòng điện dây $I_A$ trong sơ đồ mạch điện ba pha như hình vẽ. Đáp án nào **đúng**?",
    image: "diagrams/d_4_21.jpg",
    correct: "$\\dfrac{220}{\\sqrt{3}R} + \\sqrt{3}\\dfrac{220}{R}$",
    distractors: [
      "$2\\cdot\\dfrac{220}{\\sqrt{3}R}$",
      "$\\dfrac{220}{2R\\sqrt{3}}$",
      "$\\dfrac{220}{R} + \\dfrac{220}{2R\\sqrt{3}}$"
    ],
    explanation: "Hai tải thuần trở đối xứng mắc song song vào nguồn $U_d = 220\\,\\text{V}$:\\n- Tải đấu sao (trái): $I_{A1} = \\dfrac{U_f}{R} = \\dfrac{220}{\\sqrt{3}R}$.\\n- Tải đấu tam giác (phải): $I_{A2} = \\sqrt{3}I_{AB} = \\sqrt{3}\\dfrac{220}{R}$.\\nVì đều thuần trở nên $\\dot{I}_{A1}$ và $\\dot{I}_{A2}$ cùng pha với $\\dot{U}_A$, do đó $I_A = I_{A1} + I_{A2} = \\dfrac{220}{\\sqrt{3}R} + \\sqrt{3}\\dfrac{220}{R}$."
  },
  {
    id: "4.22",
    chapter: 4,
    stem: "Xác định số chỉ của Vônmet trong sơ đồ mạch điện ba pha như hình vẽ nếu $X_L = X_C = R$, nguồn ba pha đối xứng có $U_d = 220\\,\\text{V}$. Đáp án nào **đúng**?",
    image: "diagrams/d_4_22.jpg",
    correct: "$127\\,\\text{V}$",
    distractors: [
      "$110\\,\\text{V}$",
      "$220\\,\\text{V}$",
      "$380\\,\\text{V}$"
    ],
    explanation: "Cụm 3 điện trở $R$ đấu sao đối xứng nên điểm sao trên cùng trùng với trung tính nguồn $O$ ($\\dot{V}_{O_1} = 0$).\\nỞ nhánh dưới giữa $A$ và $C$, vì $X_L = X_C$ nên tổng trở đoạn $L\\text{–}C$ bằng $jX_L - jX_C = 0$ (cộng hưởng), làm đầu dưới vôn kế đẳng thế với pha $A$.\\nDo đó vôn kế đo điện áp pha $A$: $U_V = U_f = \\dfrac{220}{\\sqrt{3}} \\approx \\mathbf{127\\,\\text{V}}$."
  },
  {
    id: "4.23",
    chapter: 4,
    stem: "Xác định số chỉ của Vônmet trong sơ đồ mạch điện ba pha như hình vẽ nếu $X_C = R$, nguồn ba pha đối xứng thứ tự pha thuận có $U_d = 380\\,\\text{V}$. Đáp án nào **đúng**?",
    image: "diagrams/d_4_23.jpg",
    correct: "$300\\,\\text{V}$",
    distractors: [
      "$220\\,\\text{V}$",
      "$380\\,\\text{V}$",
      "$110\\,\\text{V}$",
      "$80\\,\\text{V}$"
    ],
    explanation: "Điểm sao trên cùng ở thế $0$ ($U_f = 380/\\sqrt{3} \\approx 220\\,\\text{V}$). Với thứ tự pha thuận: $\\dot{V}_A = 220\\angle 0^\\circ$, $\\dot{V}_C = 220\\angle 120^\\circ$.\\nNhánh dưới giữa $A$ và $C$ gồm $-jR$ nối tiếp $R$, thế tại nút $M$ (chân dưới vôn kế):\\n$$\\dot{V}_M = \\frac{\\dot{V}_A\\cdot R + \\dot{V}_C\\cdot(-jR)}{R - jR} = \\frac{\\dot{V}_A - j\\dot{V}_C}{1 - j} \\Rightarrow |\\dot{V}_M| = U_f\\frac{\\sqrt{3}+1}{2} \\approx \\mathbf{300\\,\\text{V}}$$"
  },
  {
    id: "4.24",
    chapter: 4,
    stem: "Xác định dòng điện dây $I$ trong sơ đồ mạch điện ba pha như hình vẽ nếu biết $I_1 = I_2 = 10\\,\\text{A}$ và nguồn ba pha đối xứng thứ tự pha thuận. Đáp án nào **đúng**?",
    image: "diagrams/d_4_24.jpg",
    correct: "$17{,}3\\,\\text{A}$",
    distractors: [
      "$10\\,\\text{A}$",
      "$20\\,\\text{A}$",
      "$14{,}1\\,\\text{A}$"
    ],
    explanation: "Nhánh $R$ pha $A$ nối vào dây trung tính $N$ nên dòng $\\dot{I}_1$ trùng pha với $\\dot{U}_A$: $\\dot{I}_1 = 10\\angle 0^\\circ\\,\\text{A}$.\\nCuộn cảm thuần $L$ nối giữa hai pha $A$ và $B$: điện áp $\\dot{U}_{AB}$ sớm pha $30^\\circ$ so với $\\dot{U}_A$, mà dòng qua cuộn cảm thuần chậm pha $90^\\circ$ so với điện áp nên $\\dot{I}_2 = 10\\angle(30^\\circ - 90^\\circ) = 10\\angle -60^\\circ\\,\\text{A}$.\\nDo đó: $I = |\\dot{I}_1 + \\dot{I}_2| = \\sqrt{10^2 + 10^2 + 2\\cdot 10\\cdot 10\\cos 60^\\circ} = 10\\sqrt{3} \\approx \\mathbf{17{,}3\\,\\text{A}}$."
  }
];
