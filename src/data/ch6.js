// Chương 6: Động cơ không đồng bộ (63 câu: 6.1–6.63)
export const CH6_QUESTIONS = [
  {
    id: "6.1",
    chapter: 6,
    stem: "Các hình dưới đây mô tả cấu tạo và ký hiệu của động cơ không đồng bộ ba pha. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_1.jpg",
    correct: "d) là ký hiệu của động cơ không đồng bộ ba pha roto lồng sóc công suất lớn.",
    distractors: [
      "a) là lá thép kỹ thuật điện để tạo phần lõi thép roto của động cơ.",
      "b) là cấu tạo dây quấn trong roto lồng sóc động cơ công suất lớn trên $100\\,\\text{kW}$.",
      "c) là cấu tạo roto lồng sóc động cơ công suất nhỏ.",
      "d) là ký hiệu của động cơ không đồng bộ ba pha roto lồng sóc."
    ],
    explanation: "Hình d) là ký hiệu chung của **động cơ không đồng bộ ba pha roto lồng sóc** (dùng cho mọi dải công suất, không chỉ riêng công suất lớn)."
  },
  {
    id: "6.2",
    chapter: 6,
    stem: "Nói về máy điện không đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Loại roto dây quấn có cấu tạo đơn giản và giá thành rẻ hơn roto lồng sóc.",
    distractors: [
      "Máy điện không đồng bộ là loại máy điện xoay chiều, làm việc theo nguyên lý cảm ứng điện từ, có tốc độ quay của roto $n$ khác với tốc độ của từ trường quay $n_1$.",
      "Cấu tạo của máy điện không đồng bộ gồm hai phần chính là stato và roto. Roto có hai loại là roto lồng sóc và roto dây quấn.",
      "Động cơ điện không đồng bộ có cấu tạo và vận hành đơn giản, giá thành rẻ, làm việc tin cậy nên được sử dụng nhiều trong sản xuất và sinh hoạt.",
      "Nhược điểm của máy phát không đồng bộ là để tạo ra từ trường quay, lưới điện phải cung cấp một công suất phản kháng, dẫn đến giảm hệ số công suất $\\cos\\varphi$ của lưới."
    ],
    explanation: "**Roto dây quấn** có dây quấn 3 pha, hệ vòng trượt – chổi than và thiết bị điện trở phụ bên ngoài nên cấu tạo **phức tạp hơn và đắt hơn** nhiều so với roto lồng sóc."
  },
  {
    id: "6.3",
    chapter: 6,
    stem: "Dòng điện xoay chiều ba pha có ưu điểm lớn là tạo ra từ trường quay trong các máy điện. Nói về từ trường quay trong máy điện không đồng bộ, phát biểu nào dưới đây là **sai**?",
    correct: "Muốn đổi chiều quay của từ trường ta phải đổi thứ tự của cả ba pha.",
    distractors: [
      "Từ trường quay với tốc độ không đổi gọi là tốc độ đồng bộ $n_1 = 60f/p$.",
      "Biên độ của từ trường quay không đổi và bằng $3/2$ biên độ từ trường của một pha.",
      "Chiều quay của từ trường phụ thuộc vào thứ tự pha của dòng điện ba pha.",
      "Muốn đổi chiều quay của từ trường ta phải đổi thứ tự của hai trong ba pha."
    ],
    explanation: "Muốn đảo chiều quay của từ trường ba pha, ta chỉ cần **đổi thứ tự hai trong ba pha** nguồn cấp cho stato (ví dụ hoán vị A–B). Nếu đổi vòng cả ba pha ($A \\to B \\to C \\to A$) thì thứ tự pha không đổi nên chiều quay **không đổi**."
  },
  {
    id: "6.4",
    chapter: 6,
    stem: "Nói về sự khác nhau giữa máy biến áp và động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Dây quấn thứ cấp máy biến áp được nối với tải, còn dây quấn roto động cơ ở chế độ làm việc bình thường được để hở mạch.",
    distractors: [
      "Từ trường trong máy biến áp đứng yên còn từ trường động cơ là từ trường quay.",
      "Dây quấn thứ cấp máy biến áp đứng yên còn dây quấn roto động cơ thì quay. Vì thế tần số dòng điện thứ cấp máy biến áp bằng tần số dòng điện sơ cấp, còn tần số dòng điện roto khác tần số dòng điện stato.",
      "Mạch từ của máy biến áp thuần túy là vật liệu sắt từ, còn mạch từ của động cơ có khe hở không khí giữa stato và roto nên động cơ cần dòng từ hóa lớn hơn và có hệ số công suất $\\cos\\varphi$ thấp hơn máy biến áp.",
      "Về quá trình năng lượng: ở máy biến áp điện năng được chuyển từ sơ cấp sang thứ cấp cung cấp cho tải, còn ở động cơ điện năng nhận vào được chuyển thành cơ năng trên trục động cơ."
    ],
    explanation: "Ở chế độ làm việc bình thường, dây quấn roto của động cơ không đồng bộ phải **nối kín mạch (ngắn mạch)** thì mới có dòng điện cảm ứng $I_2$ sinh mô men quay; nếu để hở mạch thì $I_2 = 0$, động cơ không sinh mô men."
  },
  {
    id: "6.5",
    chapter: 6,
    stem: "Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = 4$, tần số nguồn $f = 50\\,\\text{Hz}$, hệ số trượt của động cơ $s = 0,04$. Đáp án nào **đúng**?",
    correct: "$n_1 = 750\\,\\text{vg/ph};\\quad n = 720\\,\\text{vg/ph}$",
    distractors: [
      "$n_1 = 750\\,\\text{vg/ph};\\quad n = 730\\,\\text{vg/ph}$",
      "$n_1 = 950\\,\\text{vg/ph};\\quad n = 920\\,\\text{vg/ph}$",
      "$n_1 = 950\\,\\text{vg/ph};\\quad n = 930\\,\\text{vg/ph}$"
    ],
    explanation: "- Tốc độ đồng bộ của từ trường quay:\n$$n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times 50}{4} = 750\\,\\text{vg/ph}$$\n- Tốc độ quay của roto:\n$$n = (1 - s)n_1 = (1 - 0,04) \\times 750 = 720\\,\\text{vg/ph}$$"
  },
  {
    id: "6.6",
    chapter: 6,
    stem: "Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = 1$, tần số nguồn $f = 500\\,\\text{Hz}$, hệ số trượt của động cơ $s = 0,05$. Đáp án nào **đúng**?",
    correct: "$n_1 = 30000\\,\\text{vg/ph};\\quad n = 28500\\,\\text{vg/ph}$",
    distractors: [
      "$n_1 = 30000\\,\\text{vg/ph};\\quad n = 29500\\,\\text{vg/ph}$",
      "$n_1 = 3000\\,\\text{vg/ph};\\quad n = 2950\\,\\text{vg/ph}$",
      "$n_1 = 3000\\,\\text{vg/ph};\\quad n = 2850\\,\\text{vg/ph}$"
    ],
    explanation: "- Tốc độ từ trường quay:\n$$n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times 500}{1} = 30000\\,\\text{vg/ph}$$\n- Tốc độ roto:\n$$n = (1 - s)n_1 = (1 - 0,05) \\times 30000 = 28500\\,\\text{vg/ph}$$"
  },
  {
    id: "6.7",
    chapter: 6,
    stem: "Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = 2$, tần số nguồn $f = 1000\\,\\text{Hz}$, hệ số trượt của động cơ $s = 0,03$. Đáp án nào **đúng**?",
    correct: "$n_1 = 30000\\,\\text{vg/ph};\\quad n = 29100\\,\\text{vg/ph}$",
    distractors: [
      "$n_1 = 3000\\,\\text{vg/ph};\\quad n = 29500\\,\\text{vg/ph}$",
      "$n_1 = 30000\\,\\text{vg/ph};\\quad n = 28500\\,\\text{vg/ph}$",
      "$n_1 = 3000\\,\\text{vg/ph};\\quad n = 29100\\,\\text{vg/ph}$"
    ],
    explanation: "- Tốc độ từ trường quay:\n$$n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times 1000}{2} = 30000\\,\\text{vg/ph}$$\n- Tốc độ roto:\n$$n = (1 - s)n_1 = (1 - 0,03) \\times 30000 = 29100\\,\\text{vg/ph}$$"
  },
  {
    id: "6.8",
    chapter: 6,
    stem: "Xác định tốc độ quay của từ trường và tốc độ quay của roto động cơ không đồng bộ ba pha biết số đôi cực từ $p = 12$, tần số nguồn $f = 50\\,\\text{Hz}$, hệ số trượt của động cơ $s = 0,06$. Đáp án nào **đúng**?",
    correct: "$n_1 = 250\\,\\text{vg/ph};\\quad n = 235\\,\\text{vg/ph}$",
    distractors: [
      "$n_1 = 300\\,\\text{vg/ph};\\quad n = 295\\,\\text{vg/ph}$",
      "$n_1 = 300\\,\\text{vg/ph};\\quad n = 285\\,\\text{vg/ph}$",
      "$n_1 = 250\\,\\text{vg/ph};\\quad n = 225\\,\\text{vg/ph}$"
    ],
    explanation: "- Tốc độ từ trường quay:\n$$n_1 = \\dfrac{60f}{p} = \\dfrac{60 \\times 50}{12} = 250\\,\\text{vg/ph}$$\n- Tốc độ roto:\n$$n = (1 - s)n_1 = (1 - 0,06) \\times 250 = 235\\,\\text{vg/ph}$$"
  },
  {
    id: "6.9",
    chapter: 6,
    stem: "Nói về từ trường quay trong động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "So với stato, từ trường quay stato và từ trường quay roto quay không cùng tốc độ.",
    distractors: [
      "Khi động cơ làm việc, từ trường quay trong máy do đồng thời dòng điện stato và roto sinh ra.",
      "Dòng điện stato sinh ra từ trường quay stato, quay so với stato tốc độ $n_1 = 60f/p$.",
      "Dòng điện roto sinh ra từ trường quay roto, quay đối với roto tốc độ $n_2 = s n_1$.",
      "So với stato, từ trường quay stato và từ trường quay roto quay cùng tốc độ. Từ trường tổng hợp của máy sẽ là từ trường quay với tốc độ $n_1$."
    ],
    explanation: "Tốc độ từ trường roto so với stato bằng tốc độ roto cộng tốc độ từ trường roto so với roto: $n + n_2 = (1 - s)n_1 + s n_1 = n_1$. Như vậy **so với stato, hai từ trường quay cùng tốc độ $n_1$**."
  },
  {
    id: "6.10",
    chapter: 6,
    stem: "Hình a) là sơ đồ thay thế một pha động cơ không đồng bộ ba pha còn hình b) là sơ đồ gần đúng tương đương với sơ đồ a). Phát biểu nào dưới đây là **sai**?",
    image: "diagrams/d_6_10.jpg",
    correct: "Công suất tiêu tán trên điện trở $\\dfrac{1-s}{s}r_2'$ chính bằng công suất cơ trên trục động cơ $P_2$.",
    distractors: [
      "Công suất tiêu tán trên điện trở $r_2'$ và $\\dfrac{1-s}{s}r_2'$ chính là công suất điện từ của động cơ $P_{đt}$.",
      "Công suất tiêu tán trên điện trở $r_2'$ đặc trưng cho tổn hao đồng trong dây quấn roto động cơ $\\Delta P_{đ2} = s P_{đt}$.",
      "Công suất tiêu tán trên điện trở $\\dfrac{1-s}{s}r_2'$ chính bằng công suất cơ toàn bộ trên trục động cơ $P_2'$.",
      "Tình trạng ngắn mạch động cơ là khi roto bị kẹt hoặc lúc mở máy $n = 0, s = 1$, $\\dfrac{1-s}{s}r_2' = 0$, dòng roto và stato tăng rất lớn từ $(5 \\div 7)I_{\\text{đm}}$."
    ],
    explanation: "Công suất tiêu tán trên điện trở giả tưởng $\\dfrac{1-s}{s}r_2'$ là **công suất cơ toàn bộ $P_2'$** (bao gồm cả công suất cơ hữu ích trên trục $P_2$ lẫn tổn hao cơ và phụ $\\Delta P_{cơ} + \\Delta P_f$), nên $P_2 = P_2' - \\Delta P_{cơ} - \\Delta P_f \\ne P_2'$."
  },
  {
    id: "6.11",
    chapter: 6,
    stem: "Hình a) là sơ đồ thay thế một pha động cơ không đồng bộ ba pha còn hình b) là sơ đồ gần đúng tương đương với sơ đồ a). Phát biểu nào dưới đây là **sai**?",
    image: "diagrams/d_6_10.jpg",
    correct: "Nếu điện áp đặt vào động cơ không đổi, khi tải của động cơ thay đổi không làm thay đổi tổn hao đồng trong động cơ.",
    distractors: [
      "Trị hiệu dụng dòng điện stato động cơ bằng $I_1 = \\dfrac{U_1}{\\sqrt{\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + (x_1 + x_2')^2}}$.",
      "Dòng điện mở máy của động cơ $I_{mm} = \\dfrac{U_1}{\\sqrt{(r_1 + r_2')^2 + (x_1 + x_2')^2}} = \\dfrac{U_1}{\\sqrt{r_n^2 + x_n^2}}$.",
      "Nếu điện áp đặt vào động cơ không đổi, khi tải của động cơ thay đổi làm thay đổi tổn hao đồng trong động cơ.",
      "Nếu điện áp đặt vào động cơ không đổi, dòng không tải của động cơ không đổi và không phụ thuộc vào tải."
    ],
    explanation: "Khi tải thay đổi thì hệ số trượt $s$ và dòng điện $I_1, I_2'$ thay đổi nên **tổn hao đồng $\\Delta P_{đ1} = 3I_1^2 r_1$ và $\\Delta P_{đ2} = 3(I_2')^2 r_2'$ thay đổi mạnh theo tải**. Chỉ có tổn hao sắt từ và dòng từ hóa $I_0$ là hầu như không đổi."
  },
  {
    id: "6.12",
    chapter: 6,
    stem: "Quan hệ giữa mô men quay và tốc độ động cơ không đồng bộ có dạng:\n$$M = \\dfrac{3p}{s\\omega} \\cdot \\dfrac{U_1^2 r_2'}{\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + (x_1 + x_2')^2} = \\dfrac{3U_1^2 r_2'}{s\\omega_1\\left[\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + x_n^2\\right]}$$\nChú thích nào dưới đây là **sai**?",
    correct: "$U_1$ là điện áp dây đặt vào dây quấn stato.",
    distractors: [
      "$r_1$ và $x_1$ là điện trở và điện kháng một pha dây quấn stato.",
      "$r_2'$ và $x_2'$ là điện trở và điện kháng một pha dây quấn roto quy đổi về stato.",
      "$x_1 + x_2' = x_n$ là điện kháng ngắn mạch của động cơ.",
      "$U_1$ là điện áp pha đặt vào dây quấn stato."
    ],
    explanation: "Trong công thức mô men tính từ sơ đồ thay thế một pha có thừa số $3$ (ba pha), $U_1$ là **điện áp pha** đặt lên một pha dây quấn stato, không phải điện áp dây."
  },
  {
    id: "6.13",
    chapter: 6,
    stem: "Quan hệ giữa mô men quay và tốc độ động cơ không đồng bộ có dạng:\n$$M = \\dfrac{3U_1^2 r_2'}{s\\omega_1\\left[\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + x_n^2\\right]}$$\nChú thích nào dưới đây là **sai**?",
    correct: "$r_1 + r_2' = r_n$ là điện kháng ngắn mạch của động cơ.",
    distractors: [
      "Tốc độ đồng bộ $\\omega_1 = \\dfrac{\\omega}{p} = \\dfrac{2\\pi f_1}{p}\\,(\\text{rad/s})$ hay $n_1 = \\dfrac{60f_1}{p}\\,(\\text{vòng/phút})$.",
      "Độ trượt tới hạn $s_{th} = \\pm \\dfrac{r_2'}{\\sqrt{r_1^2 + (x_1 + x_2')^2}}$.",
      "Mô men tới hạn (mô men cực đại) $M_{\\max} = \\dfrac{3U_1^2}{2\\omega_1\\left(r_1 + \\sqrt{r_1^2 + x_n^2}\\right)}$.",
      "Mô men mở máy $M_{mm} = \\dfrac{3U_1^2 r_2'}{\\omega_1\\left[(r_1 + r_2')^2 + x_n^2\\right]} = \\dfrac{3U_1^2 r_2'}{\\omega_1(r_n^2 + x_n^2)}$."
    ],
    explanation: "$r_1 + r_2' = r_n$ là **điện trở ngắn mạch** của động cơ, không phải điện kháng ngắn mạch ($x_n = x_1 + x_2'$)."
  },
  {
    id: "6.14",
    chapter: 6,
    stem: "Hình a) là sơ đồ thay thế một pha động cơ không đồng bộ ba pha còn hình b) là sơ đồ gần đúng tương đương với sơ đồ a). Chú giải nào dưới đây là **sai**?",
    image: "diagrams/d_6_10.jpg",
    correct: "$x_1 + x_2' = x_n$ là điện trở ngắn mạch của động cơ.",
    distractors: [
      "$r_1$ và $x_1$ là điện trở và điện kháng một pha dây quấn stato.",
      "$r_2'$ và $x_2'$ là điện trở và điện kháng một pha dây quấn roto quy đổi về stato.",
      "$U_1$ là điện áp pha đặt vào dây quấn stato.",
      "$r_1 + r_2' = r_n$ là điện trở ngắn mạch của động cơ."
    ],
    explanation: "$x_1 + x_2' = x_n$ là **điện kháng ngắn mạch**, không phải điện trở ngắn mạch."
  },
  {
    id: "6.15",
    chapter: 6,
    stem: "Hình a) là sơ đồ thay thế một pha động cơ không đồng bộ ba pha còn hình b) là sơ đồ gần đúng tương đương với sơ đồ a). Chú giải nào dưới đây là **sai**?",
    image: "diagrams/d_6_10.jpg",
    correct: "$r_0$ và $x_0$ là điện trở và điện kháng không tải của động cơ: $r_0 = r_2' + r_{th};\\; x_0 = x_2' + x_{th}$.",
    distractors: [
      "$r_1$ và $x_1$ là điện trở và điện kháng một pha dây quấn stato.",
      "$r_2'$ và $x_2'$ là điện trở và điện kháng một pha dây quấn roto quy đổi về stato.",
      "$r_{th}$ và $x_{th}$ là điện trở và điện kháng từ hóa của động cơ.",
      "$r_0$ và $x_0$ là điện trở và điện kháng không tải của động cơ: $r_0 = r_1 + r_{th};\\; x_0 = x_1 + x_{th}$."
    ],
    explanation: "Ở chế độ không tải lý tưởng ($s = 0$), dòng $I_2' = 0$ nên dòng $I_0$ chỉ đi qua nhánh sơ cấp $(r_1, x_1)$ nối tiếp nhánh từ hóa $(r_{th}, x_{th})$: $r_0 = r_1 + r_{th}$ và $x_0 = x_1 + x_{th}$ (không chứa $r_2', x_2'$)."
  },
  {
    id: "6.16",
    chapter: 6,
    stem: "Một động cơ không đồng bộ ba pha có ký hiệu dây quấn nối $Y/\\Delta - 380/220\\,\\text{V}$ làm việc với lưới có $U_d = 220\\,\\text{V}$. Dòng điện dây và mô men mở máy sẽ thay đổi như thế nào khi mở máy ta chuyển dây quấn sang nối $Y$? Đáp án nào **đúng**?",
    correct: "Dòng mở máy giảm $3$ lần, mô men mở máy giảm $3$ lần.",
    distractors: [
      "Dòng mở máy giảm $3$ lần, mô men mở máy giảm $\\sqrt{3}$ lần.",
      "Dòng mở máy giảm $\\sqrt{3}$ lần, mô men mở máy giảm $3$ lần.",
      "Dòng mở máy giảm $3$ lần, mô men mở máy không thay đổi."
    ],
    explanation: "Khi làm việc bình thường với lưới $220\\,\\text{V}$ động cơ đấu $\\Delta$ ($U_f = 220\\,\\text{V}$). Lúc mở máy chuyển sang đấu $Y$ thì điện áp pha giảm $\\sqrt{3}$ lần ($U_{fY} = U_d/\\sqrt{3}$):\n- Dòng dây giảm: $I_{dY} = I_{fY} = \\dfrac{I_{f\\Delta}}{\\sqrt{3}} = \\dfrac{I_{d\\Delta}}{3}$ (giảm **$3$ lần**).\n- Mô men mở máy $M_{mm} \\propto U_f^2 \\Rightarrow$ giảm $(\\sqrt{3})^2 =$ **$3$ lần**."
  },
  {
    id: "6.17",
    chapter: 6,
    stem: "Động cơ không đồng bộ roto lồng sóc được sử dụng rộng rãi trong các ngành công nghiệp và dân dụng vì các lý do dưới đây. Đáp án nào **không hợp lý**?",
    correct: "Hệ số công suất cao và dễ điều chỉnh tốc độ.",
    distractors: [
      "Giá thành rẻ.",
      "Sử dụng tiện lợi.",
      "Sử dụng nguồn điện xoay chiều thông dụng."
    ],
    explanation: "Nhược điểm chính của động cơ không đồng bộ roto lồng sóc chính là **hệ số công suất $\\cos\\varphi$ thấp** (do có khe hở không khí cần dòng từ hóa lớn) và **khó điều chỉnh tốc độ** (muốn điều chỉnh tốt phải dùng biến tần)."
  },
  {
    id: "6.18",
    chapter: 6,
    stem: "Xác định dòng điện định mức của động cơ không đồng bộ ba pha có số liệu: $P_{\\text{đm}} = 20\\,\\text{kW}$; ký hiệu dây quấn nối $Y/\\Delta - 380/220\\,\\text{V}$; $\\cos\\varphi_{\\text{đm}} = 0,88$; $\\eta_{\\text{đm}} = 0,87$; động cơ làm việc với lưới có $U_d = 380\\,\\text{V}$. Đáp án nào **đúng**?",
    correct: "$I_{\\text{đm}} = 39,7\\,\\text{A}$",
    distractors: [
      "$I_{\\text{đm}} = 24,3\\,\\text{A}$",
      "$I_{\\text{đm}} = 45,2\\,\\text{A}$",
      "$I_{\\text{đm}} = 30,3\\,\\text{A}$"
    ],
    explanation: "Công suất điện tiêu thụ từ lưới $P_1 = \\dfrac{P_{\\text{đm}}}{\\eta_{\\text{đm}}} = \\sqrt{3} U_d I_{\\text{đm}} \\cos\\varphi_{\\text{đm}}$, suy ra:\n$$I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,\\cos\\varphi_{\\text{đm}}\\,\\eta_{\\text{đm}}} = \\dfrac{20000}{\\sqrt{3} \\times 380 \\times 0,88 \\times 0,87} \\approx 39,7\\,\\text{A}$$"
  },
  {
    id: "6.19",
    chapter: 6,
    stem: "Xác định hệ số công suất định mức $\\cos\\varphi_{\\text{đm}}$ của động cơ không đồng bộ ba pha có số liệu: $P_{\\text{đm}} = 37\\,\\text{kW}$; $U_{\\text{đm}} = 380/220\\,\\text{V}$; $I_{\\text{đm}} = 72/125\\,\\text{A}$; $\\eta_{\\text{đm}} = 0,89$. Đáp án nào **đúng**?",
    correct: "$\\cos\\varphi_{\\text{đm}} = 0,88$",
    distractors: [
      "$\\cos\\varphi_{\\text{đm}} = 0,72$",
      "$\\cos\\varphi_{\\text{đm}} = 0,78$",
      "$\\cos\\varphi_{\\text{đm}} = 0,65$"
    ],
    explanation: "Chọn cặp $(U_d, I_d) = (380\\,\\text{V}, 72\\,\\text{A})$:\n$$\\cos\\varphi_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,I_d\\,\\eta_{\\text{đm}}} = \\dfrac{37000}{\\sqrt{3} \\times 380 \\times 72 \\times 0,89} \\approx 0,877 \\approx 0,88$$"
  },
  {
    id: "6.20",
    chapter: 6,
    stem: "Một động cơ không đồng bộ roto lồng sóc có $M_{\\text{đm}} = 50\\,\\text{Nm}$, ký hiệu $Y/\\Delta - 380/220\\,\\text{V}$; $M_m/M_{\\text{đm}} = 1,5$. Mô men cản ban đầu trên trục là $M_c = 0,85 M_{\\text{đm}}$. Lưới điện có $U_d = 380\\,\\text{V}$. Trong các phương án mở máy sau, phương án nào **có thể mở máy được**?",
    correct: "Dùng biến áp tự ngẫu với $k_{BA} = 1,3$.",
    distractors: [
      "Dùng cuộn kháng giảm $30\\%$ điện áp.",
      "Dùng đổi nối tam giác sang sao.",
      "Dùng biến áp tự ngẫu với $k_{BA} = 1,5$."
    ],
    explanation: "Điều kiện để mở máy được là $M_{mm}' > M_c = 0,85 M_{\\text{đm}}$:\n- Đổi nối $\\Delta - Y$: lưới $380\\,\\text{V}$ nên bình thường đã đấu $Y$ (không đổi được); vả lại $M_{mm}' = 1,5/3 = 0,5 M_{\\text{đm}} < 0,85 M_{\\text{đm}}$.\n- Cuộn kháng giảm $30\\%$ áp ($U' = 0,7U$): $M_{mm}' = 0,7^2 \\times 1,5 M_{\\text{đm}} = 0,735 M_{\\text{đm}} < 0,85 M_{\\text{đm}}$ (không mở được).\n- BATN $k_{BA} = 1,5$: $M_{mm}' = 1,5 / 1,5^2 = 0,667 M_{\\text{đm}} < 0,85 M_{\\text{đm}}$ (không mở được).\n- **BATN $k_{BA} = 1,3$**: $M_{mm}' = \\dfrac{1,5}{1,3^2} M_{\\text{đm}} \\approx 0,888 M_{\\text{đm}} > 0,85 M_{\\text{đm}}$ (**mở máy được**)."
  },
  {
    id: "6.21",
    chapter: 6,
    stem: "Trong các sơ đồ dưới đây, sơ đồ nào cho phép đảo chiều quay của động cơ?",
    image: "diagrams/d_6_21.jpg",
    correct: "Sơ đồ 1, 2 và 4.",
    distractors: [
      "Chỉ sơ đồ 1.",
      "Chỉ sơ đồ 2 và 3.",
      "Sơ đồ 3."
    ],
    explanation: "Để đảo chiều quay động cơ KĐB 3 pha, cầu dao đảo chiều phải giữ nguyên 1 pha và hoán đổi 2 pha còn lại:\n- **Sơ đồ 1**: giữ nguyên pha giữa, đổi 2 pha ngoài $\\Rightarrow$ đảo chiều được.\n- **Sơ đồ 2**: giữ nguyên pha trái, đổi 2 pha phải $\\Rightarrow$ đảo chiều được.\n- **Sơ đồ 3**: đổi xoay vòng cả 3 pha ($1\\to 2, 2\\to 3, 3\\to 1$) nên thứ tự pha không đổi $\\Rightarrow$ **không đảo chiều được**.\n- **Sơ đồ 4**: dùng cầu dao 2 cực đảo 2 pha phải, pha trái nối thẳng $\\Rightarrow$ đảo chiều được.\nVậy đáp án đúng là **Sơ đồ 1, 2 và 4**."
  },
  {
    id: "6.22",
    chapter: 6,
    stem: "Dòng điện không tải và dòng điện roto của động cơ không đồng bộ ba pha thay đổi như thế nào nếu giảm điện áp đặt vào stato (giả thiết mô men cản không đổi)? Đáp án nào **đúng**?",
    correct: "$I_2$ tăng.",
    distractors: [
      "$I_0$ không thay đổi.",
      "$I_0$ tăng.",
      "$I_2$ không thay đổi."
    ],
    explanation: "Khi giảm điện áp stato $U_1$: từ thông $\\Phi \\propto U_1$ giảm nên dòng từ hóa $I_0$ giảm. Vì mô men tải $M = C_M \\Phi I_2 \\cos\\varphi_2$ không đổi mà $\\Phi$ giảm, nên dòng điện roto **$I_2$ phải tăng** (kéo theo độ trượt $s$ tăng và tốc độ giảm)."
  },
  {
    id: "6.23",
    chapter: 6,
    stem: "Xác định hệ số công suất $\\cos\\varphi_{\\text{đm}}$ của động cơ không đồng bộ ba pha có số liệu định mức: $P_{\\text{đm}} = 40\\,\\text{kW}$; $U_{\\text{đm}} = 380/220\\,\\text{V}$; $I_{\\text{đm}} = 78/135\\,\\text{A}$; $\\eta_{\\text{đm}} = 0,89$. Đáp án nào **đúng**?",
    correct: "$\\cos\\varphi_{\\text{đm}} = 0,88$",
    distractors: [
      "$\\cos\\varphi_{\\text{đm}} = 0,775$",
      "$\\cos\\varphi_{\\text{đm}} = 0,5$",
      "$\\cos\\varphi_{\\text{đm}} = 0,79$"
    ],
    explanation: "Thay cặp $(U_d, I_d) = (380\\,\\text{V}, 78\\,\\text{A})$:\n$$\\cos\\varphi_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,I_d\\,\\eta_{\\text{đm}}} = \\dfrac{40000}{\\sqrt{3} \\times 380 \\times 78 \\times 0,89} \\approx 0,875 \\approx 0,88$$"
  },
  {
    id: "6.24",
    chapter: 6,
    stem: "Trong các hình vẽ dưới đây mô tả mô hình động cơ làm nhiệm vụ nâng hạ tải (sử dụng động cơ không đồng bộ ba pha). Trong hình vẽ chỉ chiều quay của từ trường quay $n_1$, chiều quay của roto $n$ và chiều chuyển động của tải trọng $v$. Hãy xác định chế độ của động cơ trong từng trường hợp. Đáp án nào **sai**?",
    image: "diagrams/d_6_24.jpg",
    correct: "Hình 5: Chế độ máy phát.",
    distractors: [
      "Hình 1: Hãm đấu ngược.",
      "Hình 2: Hãm tái sinh (chế độ máy phát).",
      "Hình 3: Hãm đấu ngược.",
      "Hình 4: Chế độ động cơ."
    ],
    explanation: "Kiểm tra chiều $n$ so với $n_1$ và độ lớn $n$ so với $n_1$:\n- **Hình 1 & 3**: $n$ ngược chiều $n_1$ ($s > 1$) $\\Rightarrow$ **hãm đấu ngược** (đúng).\n- **Hình 2**: $n$ cùng chiều $n_1$ và $n > n_1$ ($s < 0$) $\\Rightarrow$ **hãm tái sinh / máy phát** (đúng).\n- **Hình 4**: $n$ cùng chiều $n_1$ và $n < n_1$ ($0 < s < 1$) $\\Rightarrow$ **chế độ động cơ** (đúng).\n- **Hình 5**: $n$ cùng chiều $n_1$ và $n < n_1$ ($0 < s < 1$) $\\Rightarrow$ đây là **chế độ động cơ** (chủ động hạ tải có lực kéo). Ghi \"Chế độ máy phát\" là **sai**."
  },
  {
    id: "6.25",
    chapter: 6,
    stem: "Hình sau chú giải chiều quay của từ trường quay stato $n_1$, từ trường quay roto $n_2$ và chiều quay roto $n$ của động cơ không đồng bộ ba pha ở các điểm làm việc $1, 2, 3, 4$ và $5$ trên đường đặc tính cơ của động cơ. Cho biết chú giải cho điểm làm việc nào là **sai**?",
    image: "diagrams/d_6_25.jpg",
    correct: "Điểm 5.",
    distractors: [
      "Điểm 1.",
      "Điểm 2.",
      "Điểm 3.",
      "Điểm 4."
    ],
    explanation: "Tại **Điểm 5** (góc phần tư IV: $n < 0, M > 0$, chế độ hãm ngược $s > 1$), từ trường stato quay chiều dương $n_1 > 0$ còn roto quay ngược lại $n < 0$. Để $n + n_2 = n_1$ thì tốc độ từ trường roto đối với roto phải cùng chiều $n_1$ ($n_2 = s n_1 > 0$, ngược chiều $n$). Trên hình, mũi tên $n_2$ tại điểm 5 lại vẽ **ngược chiều $n_1$** (cùng chiều $n$) nên **sai**."
  },
  {
    id: "6.26",
    chapter: 6,
    stem: "Trên hình a) và b) vẽ họ đường đặc tính cơ của động cơ không đồng bộ ba pha roto lồng sóc khi điều chỉnh tốc độ bằng thay đổi tần số. Chú giải nào dưới đây là **sai**?",
    image: "diagrams/d_6_26.jpg",
    correct: "Đối với hình b): $U_1/f_1 = U_2/f_2 = U_3/f_3$.",
    distractors: [
      "Đối với hình a): $f_1 > f_2 > f_3$.",
      "Đối với hình a): $U_1/f_1 = U_2/f_2 = U_3/f_3$.",
      "Đối với hình b): $f_1 > f_2 > f_3$."
    ],
    explanation: "- Ở **hình a)** (vùng $f < f_{\\text{đm}}$), giữ $U/f = \\text{const}$ nên mô men tới hạn $M_{\\max}$ gần như **không đổi** (các đỉnh $M_{\\max}$ thẳng hàng).\n- Ở **hình b)** (vùng $f > f_{\\text{đm}}$), điện áp không tăng quá $U_{\\text{đm}}$ nên giữ **$U = \\text{const}$**, khiến $M_{\\max} \\propto 1/f^2$ giảm nhanh khi tăng tần số ($f_1 > f_2 > f_3$ có $M_{\\max 1} < M_{\\max 2} < M_{\\max 3}$). Do đó chú giải $U/f = \\text{const}$ cho hình b) là **sai**."
  },
  {
    id: "6.27",
    chapter: 6,
    stem: "Đường đặc tính cơ của động cơ không đồng bộ ba pha được xác định qua tốc độ đồng bộ $n_1 = 60f_1/p$, độ trượt tới hạn $s_{th} = \\pm \\dfrac{r_2'}{\\sqrt{r_1^2 + x_n^2}}$, mô men tới hạn $M_{\\max} = \\dfrac{3U_1^2}{2\\omega_1(r_1 + \\sqrt{r_1^2 + x_n^2})}$ và $M_{mm} = \\dfrac{3U_1^2 r_2'}{\\omega_1(r_n^2 + x_n^2)}$. Nói về ảnh hưởng của điện áp nguồn $U_1$ đến đường đặc tính cơ, phát biểu nào dưới đây là **sai**?",
    correct: "Khi $U_1$ giảm thì tốc độ động cơ sẽ tăng nếu mô men cản không đổi.",
    distractors: [
      "Điện áp đặt vào động cơ chỉ có thể thay đổi về phía giảm ($U_1 < U_{1\\text{đm}}$).",
      "Khi $U_1$ giảm thì mô men tới hạn và mô men mở máy giảm nhanh theo bình phương của $U_1$.",
      "Khi $U_1$ giảm thì tốc độ đồng bộ của động cơ không thay đổi.",
      "Khi $U_1$ giảm thì độ trượt tới hạn không thay đổi."
    ],
    explanation: "Khi $U_1$ giảm, đường đặc tính cơ bị thu hẹp lại ($M_{\\max}$ giảm theo $U_1^2$ trong khi $n_1$ và $s_{th}$ không đổi), độ cứng giảm nên với cùng mô men cản $M_c$, độ trượt $s$ tăng và **tốc độ động cơ giảm** (không phải tăng)."
  },
  {
    id: "6.28",
    chapter: 6,
    stem: "Nói về ảnh hưởng của điện trở mạch roto $r_2$ đến đường đặc tính cơ của động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Khi $r_2'$ tăng làm giảm mô men mở máy của động cơ.",
    distractors: [
      "Động cơ không đồng bộ roto lồng sóc (roto ngắn mạch) không thể thay đổi được điện trở mạch roto.",
      "Việc thay đổi điện trở mạch roto chỉ sử dụng với động cơ không đồng bộ roto dây quấn vì mạch roto có thể nối với điện trở ngoài qua hệ vòng trượt – chổi than.",
      "Điện trở mạch roto $r_2$ (do đó là điện trở quy đổi $r_2'$) chỉ có thể thay đổi về phía tăng.",
      "Khi $r_2'$ tăng thì độ trượt tới hạn tăng, còn tốc độ đồng bộ và mô men tới hạn không đổi."
    ],
    explanation: "Khi tăng $r_2'$ bằng điện trở phụ hợp lý ($s_{th}$ tăng tiến gần tới $1$), **mô men mở máy $M_{mm}$ tăng lên** (có thể đạt cực đại bằng $M_{\\max}$ khi $s_{th} = 1$). Do đó khẳng định tăng $r_2'$ làm giảm $M_{mm}$ là **sai**."
  },
  {
    id: "6.29",
    chapter: 6,
    stem: "Nói về ảnh hưởng của điện trở $r_1$, điện kháng $x_1$ ở mạch stato đến đường đặc tính cơ của động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Họ đường đặc tính cơ của động cơ khi $r_1$ (hoặc $x_1$) thay đổi giống như họ đường đặc tính cơ khi $U_1$ thay đổi.",
    distractors: [
      "Điện trở mạch stato $r_1$ hoặc điện kháng $x_1$ mạch stato chỉ thay đổi được về phía tăng (nhờ mắc thêm điện trở hoặc điện kháng vào mạch stato).",
      "Khi tăng $r_1$ (hoặc $x_1$) tốc độ đồng bộ không thay đổi.",
      "Khi tăng $r_1$ (hoặc $x_1$) độ trượt tới hạn và mô men tới hạn đều giảm.",
      "Họ đường đặc tính cơ của động cơ khi $r_1$ (hoặc $x_1$) thay đổi khác với họ đường đặc tính cơ khi điện áp đặt vào động cơ $U_1$ thay đổi."
    ],
    explanation: "Khi thay đổi $U_1$ thì $s_{th}$ **không đổi**, còn khi tăng $r_1$ (hoặc $x_1$) thì cả **$s_{th}$ và $M_{\\max}$ đều giảm** (và giảm không đối xứng ở chế độ động cơ và máy phát nếu tăng $r_1$). Vì vậy hai họ đặc tính cơ này **khác nhau**."
  },
  {
    id: "6.30",
    chapter: 6,
    stem: "Nói về ảnh hưởng của tần số nguồn $f_1$ đến đường đặc tính cơ của động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Khi $f_1$ giảm thì $s_{th}$ và $M_{\\max}$ đều tăng nhưng $M_{\\max}$ tăng mạnh hơn. Vì vậy độ cứng đặc tính cơ giảm khi $f_1$ giảm.",
    distractors: [
      "Khi thay đổi tần số $f_1$ thì tốc độ đồng bộ, độ trượt tới hạn và mô men tới hạn của động cơ đều thay đổi (vì $x = 2\\pi f L$).",
      "Khi $f_1$ giảm thì $s_{th}$ và $M_{\\max}$ đều tăng nhưng $M_{\\max}$ tăng mạnh hơn. Vì vậy độ cứng đặc tính cơ tăng khi $f_1$ giảm.",
      "Để đảm bảo từ thông chính không đổi khi điều chỉnh tần số cần đảm bảo tỷ số $\\dfrac{U_1}{f_1} = \\text{const}$.",
      "Khi đảm bảo $\\dfrac{U_1}{f_1} = \\text{const}$, mô men tới hạn $M_{\\max}$ sẽ giữ không đổi ở vùng $f_1 < f_{1\\text{đm}}$; còn ở vùng $f_1 > f_{1\\text{đm}}$ phải giữ $U_1 = U_{1\\text{đm}}$ nên $M_{\\max}$ giảm tỷ lệ nghịch với bình phương tần số."
    ],
    explanation: "Khi giữ nguyên $U_1$ mà giảm $f_1$: $M_{\\max} \\propto 1/f_1^2$ tăng mạnh hơn $s_{th} \\propto 1/f_1$ nên độ cứng đặc tính cơ $\\beta \\propto M_{\\max}/(\\omega_1 s_{th})$ **tăng lên**, không phải giảm."
  },
  {
    id: "6.31",
    chapter: 6,
    stem: "Nói về vận hành động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp mở máy gián tiếp bằng cách giảm điện áp đặt vào động cơ có thể áp dụng cho trường hợp cần mô men mở máy lớn.",
    distractors: [
      "Đóng điện trực tiếp vào stato của động cơ để mở máy thì thoạt tiên do roto chưa quay, độ trượt $s = 1$ nên dòng điện mở máy lớn $I_{mm} = (5 \\div 7)I_{\\text{đm}}$.",
      "Dòng điện mở máy có giá trị đặc biệt lớn ở các động cơ công suất trung bình và lớn, gây phát nhiệt đốt nóng động cơ, gây xung lực có hại và sụt áp trên đường dây ảnh hưởng các phụ tải khác.",
      "Đối với động cơ công suất nhỏ hoặc công suất nhỏ so với công suất nguồn cấp có thể cho phép mở máy trực tiếp; những trường hợp không mở máy trực tiếp được thì thực hiện mở máy gián tiếp.",
      "Các phương pháp mở máy gián tiếp bằng cách giảm điện áp đặt vào động cơ có nhược điểm là làm giảm mô men mở máy vì mô men tỷ lệ với bình phương điện áp $U_1$."
    ],
    explanation: "Khi giảm điện áp để hạn chế dòng mở máy, mô men mở máy $M_{mm} \\propto U_1^2$ giảm đi rất mạnh. Do đó phương pháp giảm áp **chỉ áp dụng khi mở máy không tải hoặc tải nhẹ**, không dùng khi cần mô men mở máy lớn."
  },
  {
    id: "6.32",
    chapter: 6,
    stem: "Nói về các phương pháp mở máy gián tiếp động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp mở máy bằng điện trở mắc vào mạch roto áp dụng được cho cả động cơ roto lồng sóc và roto dây quấn.",
    distractors: [
      "Phương pháp mở máy bằng điện trở mắc vào mạch roto giúp giảm dòng mở máy và tăng mô men mở máy.",
      "Phương pháp mở máy bằng điện trở hoặc điện kháng mắc nối tiếp vào mạch stato.",
      "Phương pháp mở máy dùng biến áp tự ngẫu.",
      "Phương pháp mở máy nhờ đổi nối tam giác – sao."
    ],
    explanation: "Động cơ **roto lồng sóc** có các thanh dẫn đúc kín ngắn mạch ở hai đầu, không có vòng trượt – chổi than để đưa đầu dây ra ngoài, nên phương pháp thêm điện trở mạch roto **chỉ áp dụng cho động cơ roto dây quấn**."
  },
  {
    id: "6.33",
    chapter: 6,
    stem: "Nói về các phương pháp mở máy gián tiếp động cơ không đồng bộ ba pha, phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp mở máy nhờ đổi nối tam giác – sao chỉ áp dụng được cho động cơ khi làm việc bình thường dây quấn stato đấu sao.",
    distractors: [
      "Phương pháp mở máy bằng điện trở mắc vào mạch roto.",
      "Phương pháp mở máy bằng điện trở hoặc điện kháng mắc nối tiếp vào mạch stato.",
      "Phương pháp mở máy dùng biến áp tự ngẫu.",
      "Phương pháp mở máy nhờ đổi nối tam giác – sao giúp giảm dòng dây và mô men mở máy $3$ lần."
    ],
    explanation: "Phương pháp đổi nối $\\Delta - Y$ chỉ áp dụng cho động cơ mà **lúc làm việc bình thường dây quấn stato đấu tam giác ($\\Delta$)**, lúc khởi động mới chuyển sang đấu sao ($Y$) để giảm điện áp pha xuống $\\sqrt{3}$ lần."
  },
  {
    id: "6.34",
    chapter: 6,
    stem: "Nói về phương pháp điều chỉnh tốc độ động cơ không đồng bộ ba pha bằng thay đổi điện áp nguồn cung cấp cho stato, phát biểu nào dưới đây là **sai**?",
    correct: "Do phạm vi điều chỉnh tốc độ động cơ của phương pháp này lớn nên thực tế phương pháp này được sử dụng nhiều.",
    distractors: [
      "Phương pháp điều chỉnh tốc độ bằng thay đổi điện áp nguồn chỉ cho phép thay đổi về phía giảm áp ($U < U_{\\text{đm}}$) nên chỉ thay đổi tốc độ về phía giảm.",
      "Khi điện áp đặt vào động cơ giảm, mô men tới hạn $M_{\\max}$ giảm mạnh trong khi tốc độ đồng bộ không đổi nên khi điều chỉnh về tốc độ nhỏ thì đặc tính cơ giảm độ cứng và độ ổn định tốc độ kém hơn.",
      "Có thể thay đổi điện áp đặt vào động cơ bằng biến áp tự ngẫu, biến áp có nhiều đầu ra hay bộ điều áp xoay chiều bán dẫn."
    ],
    explanation: "Khi giảm điện áp stato, $n_1$ và $s_{th}$ không đổi còn $M_{\\max}$ giảm nhanh theo $U_1^2$, nên **dải điều chỉnh tốc độ rất hẹp** (chỉ giới hạn trong vùng $0 < s < s_{th}$), tổn hao trượt lớn và ổn định tốc độ kém."
  },
  {
    id: "6.35",
    chapter: 6,
    stem: "Nói về phương pháp điều chỉnh tốc độ động cơ không đồng bộ ba pha bằng thay đổi điện trở phụ mắc ở mạch roto, phát biểu nào dưới đây là **sai**?",
    correct: "Dải điều chỉnh tốc độ theo phương pháp này phụ thuộc vào trị số mô men tải. Mô men tải càng lớn thì dải điều chỉnh càng hẹp và ngược lại.",
    distractors: [
      "Phương pháp này chỉ áp dụng được cho động cơ không đồng bộ roto dây quấn.",
      "Phương pháp này chỉ cho phép điều chỉnh tốc độ về phía giảm.",
      "Dải điều chỉnh tốc độ theo phương pháp này phụ thuộc vào trị số mô men tải. Mô men tải càng nhỏ thì dải điều chỉnh càng hẹp và ngược lại."
    ],
    explanation: "Mọi đặc tính cơ khi thêm $R_p$ vào roto đều đi qua điểm tốc độ không tải lý tưởng $(0, n_1)$. Do đó khi tải càng nhỏ ($M_c \\to 0$), các đường đặc tính càng sát nhau nên **dải điều chỉnh càng hẹp**; ngược lại khi **mô men tải càng lớn thì dải điều chỉnh càng rộng**."
  },
  {
    id: "6.36",
    chapter: 6,
    stem: "Nói về phương pháp điều chỉnh tốc độ động cơ không đồng bộ ba pha bằng thay đổi tần số nguồn cung cấp, phát biểu nào dưới đây là **sai**?",
    correct: "Khi điều chỉnh $f > f_{\\text{đm}}$, việc thay đổi tần số nguồn được thực hiện với việc giữ luật điều chỉnh tần số – điện áp sao cho $\\dfrac{U_1}{f_1} = \\text{const}$.",
    distractors: [
      "Việc điều chỉnh tốc độ động cơ không đồng bộ bằng cách thay đổi tần số thường kéo theo điều chỉnh điện áp hay dòng điện hoặc từ thông của mạch điện stato.",
      "Thay đổi tần số nguồn điện cấp cho động cơ là thay đổi tốc độ không tải lý tưởng và cả mô men tới hạn. Tốc độ càng cao thì tốc độ động cơ càng lớn.",
      "Khi điều chỉnh $f < f_{\\text{đm}}$, việc thay đổi tần số nguồn được thực hiện với việc giữ luật điều chỉnh tần số – điện áp sao cho $\\dfrac{U_1}{f_1} = \\text{const}$."
    ],
    explanation: "Ở vùng $f > f_{\\text{đm}}$, không thể tăng điện áp vượt quá $U_{\\text{đm}}$ (do giới hạn cách điện của dây quấn), nên phải giữ **$U_1 = U_{\\text{đm}} = \\text{const}$** (không giữ $U_1/f_1 = \\text{const}$)."
  },
  {
    id: "6.37",
    chapter: 6,
    stem: "Nói về phương pháp điều chỉnh tốc độ động cơ không đồng bộ ba pha bằng thay đổi số đôi cực từ, phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp này được sử dụng rộng rãi cho cả động cơ roto dây quấn và roto lồng sóc.",
    distractors: [
      "Đây là cách điều chỉnh tốc độ động cơ nhảy cấp.",
      "Động cơ không đồng bộ thay đổi được số đôi cực từ là động cơ được chế tạo đặc biệt để cuộn dây stato có thể thay đổi được cách nối tương ứng với số đôi cực khác nhau.",
      "Do số đôi cực của dây quấn roto cũng phải tương ứng với số đôi cực của dây quấn stato nên khó thực hiện với động cơ roto dây quấn; đối với động cơ roto lồng sóc do có khả năng tự thay đổi số đôi cực theo stato nên phương pháp này được sử dụng chủ yếu cho động cơ roto lồng sóc."
    ],
    explanation: "Phương pháp đổi số đôi cực **chủ yếu chỉ dùng cho động cơ roto lồng sóc** (roto lồng sóc tự cảm ứng theo số đôi cực bất kỳ của stato), hầu như không dùng cho roto dây quấn vì phải đổi nối phức tạp cả dây quấn roto."
  },
  {
    id: "6.38",
    chapter: 6,
    stem: "Đặc tính cơ của động cơ không đồng bộ ba pha khi hãm tái sinh như hình sau. Phát biểu nào dưới đây là **sai**?",
    image: "diagrams/d_6_38.jpg",
    correct: "Hãm tái sinh có thể dùng để hãm dừng hẳn động cơ.",
    distractors: [
      "Khi tốc độ động cơ vượt quá tốc độ đồng bộ $n_1$ thì nó làm việc ở chế độ hãm tái sinh. Lúc này động cơ trở thành máy phát điện trả điện năng về lưới và tạo ra mô men hãm ngược chiều quay.",
      "Vì tốc độ lúc hãm lớn ($n > n_1$) nên hãm tái sinh không dùng để hãm dừng mà chỉ dùng trong trường hợp hãm ghìm.",
      "Do lúc hãm tái sinh $n > n_1$ nên đoạn đặc tính hãm tái sinh $AK'H$ nằm ở góc phần tư thứ II với độ trượt $s < 0$.",
      "Ở chế độ hãm tái sinh, động cơ nhận cơ năng từ hệ truyền động điện đang có để biến thành điện năng trả lại cho lưới và một phần tổn hao dưới dạng nhiệt."
    ],
    explanation: "Hãm tái sinh chỉ xảy ra khi $n > n_1$, ngay khi tốc độ giảm xuống bằng $n_1$ thì mô men hãm bằng $0$. Do đó hãm tái sinh **không thể hãm dừng hẳn động cơ**, chỉ dùng để hãm ghìm (ví dụ hạ tải nặng hoặc giảm tốc khi đổi tần số/số đôi cực)."
  },
  {
    id: "6.39",
    chapter: 6,
    stem: "Phương pháp hãm ngược nhờ thêm điện trở phụ $r_p$ vào mạch roto (hình a, b) cho động cơ roto dây quấn truyền động cơ cấu nâng – hạ tải. Mô tả nào dưới đây là **sai**?",
    image: "diagrams/d_6_39.jpg",
    correct: "Ở chế độ hãm ngược, mô men động cơ sinh ra là mô men cản chuyển động của vật còn mô men tải trọng là mô men gây chuyển động xuống. Động cơ làm việc ở chế độ động cơ.",
    distractors: [
      "Khi K mở ra, động cơ chuyển điểm làm việc từ A trên đường 1 sang B trên đường 2 với cùng tốc độ $n_A$. Vì $M_Đ = M_B < M_c$ nên động cơ giảm tốc độ, vật vẫn được nâng lên chậm dần.",
      "Điểm làm việc dịch từ B xuống D theo đặc tính 2. Tới D thì $n = 0$, do $M_c > M_D$ nên vật tụt xuống, chiều quay đảo lại và động cơ chuyển sang trạng thái hãm ngược.",
      "Đặc tính hãm ngược nằm ở góc phần tư IV. Điểm làm việc dịch từ D tới E; tại E thì $M_Đ = M_E = M_c$, động cơ quay đều hãm ghìm hạ vật với tốc độ $n_E$.",
      "Ở chế độ hãm ngược, mô men động cơ sinh ra là mô men cản chuyển động của vật còn mô men tải trọng là mô men gây chuyển động xuống. Động cơ làm việc ở chế độ máy phát điện."
    ],
    explanation: "Ở chế độ hãm ngược (điểm E thuộc góc phần tư IV, $n < 0, M > 0$), mô men động cơ ngược chiều quay nên động cơ nhận cơ năng từ tải trọng rơi xuống, làm việc ở **chế độ máy phát điện (tiêu thụ trên điện trở)** — không phải chế độ động cơ."
  },
  {
    id: "6.40",
    chapter: 6,
    stem: "Phương pháp hãm ngược nhờ đảo chiều quay (đảo thứ tự 2 trong 3 pha cấp cho stato như hình a, b, c). Mô tả nào dưới đây là **sai**?",
    image: "diagrams/d_6_40.jpg",
    correct: "Về mặt năng lượng, ở chế độ hãm ngược, động cơ không nhận năng lượng từ lưới, cơ năng hệ đang có được biến thành điện năng tiêu hao dưới dạng nhiệt.",
    distractors: [
      "Động cơ chuyển điểm làm việc từ A sang B với cùng tốc độ $n_A$ (do quán tính cơ). Quá trình hãm nối ngược bắt đầu. Đoạn hãm ngược là BD ($M_Đ < 0, n > 0$).",
      "Khi tốc độ động cơ giảm theo đặc tính 2 tới điểm D thì $n = 0$. Lúc này nếu cắt điện thì động cơ sẽ dừng.",
      "Nếu không cắt điện khi $n = 0$, nếu động cơ có $|M_Đ| > |M_c|$ nó sẽ bắt đầu tăng tốc, mở máy quay ngược lại theo đặc tính cơ 2 và làm việc ổn định tại điểm E với tốc độ $n_E$ theo chiều ngược lại.",
      "Về mặt năng lượng, ở chế độ hãm ngược, động cơ vẫn nhận năng lượng từ lưới và biến cơ năng hệ đang có thành điện năng tiêu hao dưới dạng nhiệt."
    ],
    explanation: "Trong hãm ngược, stato vẫn nối với lưới điện xoay chiều nên động cơ **vẫn nhận điện năng từ lưới**, đồng thời nhận thêm cơ năng của hệ đang quay rồi tiêu tán toàn bộ thành nhiệt năng trong mạch roto."
  },
  {
    id: "6.41",
    chapter: 6,
    stem: "Trong thực tế, khi hãm đấu ngược, để tăng cường mô men hãm ban đầu người ta vừa đảo chiều quay của từ trường stato, vừa đưa thêm điện trở phụ vào mạch roto (hình b). Phát biểu nào dưới đây là **sai**?",
    image: "diagrams/d_6_41.jpg",
    correct: "Phương pháp hãm đấu ngược vừa đảo chiều quay của từ trường stato, vừa đưa thêm điện trở phụ vào mạch roto áp dụng được cho cả động cơ không đồng bộ roto dây quấn và roto lồng sóc.",
    distractors: [
      "Phương pháp hãm đấu ngược vừa đảo chiều quay của từ trường stato, vừa đưa thêm điện trở phụ vào mạch roto chỉ áp dụng được cho động cơ không đồng bộ roto dây quấn.",
      "Khi chọn điện trở $r_p$ lớn thì quá trình hãm kết thúc tại điểm D. Động cơ không thể tăng tốc chạy ngược vì $|M_D| < |M_c|$.",
      "Về mặt năng lượng, ở chế độ hãm ngược, động cơ vẫn nhận năng lượng từ lưới và biến cơ năng hệ đang có thành điện năng tiêu hao dưới dạng nhiệt."
    ],
    explanation: "Việc đưa thêm điện trở phụ $r_p$ vào mạch roto **chỉ thực hiện được trên động cơ roto dây quấn** (không áp dụng được cho roto lồng sóc)."
  },
  {
    id: "6.42",
    chapter: 6,
    stem: "Hãm động năng kích từ độc lập động cơ không đồng bộ ba pha roto lồng sóc có sơ đồ nguyên lý như hình a) và đặc tính hãm như hình b). Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_42.jpg",
    correct: "Khi hãm động năng, động cơ làm việc ở chế độ máy phát, động năng của hệ biến thành điện năng tiêu thụ ở mạch stato.",
    distractors: [
      "Để hãm động năng kích từ độc lập một động cơ đang làm việc ở chế độ động cơ, ta phải cắt stato ra khỏi lưới điện xoay chiều (mở tiếp điểm K) rồi cấp vào stato dòng điện một chiều để kích từ (đóng tiếp điểm H).",
      "Do động năng tích lũy, roto tiếp tục quay trong từ trường một chiều và trong cuộn dây roto xuất hiện dòng cảm ứng. Lực từ trường tác dụng vào dòng điện cảm ứng tạo ra mô men hãm và roto quay chậm dần.",
      "Khi hãm động năng, động cơ làm việc ở chế độ máy phát, động năng của hệ biến thành điện năng tiêu thụ ở mạch roto."
    ],
    explanation: "Khi hãm động năng động cơ KĐB, stato được cấp dòng một chiều tạo từ trường đứng yên, còn dòng cảm ứng chạy kín trong dây quấn roto nên động năng của hệ chuyển hóa thành điện năng **tiêu thụ thành nhiệt ở mạch roto** (không phải mạch stato)."
  },
  {
    id: "6.43",
    chapter: 6,
    stem: "Hãm động năng kích từ độc lập động cơ không đồng bộ ba pha roto dây quấn có sơ đồ nguyên lý như hình a) và đặc tính hãm như hình b). Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_43.jpg",
    correct: "Đường 2 có dòng kích từ lớn hơn đường 1 ($I_{kt2} > I_{kt1}$).",
    distractors: [
      "Điện trở mạch roto và dòng kích từ cấp cho mạch stato lúc hãm động năng có ảnh hưởng đến đặc tính cơ khi hãm.",
      "Các đặc tính cơ 1 và 2 trong hình b) có cùng một điện trở hãm nhưng có $I_{kt}$ khác nhau.",
      "Đường 2 có dòng kích từ nhỏ hơn đường 1 ($I_{kt2} < I_{kt1}$)."
    ],
    explanation: "Khi giữ nguyên điện trở hãm $R_h$ mà tăng dòng kích từ $I_{kt}$, mô men hãm cực đại $|M_{th}|$ tăng tỷ lệ với $I_{kt}^2$ (đường đặc tính vươn rộng ra xa trục tung hơn). Trên hình b), đường 1 có $|M_{th1}| > |M_{th2}|$ nên $I_{kt1} > I_{kt2}$ (hay $I_{kt2} < I_{kt1}$). Do đó nói $I_{kt2} > I_{kt1}$ là **sai**."
  },
  {
    id: "6.44",
    chapter: 6,
    stem: "Hãm động năng kích từ độc lập động cơ không đồng bộ ba pha roto dây quấn có sơ đồ nguyên lý như hình a) và đặc tính hãm như hình b). Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_44.jpg",
    correct: "Đường 3 có điện trở hãm lớn hơn đường 4 ($R_{h3} > R_{h4}$).",
    distractors: [
      "Điện trở mạch roto và dòng kích từ cấp cho mạch stato lúc hãm động năng có ảnh hưởng đến đặc tính cơ khi hãm.",
      "Các đặc tính cơ 3 và 4 trong hình b) có cùng một dòng kích từ nhưng có điện trở hãm khác nhau.",
      "Đường 3 có điện trở hãm nhỏ hơn đường 4 ($R_{h3} < R_{h4}$)."
    ],
    explanation: "Khi giữ nguyên $I_{kt}$ mà tăng điện trở hãm $R_h$ trong mạch roto, mô men hãm cực đại không đổi nhưng tốc độ tương đối tới hạn $|\\nu_{th}| \\propto R_h$ tăng lên (đỉnh mô men dịch lên cao hơn). Trên hình b), đỉnh của đường 3 nằm **thấp hơn** đường 4 nên $R_{h3} < R_{h4}$. Viết $R_{h3} > R_{h4}$ là **sai**."
  },
  {
    id: "6.45",
    chapter: 6,
    stem: "Hình dưới đây là một số sơ đồ mở máy động cơ không đồng bộ ba pha. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_45.jpg",
    correct: "Sơ đồ hình 4 chỉ áp dụng cho động cơ roto dây quấn.",
    distractors: [
      "Sơ đồ hình 1: Mở máy dùng cuộn kháng.",
      "Sơ đồ hình 2: Mở máy mắc thêm điện trở phụ vào mạch roto.",
      "Sơ đồ hình 3: Mở máy dùng biến áp tự ngẫu.",
      "Sơ đồ hình 4: Mở máy đổi nối tam giác – sao."
    ],
    explanation: "Sơ đồ hình 4 là **mở máy đổi nối $\\Delta - Y$** phía stato, dùng phổ biến nhất cho **động cơ roto lồng sóc** (chỉ cần đưa 6 đầu dây stato ra ngoài và lúc chạy định mức đấu $\\Delta$), không phải chỉ dành cho roto dây quấn."
  },
  {
    id: "6.46",
    chapter: 6,
    stem: "Hình dưới đây là một số sơ đồ mở máy động cơ không đồng bộ ba pha. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_6_45.jpg",
    correct: "Sơ đồ hình 4 chỉ áp dụng được khi ở trạng thái bình thường, dây quấn stato động cơ được đấu sao.",
    distractors: [
      "Sơ đồ hình 1, 3 và 4 tuy giảm được dòng điện mở máy nhưng đều có nhược điểm là làm giảm mô men mở máy.",
      "Sơ đồ hình 2 chỉ áp dụng được cho động cơ roto dây quấn.",
      "Sơ đồ hình 4 dòng mở máy giảm được $3$ lần nhưng mô men mở máy cũng giảm đi $3$ lần.",
      "Sơ đồ hình 4 chỉ áp dụng được khi ở trạng thái bình thường, dây quấn stato động cơ được đấu tam giác."
    ],
    explanation: "Đổi nối $\\Delta - Y$ (hình 4) đòi hỏi ở trạng thái làm việc bình thường dây quấn stato phải được **đấu tam giác ($\\Delta$)**, để khi mở máy có thể chuyển sang đấu sao ($Y$) giảm điện áp pha."
  },
  {
    id: "6.47",
    chapter: 6,
    stem: "Sơ đồ nào trong các sơ đồ khởi động động cơ không đồng bộ sau vừa cho phép giảm dòng điện khởi động, đồng thời làm tăng mô men khởi động? Đáp án nào **đúng**?",
    image: "diagrams/d_6_45.jpg",
    correct: "Sơ đồ hình 2.",
    distractors: [
      "Sơ đồ hình 1.",
      "Sơ đồ hình 3.",
      "Sơ đồ hình 4.",
      "Tất cả."
    ],
    explanation: "Các sơ đồ 1 (cuộn kháng), 3 (BATN) và 4 (đổi nối $\\Delta - Y$) đều giảm điện áp stato nên tuy giảm dòng khởi động nhưng đều làm **giảm mô men khởi động**. Chỉ có **Sơ đồ hình 2** (mắc thêm điện trở phụ vào mạch roto dây quấn) mới **vừa giảm dòng khởi động vừa tăng mô men khởi động**."
  },
  {
    id: "6.48",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định sức điện động $E_2$ trong mạch roto của động cơ ở các điểm làm việc $1, 2, 3$ và $4$ trên đường đặc tính cơ nếu khi roto không quay $E_2 = E_{20} = 200\\,\\text{V}$. Đáp án nào **sai**?",
    image: "diagrams/d_6_48.jpg",
    correct: "Điểm 4: $E_2 = 200\\,\\text{V}$",
    distractors: [
      "Điểm 1: $E_2 = 100\\,\\text{V}$",
      "Điểm 2: $E_2 = 300\\,\\text{V}$",
      "Điểm 3: $E_2 = 200\\,\\text{V}$",
      "Điểm 4: $E_2 = 100\\,\\text{V}$"
    ],
    explanation: "Dựa vào lưới ô vuông trên trục $s$ (mỗi ô ứng với $1$ đơn vị độ trượt; trục $M$ nằm tại $s = 1$ cho cả đường liền và đường nét đứt đảo chiều) và công thức $E_2 = |s|\\,E_{20}$:\n- Điểm 1 (đường liền, $s = 0,5$): $E_2 = 0,5 \\times 200 = 100\\,\\text{V}$.\n- Điểm 2 (đường nét đứt, $s = 1,5$): $E_2 = 1,5 \\times 200 = 300\\,\\text{V}$.\n- Điểm 3 (đường liền trên trục $M$, $s = 1$): $E_2 = 1 \\times 200 = 200\\,\\text{V}$.\n- **Điểm 4** (đường nét đứt, giữa $s = 0$ và $s = -1$, tức $|s| = 0,5$): $E_2 = 0,5 \\times 200 = 100\\,\\text{V}$. Do đó ghi $E_2 = 200\\,\\text{V}$ là **sai**."
  },
  {
    id: "6.49",
    chapter: 6,
    stem: "Đối với động cơ ba pha không đồng bộ roto dây quấn, thông số nào trong các thông số sau **không phụ thuộc** vào điện trở mắc thêm vào mạch roto? Chọn đáp án **đúng**:",
    correct: "Mô men tới hạn $M_{\\max}$.",
    distractors: [
      "Độ trượt tới hạn $s_{th}$.",
      "Dòng mở máy stato $I_{1mm}$.",
      "Dòng mở máy roto $I_{2mm}$.",
      "Mô men mở máy $M_{mm}$."
    ],
    explanation: "Công thức mô men tới hạn $M_{\\max} = \\dfrac{3U_1^2}{2\\omega_1\\left(r_1 + \\sqrt{r_1^2 + x_n^2}\\right)}$ hoàn toàn **không chứa $r_2'$**, nên khi thêm điện trở phụ vào mạch roto thì $M_{\\max}$ **không thay đổi** (trong khi $s_{th}, I_{1mm}, I_{2mm}, M_{mm}$ đều thay đổi)."
  },
  {
    id: "6.50",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định tần số dòng điện trong mạch roto của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ nếu tần số dòng điện stato $f_1 = 50\\,\\text{Hz}$. Đáp án nào **sai**?",
    image: "diagrams/d_6_50.jpg",
    correct: "Điểm d: $f_2 = 75\\,\\text{Hz}$",
    distractors: [
      "Điểm a: $f_2 = 0\\,\\text{Hz}$",
      "Điểm b: $f_2 = 75\\,\\text{Hz}$",
      "Điểm c: $f_2 = 150\\,\\text{Hz}$",
      "Điểm e: $f_2 = 25\\,\\text{Hz}$"
    ],
    explanation: "Áp dụng $f_2 = |s|\\,f_1$ với lưới độ trượt ghi trên hình (cột phải cho đường nét liền, cột trái cho đường nét đứt):\n- Điểm $a$ (nét liền, $s = 0$): $f_2 = 0\\,\\text{Hz}$.\n- Điểm $b$ (nét liền, $s = 1,5$): $f_2 = 1,5 \\times 50 = 75\\,\\text{Hz}$.\n- Điểm $c$ (nét liền, $s = 3$): $f_2 = 3 \\times 50 = 150\\,\\text{Hz}$.\n- **Điểm $d$** (nét đứt, nằm giữa $s = 1$ và $s = 0$ nên $s = 0,5$): $f_2 = 0,5 \\times 50 = 25\\,\\text{Hz} \\ne 75\\,\\text{Hz}$ (**sai**).\n- Điểm $e$ (nét đứt, $s = -0,5$): $f_2 = 0,5 \\times 50 = 25\\,\\text{Hz}$."
  },
  {
    id: "6.51",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định sức điện động $E_2$ trong mạch roto của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ nếu khi roto không quay $E_2 = E_{20} = 200\\,\\text{V}$. Đáp án nào **sai**?",
    image: "diagrams/d_6_50.jpg",
    correct: "Điểm d: $E_2 = 300\\,\\text{V}$",
    distractors: [
      "Điểm a: $E_2 = 0\\,\\text{V}$",
      "Điểm b: $E_2 = 300\\,\\text{V}$",
      "Điểm c: $E_2 = 600\\,\\text{V}$",
      "Điểm e: $E_2 = 100\\,\\text{V}$"
    ],
    explanation: "Áp dụng $E_2 = |s|\\,E_{20}$ với $E_{20} = 200\\,\\text{V}$:\n- Điểm $a$ ($s = 0$): $E_2 = 0\\,\\text{V}$.\n- Điểm $b$ ($s = 1,5$): $E_2 = 300\\,\\text{V}$.\n- Điểm $c$ ($s = 3$): $E_2 = 600\\,\\text{V}$.\n- **Điểm $d$** (nét đứt, $s = 0,5$): $E_2 = 0,5 \\times 200 = 100\\,\\text{V} \\ne 300\\,\\text{V}$ (**sai**).\n- Điểm $e$ (nét đứt, $s = -0,5$): $E_2 = 100\\,\\text{V}$."
  },
  {
    id: "6.52",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định sức điện động $E_2$ trong mạch roto của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ nếu khi roto không quay $E_2 = E_{20} = 200\\,\\text{V}$. Đáp án nào **sai**?",
    image: "diagrams/d_6_52.jpg",
    correct: "Điểm b: $E_2 = 300\\,\\text{V}$",
    distractors: [
      "Điểm a: $E_2 = 200\\,\\text{V}$",
      "Điểm c: $E_2 = 600\\,\\text{V}$",
      "Điểm d: $E_2 = 100\\,\\text{V}$",
      "Điểm e: $E_2 = 100\\,\\text{V}$"
    ],
    explanation: "Đọc độ trượt $|s|$ tại từng điểm và tính $E_2 = |s|\\,E_{20}$ ($E_{20} = 200\\,\\text{V}$):\n- Điểm $a$ (nét liền, $s = -1$): $E_2 = 200\\,\\text{V}$.\n- **Điểm $b$** (nét liền, nằm giữa $s = 0$ và $s = 1$ nên $s = 0,5$): $E_2 = 0,5 \\times 200 = 100\\,\\text{V} \\ne 300\\,\\text{V}$ (**sai**).\n- Điểm $c$ (nét liền, $s = 3$): $E_2 = 600\\,\\text{V}$.\n- Điểm $d$ (nét đứt, $s = 0,5$): $E_2 = 100\\,\\text{V}$.\n- Điểm $e$ (nét đứt, $s = -0,5$): $E_2 = 100\\,\\text{V}$."
  },
  {
    id: "6.53",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định tần số dòng điện trong mạch roto của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ nếu tần số dòng điện stato $f_1 = 50\\,\\text{Hz}$. Đáp án nào **sai**?",
    image: "diagrams/d_6_53.jpg",
    correct: "Điểm e: $f_2 = 25\\,\\text{Hz}$",
    distractors: [
      "Điểm a: $f_2 = 50\\,\\text{Hz}$",
      "Điểm b: $f_2 = 25\\,\\text{Hz}$",
      "Điểm c: $f_2 = 150\\,\\text{Hz}$",
      "Điểm d: $f_2 = 25\\,\\text{Hz}$"
    ],
    explanation: "Áp dụng $f_2 = |s|\\,f_1$ với $f_1 = 50\\,\\text{Hz}$:\n- Điểm $a$ (nét liền, $s = -1$): $f_2 = 50\\,\\text{Hz}$.\n- Điểm $b$ (nét liền, $s = 0,5$): $f_2 = 25\\,\\text{Hz}$.\n- Điểm $c$ (nét liền, $s = 3$): $f_2 = 150\\,\\text{Hz}$.\n- Điểm $d$ (nét đứt, $s = 0,5$): $f_2 = 25\\,\\text{Hz}$.\n- **Điểm $e$** (nét đứt, nằm giữa $s = 1$ và $s = 2$ nên $s = 1,5$): $f_2 = 1,5 \\times 50 = 75\\,\\text{Hz} \\ne 25\\,\\text{Hz}$ (**sai**)."
  },
  {
    id: "6.54",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định độ trượt của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ. Đáp án nào **sai**?",
    image: "diagrams/d_6_54.jpg",
    correct: "Điểm e: $s = 2,5$",
    distractors: [
      "Điểm a: $s = 0$",
      "Điểm b: $s = 0,5$",
      "Điểm c: $s = 3$",
      "Điểm d: $s = 0,5$"
    ],
    explanation: "Đọc độ trượt từng điểm theo thang lưới (đường nét liền: $s$ tăng từ $-1$ trên cùng xuống $3$ dưới cùng; đường nét đứt ngược chiều quay: $s$ giảm từ $3$ trên cùng xuống $-1$ dưới cùng):\n- $a: s = 0$, $b: s = 0,5$, $c: s = 3$, $d: s = 0,5$ (đều đúng).\n- **Điểm $e$** nằm trên đường nét đứt, dưới vạch $s = 0$ nửa ô nên **$s = -0,5$** (ghi $s = 2,5$ là **sai**)."
  },
  {
    id: "6.55",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định độ trượt của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ. Đáp án nào **sai**?",
    image: "diagrams/d_6_55.jpg",
    correct: "Điểm d: $s = 0,5$",
    distractors: [
      "Điểm a: $s = -1$",
      "Điểm b: $s = 1$",
      "Điểm c: $s = 0$",
      "Điểm e: $s = -1$"
    ],
    explanation: "Kiểm tra từng điểm trên hình:\n- $a$ (nét liền, trên cùng): $s = -1$.\n- $b$ (nét liền, trên trục $M$): $s = 1$.\n- $c$ (nét đứt, tại vạch không tải lý tưởng $n = -n_1$): $s = 0$.\n- $e$ (nét đứt, dưới cùng): $s = -1$.\n- **Điểm $d$** (nét đứt, phía trên trục $M$ nửa ô, giữa $s = 1$ và $s = 2$) nên **$s = 1,5$** (ghi $s = 0,5$ là **sai**)."
  },
  {
    id: "6.56",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định độ trượt của động cơ ở các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ. Đáp án nào **sai**?",
    image: "diagrams/d_6_56.jpg",
    correct: "Điểm d: $s = -1$",
    distractors: [
      "Điểm a: $s = 0,5$",
      "Điểm b: $s = 1$",
      "Điểm c: $s = 3$",
      "Điểm e: $s = -1$"
    ],
    explanation: "Đọc trên thang độ trượt:\n- $a$ (nét liền): $s = 0,5$; $b$ (nét liền): $s = 1$; $c$ (nét liền): $s = 3$; $e$ (nét đứt): $s = -1$ (đều đúng).\n- **Điểm $d$** nằm trên đỉnh trên cùng của **đường nét đứt** (vùng hãm ngược $n = 2n_1$ trong khi từ trường quay ngược chiều $-n_1$) nên **$s = 3$** (không phải $s = -1$)."
  },
  {
    id: "6.57",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định chế độ làm việc của động cơ ứng với các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ. Đáp án nào **sai**?",
    image: "diagrams/d_6_57.jpg",
    correct: "Điểm d: Chế độ máy phát.",
    distractors: [
      "Điểm a: Chế độ động cơ.",
      "Điểm b: Chế độ hãm đấu ngược.",
      "Điểm c: Chế độ máy phát.",
      "Điểm e: Chế độ hãm đấu ngược."
    ],
    explanation: "Xét từng điểm trên 2 đường đặc tính tuyến tính hóa (quay thuận qua $n_1$, quay ngược qua $-n_1$):\n- $a$ ($0 < n < n_1, M > 0$): **Động cơ** (quay thuận).\n- $b$ ($n < 0, M > 0$): **Hãm đấu ngược**.\n- $c$ ($n < -n_1, M > 0$ trên đường quay ngược): **Máy phát** (hãm tái sinh).\n- **Điểm $d$** (góc phần tư III: $-n_1 < n < 0, M < 0$, mô men cùng chiều quay): đây là **Chế độ động cơ** (quay ngược), không phải chế độ máy phát.\n- $e$ ($n > 0, M < 0$): **Hãm đấu ngược**."
  },
  {
    id: "6.58",
    chapter: 6,
    stem: "Hình sau là đặc tính cơ của một động cơ không đồng bộ ba pha. Xác định chế độ làm việc của động cơ ứng với các điểm làm việc $a, b, c, d$ và $e$ trên đường đặc tính cơ. Đáp án nào **sai**?",
    image: "diagrams/d_6_58.jpg",
    correct: "Điểm c: Chế độ máy phát.",
    distractors: [
      "Điểm a: Chế độ động cơ.",
      "Điểm b: Chế độ máy phát.",
      "Điểm d: Chế độ máy phát.",
      "Điểm e: Chế độ động cơ."
    ],
    explanation: "Xét từng điểm:\n- $a$ (góc I, $0 < n < n_1$): **Động cơ**.\n- $b$ (góc II, $n > n_1$): **Máy phát** (hãm tái sinh).\n- **Điểm $c$** (góc IV, $n < 0, M > 0$, trên nhánh quay thuận): là **Chế độ hãm đấu ngược**, không phải chế độ máy phát.\n- $d$ (góc IV, $n < -n_1$ trên nhánh quay ngược): **Máy phát** (hãm tái sinh).\n- $e$ (góc III, $-n_1 < n < 0, M < 0$): **Động cơ** (quay ngược)."
  },
  {
    id: "6.59",
    chapter: 6,
    stem: "Trong các biểu thức tính công suất điện từ của động cơ không đồng bộ ba pha dưới đây, biểu thức nào bị viết **sai**?",
    correct: "$P_{đt} = m_1 I_1^2 r_1 + m_2 I_2^2 \\dfrac{r_2}{s}$",
    distractors: [
      "$P_{đt} = M \\omega_1$",
      "$P_{đt} = M \\dfrac{\\omega}{p}$",
      "$P_{đt} = m_2 I_2^2 \\dfrac{r_2}{s}$",
      "$P_{đt} = m_1 (I_2')^2 \\dfrac{r_2'}{s}$"
    ],
    explanation: "Công suất điện từ $P_{đt}$ là công suất truyền qua khe hở không khí sang roto: $P_{đt} = M\\omega_1 = M\\dfrac{\\omega}{p} = m_2 I_2^2 \\dfrac{r_2}{s} = m_1 (I_2')^2 \\dfrac{r_2'}{s}$. Nó **không** bao gồm tổn hao đồng stato $m_1 I_1^2 r_1$."
  },
  {
    id: "6.60",
    chapter: 6,
    stem: "Trong các biểu thức tính công suất cơ toàn bộ trên trục của động cơ không đồng bộ ba pha dưới đây, biểu thức nào bị viết **sai**?",
    correct: "$P_2' = s P_{đt}$",
    distractors: [
      "$P_2' = m_2 I_2^2 \\dfrac{1-s}{s} r_2$",
      "$P_2' = M \\cdot \\omega_2$",
      "$P_2' = m_1 (I_2')^2 \\dfrac{1-s}{s} r_2'$",
      "$P_2' = (1 - s) P_{đt}$"
    ],
    explanation: "Công suất cơ toàn bộ là $P_2' = (1 - s) P_{đt}$, còn $s P_{đt}$ chính là **tổn hao đồng trong dây quấn roto $\\Delta P_{đ2}$**. Vì vậy viết $P_2' = s P_{đt}$ là **sai**."
  },
  {
    id: "6.61",
    chapter: 6,
    stem: "Trong các biểu thức tính tổn hao đồng trong dây quấn roto của động cơ không đồng bộ ba pha dưới đây, biểu thức nào bị viết **sai**?",
    correct: "$\\Delta P_{đ2} = (1 - s) P_{đt}$",
    distractors: [
      "$\\Delta P_{đ2} = m_2 I_2^2 r_2$",
      "$\\Delta P_{đ2} = m_1 (I_2')^2 r_2'$",
      "$\\Delta P_{đ2} = s P_{đt}$"
    ],
    explanation: "Tổn hao đồng trong dây quấn roto là $\\Delta P_{đ2} = m_2 I_2^2 r_2 = m_1 (I_2')^2 r_2' = s P_{đt}$. Còn $(1 - s) P_{đt}$ là công suất cơ toàn bộ $P_2'$."
  },
  {
    id: "6.62",
    chapter: 6,
    stem: "Dòng điện không tải và hệ số công suất định mức của động cơ không đồng bộ ba pha thay đổi như thế nào nếu tăng khe hở không khí giữa stato và roto? Đáp án nào **đúng**?",
    correct: "Hệ số $\\cos\\varphi_{\\text{đm}}$ giảm.",
    distractors: [
      "Dòng $I_0$ không thay đổi.",
      "Dòng $I_0$ giảm.",
      "Hệ số $\\cos\\varphi_{\\text{đm}}$ không thay đổi."
    ],
    explanation: "Khi tăng khe hở không khí giữa stato và roto, từ trở mạch từ tăng mạnh nên cần dòng từ hóa $I_0$ (công suất phản kháng $Q$) lớn hơn để duy trì từ thông chính. Kết quả là dòng không tải $I_0$ **tăng** và **hệ số công suất $\\cos\\varphi_{\\text{đm}}$ giảm**."
  },
  {
    id: "6.63",
    chapter: 6,
    stem: "Đối với động cơ không đồng bộ ba pha, biểu thức nào dưới đây bị viết **sai**?",
    correct: "$E_{20} \\approx 4,44\\,f_2 W_2 k_{dq2} \\Phi_m$",
    distractors: [
      "$E_1 \\approx 4,44\\,f_1 W_1 k_{dq1} \\Phi_m$",
      "$E_{2s} = s E_{20}$",
      "$f_2 = s f_1$",
      "$x_{2s} = s x_2$"
    ],
    explanation: "$E_{20}$ là sức điện động pha roto **khi roto đứng yên** ($n = 0, s = 1$), khi đó tần số dòng roto bằng tần số stato $f_1$, nên đúng phải là $E_{20} \\approx 4,44\\,f_1 W_2 k_{dq2} \\Phi_m$ (còn dùng $f_2$ là cho $E_{2s}$, không phải $E_{20}$)."
  }
];
