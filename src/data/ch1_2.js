// Chương 1 (11 câu: 1.2–1.6, 1.8–1.13) và Chương 2 (24 câu: 2.1–2.24)
export const CH1_2_QUESTIONS = [
  // ==================== CHƯƠNG 1 ====================
  {
    id: "1.2",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Động cơ điện biến điện năng thành cơ năng nên gọi là một loại nguồn điện.",
    distractors: [
      "Mạch điện là một hệ thiết bị điện được nối với nhau bằng các dây dẫn tạo thành các vòng kín trong đó dòng điện có thể chạy qua.",
      "Các phần tử của mạch điện dùng để phát ra điện năng gọi là nguồn điện.",
      "Các phần tử của mạch điện dùng để biến đổi điện năng thành các dạng năng lượng khác gọi là phụ tải điện."
    ],
    explanation: "**Động cơ điện** tiêu thụ điện năng để biến đổi thành cơ năng nên nó là **phụ tải điện**, không phải nguồn điện. Ba phát biểu còn lại đều đúng định nghĩa cơ bản về mạch điện."
  },
  {
    id: "1.3",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Mạch điện đơn giản nhất là mạch không có nút, chỉ có một nhánh và có hai vòng.",
    distractors: [
      "Mạch điện được cấu thành từ 3 yếu tố cơ bản là nhánh, nút và vòng.",
      "Nhánh là một đoạn mạch gồm các phần tử ghép nối tiếp nhau, trong đó có cùng một dòng điện chạy từ đầu này đến đầu kia.",
      "Nút là điểm gặp nhau của từ ba nhánh trở lên.",
      "Vòng là lối đi khép kín qua các nhánh."
    ],
    explanation: "Mạch điện đơn giản nhất là mạch không có nút, chỉ có một nhánh khép kín và chỉ có **một vòng** duy nhất (không phải hai vòng)."
  },
  {
    id: "1.4",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Trên một nhánh chiều dương quy ước của dòng điện không được chọn tùy ý.",
    distractors: [
      "Đặc trưng cho quá trình năng lượng trong một nhánh hoặc một phần tử mạch là hai đại lượng: dòng điện $i$ và điện áp $u$.",
      "Chiều dòng điện quy ước là chiều chuyển động của điện tích dương trong điện trường.",
      "Trên một nhánh chiều dương quy ước của dòng điện được chọn tùy ý."
    ],
    explanation: "Khi giải mạch điện, chiều dương quy ước của dòng điện trên mỗi nhánh hoàn toàn **được chọn tùy ý** (nếu tính ra $i > 0$ thì chiều thực trùng chiều chọn, nếu $i < 0$ thì ngược lại)."
  },
  {
    id: "1.5",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Trên một nhánh chiều dương quy ước của dòng và điện áp không được chọn trùng nhau.",
    distractors: [
      "Hiệu điện thế (hiệu thế) giữa hai điểm gọi là điện áp.",
      "Trên một nhánh chiều dương quy ước của dòng và điện áp thường chọn trùng nhau.",
      "Trên một nhánh chiều dương quy ước của dòng và điện áp có thể chọn không trùng nhau."
    ],
    explanation: "Trên một nhánh, chiều dương quy ước của dòng và áp thường được chọn **trùng nhau** (quy ước thụ động), và cũng có thể chọn ngược nhau tùy bài toán. Do đó nói \"không được chọn trùng nhau\" là **sai**."
  },
  {
    id: "1.6",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Nếu chiều dương của dòng và áp chọn ngược nhau, khi có $p > 0$ nhánh tiếp nhận năng lượng, khi $p < 0$ nhánh phát ra năng lượng.",
    distractors: [
      "Nếu trên một đoạn mạch có dòng $i$, điện áp $u$ (chiều dương trùng nhau) thì công suất tức thời mà đoạn mạch tiếp nhận bằng $p = ui$.",
      "Nếu chiều dương của dòng điện và điện áp chọn trùng nhau, khi có $p > 0$ nhánh tiếp nhận năng lượng, khi $p < 0$ nhánh phát ra năng lượng.",
      "Trong hệ SI, dòng điện được đo bằng Ampe (A), điện áp đo bằng Vôn (V), công suất đo bằng Watt (W)."
    ],
    explanation: "Khi chiều dương của dòng $i$ và áp $u$ chọn **ngược nhau**, công suất tức thời $p = ui > 0$ nghĩa là nhánh đang **phát ra** năng lượng, còn $p < 0$ là nhánh đang **tiếp nhận** năng lượng (ngược lại với trường hợp chọn trùng chiều)."
  },
  {
    id: "1.8",
    chapter: 1,
    stem: "Trong các biểu thức sau đây viết cho phần tử điện trở $r$ (hay điện dẫn $g$), biểu thức nào **sai**?",
    correct: "$r = \\dfrac{i}{u}$",
    distractors: [
      "$u = r \\cdot i$",
      "$i = g \\cdot u$",
      "$p = r i^2$",
      "$p = g u^2$"
    ],
    explanation: "Theo định luật Ôm trên phần tử điện trở: $u = r \\cdot i \\Rightarrow r = \\dfrac{u}{i}$, còn $\\dfrac{i}{u} = g$ là điện dẫn. Do đó viết $r = \\dfrac{i}{u}$ là **sai**."
  },
  {
    id: "1.9",
    chapter: 1,
    stem: "Trong các biểu thức sau đây viết cho phần tử điện cảm $L$, biểu thức nào **sai**?",
    correct: "$L = \\dfrac{i}{\\psi}$",
    distractors: [
      "$i = \\dfrac{1}{L}\\int u\\,dt$",
      "$i = i(0) + \\dfrac{1}{L}\\int_0^t u\\,dt$",
      "$u = L\\dfrac{di}{dt}$"
    ],
    explanation: "Từ thông móc vòng $\\psi = L \\cdot i \\Rightarrow L = \\dfrac{\\psi}{i}$. Viết $L = \\dfrac{i}{\\psi}$ là **sai**."
  },
  {
    id: "1.10",
    chapter: 1,
    stem: "Trong các biểu thức sau đây viết cho phần tử điện dung $C$, biểu thức nào **sai**?",
    correct: "$C = \\dfrac{u}{q}$",
    distractors: [
      "$i = C\\dfrac{du}{dt}$",
      "$u = \\dfrac{1}{C}\\int i\\,dt$",
      "$u = u(0) + \\dfrac{1}{C}\\int_0^t i\\,dt$"
    ],
    explanation: "Điện tích tích trữ trên tụ là $q = C \\cdot u \\Rightarrow C = \\dfrac{q}{u}$. Viết $C = \\dfrac{u}{q}$ là **sai**."
  },
  {
    id: "1.11",
    chapter: 1,
    stem: "Trong các phát biểu dưới đây, phát biểu nào **sai**?",
    correct: "Dòng điện xoay chiều ít được sử dụng nhất là dòng điện hình sin (biến thiên điều hòa theo thời gian).",
    distractors: [
      "Dòng điện một chiều là dòng điện có chiều không thay đổi theo thời gian. Mạch điện có dòng điện một chiều gọi là mạch điện một chiều.",
      "Dòng điện có trị số và chiều không thay đổi theo thời gian gọi là dòng điện không đổi.",
      "Dòng điện xoay chiều là dòng điện có chiều biến đổi theo thời gian. Mạch điện có dòng điện xoay chiều gọi là mạch điện xoay chiều."
    ],
    explanation: "Trong thực tế kỹ thuật và hệ thống điện lực, dòng điện xoay chiều **hình sin** là loại được sử dụng **phổ biến nhất (nhiều nhất)**, không phải ít nhất."
  },
  {
    id: "1.12",
    chapter: 1,
    stem: "Cho mạch điện một chiều như hình vẽ. Xác định $I_1, I_2, U_{ab}, U_{bc}$ và $U_{ac}$. Đáp án nào **sai**?",
    image: "diagrams/d_1_12.jpg",
    correct: "$U_{bc} = 290\\,\\text{V}$",
    distractors: [
      "$I_1 = 10\\,\\text{A}$",
      "$I_2 = -5\\,\\text{A}$",
      "$U_{ab} = 150\\,\\text{V}$",
      "$U_{ac} = 420\\,\\text{V}$"
    ],
    explanation: "Áp dụng định luật Kirchhoff 1 (KCL):\\n- Tại nút $a$: $15 = 5 + I_1 \\Rightarrow I_1 = 10\\,\\text{A}$.\\n- Tại nút $b$: $I_1 + I_2 = 3 + 2 \\Rightarrow I_2 = 5 - 10 = -5\\,\\text{A}$ (dòng thực $5\\,\\text{A}$ đi từ $b \\to c$).\\nÁp dụng KVL cho từng đoạn:\\n- Đoạn $ab$: $U_{ab} = I_1 \\cdot 20 - 50 = 10\\cdot 20 - 50 = 150\\,\\text{V}$.\\n- Đoạn $bc$: $U_{bc} = -I_2 \\cdot 40 + 70 = 5\\cdot 40 + 70 = \\mathbf{270\\,\\text{V}} \\neq 290\\,\\text{V}$.\\n- $U_{ac} = U_{ab} + U_{bc} = 150 + 270 = 420\\,\\text{V}$.\\nVậy **$U_{bc} = 290\\,\\text{V}$** là đáp án sai."
  },
  {
    id: "1.13",
    chapter: 1,
    stem: "Cho mạch điện một chiều như hình vẽ. Xác định $I_1, I_2, U_{ab}, U_{bc}$ và $U_{ac}$. Đáp án nào **sai**?",
    image: "diagrams/d_1_13.jpg",
    correct: "$U_{bc} = 280\\,\\text{V}$",
    distractors: [
      "$I_1 = -5\\,\\text{A}$",
      "$I_2 = -7\\,\\text{A}$",
      "$U_{ab} = 160\\,\\text{V}$",
      "$U_{ac} = 410\\,\\text{V}$"
    ],
    explanation: "Áp dụng KCL:\\n- Tại nút $a$: $10 = 5 - I_1 \\Rightarrow I_1 = -5\\,\\text{A}$ (dòng thực $5\\,\\text{A}$ đi từ $a \\to b$).\\n- Tại nút $b$: $-I_1 + 5 = 3 - I_2 \\Rightarrow 5 + 5 = 3 - I_2 \\Rightarrow I_2 = -7\\,\\text{A}$ (dòng thực $7\\,\\text{A}$ đi từ $b \\to c$).\\nÁp dụng KVL:\\n- $U_{ab} = (-I_1)\\cdot 20 + 60 = 5\\cdot 20 + 60 = 160\\,\\text{V}$.\\n- $U_{bc} = (-I_2)\\cdot 40 - 30 = 7\\cdot 40 - 30 = \\mathbf{250\\,\\text{V}} \\neq 280\\,\\text{V}$.\\n- $U_{ac} = 160 + 250 = 410\\,\\text{V}$.\\nVậy **$U_{bc} = 280\\,\\text{V}$** là đáp án sai."
  },

  // ==================== CHƯƠNG 2 ====================
  {
    id: "2.1",
    chapter: 2,
    stem: "Cho biết phát biểu nào dưới đây là **đúng**? Trong ngôn ngữ kỹ thuật khi nói \"Trị số của dòng và áp hình sin\" ta phải hiểu là:",
    correct: "Đó là trị số hiệu dụng.",
    distractors: [
      "Đó là trị số tức thời.",
      "Đó là trị số biên độ.",
      "Đó là trị số trung bình."
    ],
    explanation: "Trong kỹ thuật điện, khi nói đến trị số (giá trị) của dòng điện hay điện áp xoay chiều hình sin mà không kèm chú thích gì thêm thì mặc định đó là **trị số hiệu dụng** ($I = I_m/\\sqrt{2},\\; U = U_m/\\sqrt{2}$)."
  },
  {
    id: "2.2",
    chapter: 2,
    stem: "Cho biết phát biểu nào dưới đây là **đúng**? Các dụng cụ đo dòng điện và điện áp hình sin đều được thiết kế để chỉ ra:",
    correct: "Trị số hiệu dụng.",
    distractors: [
      "Trị số tức thời.",
      "Trị số biên độ.",
      "Trị số trung bình."
    ],
    explanation: "Ampe kế và vôn kế xoay chiều thông dụng được khắc độ để chỉ thị trực tiếp **trị số hiệu dụng (RMS)** của dòng điện và điện áp hình sin."
  },
  {
    id: "2.3",
    chapter: 2,
    stem: "Cho biết quan hệ biểu diễn phức nào dưới đây **sai**?",
    correct: "$\\dot{U} = U e^{j\\psi_u} = u = \\sqrt{2}U\\sin(\\omega t + \\psi_u)$",
    distractors: [
      "$i = \\sqrt{2}I\\sin(\\omega t + \\psi_i) \\leftrightarrow \\dot{I} = I e^{j\\psi_i}$",
      "$i = I_m\\sin(\\omega t + \\psi_i) \\leftrightarrow \\dot{I}_m = I_m e^{j\\psi_i}$",
      "$\\dot{U} = U e^{j\\psi_u} \\leftrightarrow u = \\sqrt{2}U\\sin(\\omega t + \\psi_u)$"
    ],
    explanation: "Số phức hiệu dụng $\\dot{U} = U e^{j\\psi_u}$ là một hằng số phức, còn $u(t) = \\sqrt{2}U\\sin(\\omega t + \\psi_u)$ là hàm thực theo thời gian. Hai đại lượng này chỉ **tương ứng** ($\\leftrightarrow$), tuyệt đối **không được viết dấu bằng ($=$)**."
  },
  {
    id: "2.4",
    chapter: 2,
    stem: "Cho biết quan hệ phức hóa nào dưới đây **sai**?",
    correct: "$L\\dfrac{di}{dt} = j\\omega L\\dot{I}$",
    distractors: [
      "$i = \\sqrt{2}I\\sin(\\omega t + \\psi_i) \\leftrightarrow \\dot{I} = I e^{j\\psi_i}$",
      "$\\dfrac{di}{dt} \\leftrightarrow j\\omega\\dot{I}$",
      "$\\int i\\,dt \\leftrightarrow \\dfrac{\\dot{I}}{j\\omega}$"
    ],
    explanation: "Tương tự câu 2.3, không thể đặt dấu bằng ($=$) giữa đại lượng tức thời $L\\dfrac{di}{dt}$ và ảnh phức $j\\omega L\\dot{I}$; phải dùng ký hiệu tương ứng ($\\leftrightarrow$)."
  },
  {
    id: "2.5",
    chapter: 2,
    stem: "Cho biết quan hệ chuyển đổi phương trình mạch R-L-C sang dạng phức nào dưới đây **sai**?",
    correct: "$ri + L\\dfrac{di}{dt} + \\dfrac{1}{C}\\int i\\,dt = e \\leftrightarrow r\\dot{I} + j\\omega L\\dot{I} + \\dfrac{j\\dot{I}}{\\omega C} = \\dot{E}$",
    distractors: [
      "$ri + L\\dfrac{di}{dt} + \\dfrac{1}{C}\\int i\\,dt = e \\leftrightarrow r\\dot{I} + j\\omega L\\dot{I} + \\dfrac{\\dot{I}}{j\\omega C} = \\dot{E}$",
      "$ri + L\\dfrac{di}{dt} + \\dfrac{1}{C}\\int i\\,dt = e \\leftrightarrow r\\dot{I} + j\\omega L\\dot{I} - \\dfrac{j\\dot{I}}{\\omega C} = \\dot{E}$",
      "$ri + L\\dfrac{di}{dt} + \\dfrac{1}{C}\\int i\\,dt = e \\leftrightarrow \\dot{I}\\left[r + j\\left(\\omega L - \\dfrac{1}{\\omega C}\\right)\\right] = \\dot{E}$"
    ],
    explanation: "Vì $\\dfrac{1}{j} = -j$ nên $\\dfrac{\\dot{I}}{j\\omega C} = -\\dfrac{j\\dot{I}}{\\omega C}$. Biểu thức viết dấu cộng $+\\dfrac{j\\dot{I}}{\\omega C}$ là **sai dấu**."
  },
  {
    id: "2.6",
    chapter: 2,
    stem: "Cho $u_1 = \\sqrt{2}\\,220\\cos(314t+90^\\circ)$, $u_2 = \\sqrt{2}\\,110\\cos(314t)$, $u_3 = \\sqrt{2}\\,110\\cos(314t-90^\\circ)$. Quan hệ nào dưới đây **sai**?",
    correct: "$\\dot{U} = \\sqrt{2}\\,110\\angle 45^\\circ \\Rightarrow u = \\sqrt{2}\\cdot 2\\cdot 110\\sin(314t + 45^\\circ)$",
    distractors: [
      "$u_1 = \\sqrt{2}\\,220\\cos(314t+90^\\circ) \\leftrightarrow \\dot{U}_1 = 220\\angle 90^\\circ$",
      "$u_2 = \\sqrt{2}\\,110\\cos(314t) \\leftrightarrow \\dot{U}_2 = 110\\angle 0^\\circ$",
      "$u = u_1 + u_2 + u_3 \\leftrightarrow \\dot{U} = \\dot{U}_1 + \\dot{U}_2 + \\dot{U}_3 = \\sqrt{2}\\,110\\angle 45^\\circ$",
      "$u_3 = \\sqrt{2}\\,110\\cos(314t-90^\\circ) \\leftrightarrow \\dot{U}_3 = 110\\angle -90^\\circ$"
    ],
    explanation: "Vì $u_1, u_2, u_3$ đều biểu diễn theo hàm **$\\cos$** nên khi đổi ngược từ $\\dot{U} = \\sqrt{2}\\,110\\angle 45^\\circ$ về miền thời gian phải là $u = \\sqrt{2}\\cdot\\sqrt{2}\\cdot 110\\cos(314t + 45^\\circ) = 220\\cos(314t + 45^\\circ)$. Biểu thức dùng hàm $\\sin$ (và sai hệ số) là **sai**."
  },
  {
    id: "2.7",
    chapter: 2,
    stem: "Xét nhánh thuần trở $R$ giả thiết có dòng $i_r = \\sqrt{2}I_r\\sin(\\omega t + \\psi_{ir})$. Quan hệ nào dưới đây viết **sai**?",
    correct: "$p_r = u_r i_r = 2U_r I_r\\sin^2(\\omega t + \\psi_{ur}) < 0$",
    distractors: [
      "$u_r = r\\cdot i_r = \\sqrt{2}U_r\\sin(\\omega t + \\psi_{ur})$",
      "$U_r = r I_r$ hay $z_r = \\dfrac{U_r}{I_r} = r$",
      "$\\psi_{ur} = \\psi_{ir}$ hay $\\varphi_r = \\psi_{ur} - \\psi_{ir} = 0$",
      "$P_r = \\dfrac{1}{T}\\int_0^T p_r\\,dt = U_r I_r = r I_r^2$"
    ],
    explanation: "Vì $U_r > 0,\\; I_r > 0$ và $\\sin^2(\\omega t + \\psi_{ur}) \\ge 0$ nên công suất tức thời trên điện trở thuần luôn không âm ($p_r \\ge 0$, điện trở chỉ tiêu thụ điện năng). Viết $p_r < 0$ là **sai**."
  },
  {
    id: "2.8",
    chapter: 2,
    stem: "Xét nhánh thuần trở $R = 220\\,\\Omega$ có dòng $i_r = \\sqrt{2}\\cdot 1{,}5\\sin(314t + 25^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?",
    correct: "$u_r = \\sqrt{2}\\cdot 330\\cos(314t + 25^\\circ)\\,\\text{V}$",
    distractors: [
      "$u_r = \\sqrt{2}\\cdot 330\\sin(314t + 25^\\circ)\\,\\text{V}$",
      "$U_r = 330\\,\\text{V};\\; \\psi_{ur} = 25^\\circ$",
      "$P_r = 495\\,\\text{W}$"
    ],
    explanation: "Ta có $U_r = R I_r = 220 \\cdot 1{,}5 = 330\\,\\text{V}$, $\\psi_{ur} = \\psi_{ir} = 25^\\circ$ và $P_r = U_r I_r = 495\\,\\text{W}$. Vì dòng $i_r$ cho dưới dạng hàm **$\\sin$** nên điện áp $u_r$ cũng phải là hàm **$\\sin$**; viết $\\cos$ là **sai**."
  },
  {
    id: "2.9",
    chapter: 2,
    stem: "Xét nhánh thuần trở $R = 25\\,\\Omega$ biết điện áp trên nhánh $u_r = \\sqrt{2}\\cdot 100\\cos(314t + 35^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?",
    correct: "$i_r = \\sqrt{2}\\cdot 4\\sin(314t + 35^\\circ)\\,\\text{A}$",
    distractors: [
      "$I_r = 4\\,\\text{A};\\; \\psi_{ir} = 35^\\circ$",
      "$P_r = 400\\,\\text{W}$",
      "$i_r = \\sqrt{2}\\cdot 4\\cos(314t + 35^\\circ)\\,\\text{A}$"
    ],
    explanation: "$I_r = U_r / R = 100/25 = 4\\,\\text{A}$, $P_r = 100\\cdot 4 = 400\\,\\text{W}$. Do $u_r$ cho dạng hàm **$\\cos$** và điện trở không làm lệch pha nên $i_r$ phải dạng **$\\cos$**; viết $\\sin$ là **sai**."
  },
  {
    id: "2.10",
    chapter: 2,
    stem: "Xét nhánh thuần cảm $L$ giả thiết có dòng $i_L = \\sqrt{2}I_L\\sin(\\omega t + \\psi_{iL})$. Quan hệ nào dưới đây viết **sai**?",
    correct: "$\\psi_{uL} = \\psi_{iL} - 90^\\circ$ hay $\\varphi_L = \\psi_{uL} - \\psi_{iL} = -90^\\circ$",
    distractors: [
      "$u_L = L\\dfrac{di_L}{dt} = \\sqrt{2}\\omega L I_L\\sin(\\omega t + \\psi_{iL} + 90^\\circ) = \\sqrt{2}U_L\\sin(\\omega t + \\psi_{uL})$",
      "$U_L = \\omega L I_L$ hay $z_L = \\dfrac{U_L}{I_L} = \\omega L = x_L$",
      "$\\psi_{uL} = \\psi_{iL} + 90^\\circ$ hay $\\varphi_L = \\psi_{uL} - \\psi_{iL} = 90^\\circ$",
      "$P_L = \\dfrac{1}{T}\\int_0^T p_L\\,dt = 0;\\; Q_L = U_L I_L = x_L I_L^2$"
    ],
    explanation: "Trên nhánh thuần cảm $L$, điện áp **vượt trước** dòng điện một góc $90^\\circ$, tức $\\psi_{uL} = \\psi_{iL} + 90^\\circ$ và $\\varphi_L = +90^\\circ$. Viết $-90^\\circ$ là **sai**."
  },
  {
    id: "2.11",
    chapter: 2,
    stem: "Xét nhánh thuần cảm $L = 0{,}25\\,\\text{H}$ có dòng $i_L = \\sqrt{2}\\cdot 1{,}5\\sin(10^3 t + 65^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?",
    correct: "$u_L = \\sqrt{2}\\cdot 375\\cos(10^3 t + 155^\\circ)\\,\\text{V}$",
    distractors: [
      "$u_L = \\sqrt{2}\\cdot 375\\sin(10^3 t + 155^\\circ)\\,\\text{V}$",
      "$U_L = 375\\,\\text{V};\\; \\psi_{uL} = 155^\\circ$",
      "$P_L = 0;\\; Q_L = 562{,}5\\,\\text{VAr}$"
    ],
    explanation: "$x_L = \\omega L = 10^3\\cdot 0{,}25 = 250\\,\\Omega$; $U_L = 250\\cdot 1{,}5 = 375\\,\\text{V}$; $\\psi_{uL} = 65^\\circ + 90^\\circ = 155^\\circ$; $Q_L = 375\\cdot 1{,}5 = 562{,}5\\,\\text{VAr}$. Do $i_L$ cho dạng $\\sin$ nên $u_L = \\sqrt{2}\\cdot 375\\sin(10^3 t + 155^\\circ)\\,\\text{V}$, viết $\\cos$ là **sai**."
  },
  {
    id: "2.12",
    chapter: 2,
    stem: "Xét nhánh thuần cảm $L = 0{,}2\\,\\text{H}$ có điện áp $u_L = \\sqrt{2}\\cdot 100\\sin(10^3 t + 32^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?",
    correct: "$i_L = \\sqrt{2}\\cdot 0{,}5\\cos(10^3 t - 58^\\circ)\\,\\text{A}$",
    distractors: [
      "$i_L = \\sqrt{2}\\cdot 0{,}5\\sin(10^3 t - 58^\\circ)\\,\\text{A}$",
      "$I_L = 0{,}5\\,\\text{A};\\; \\psi_{iL} = -58^\\circ$",
      "$P_L = 0;\\; Q_L = 50\\,\\text{VAr}$"
    ],
    explanation: "$x_L = 10^3\\cdot 0{,}2 = 200\\,\\Omega$; $I_L = 100/200 = 0{,}5\\,\\text{A}$; $\\psi_{iL} = 32^\\circ - 90^\\circ = -58^\\circ$; $Q_L = 100\\cdot 0{,}5 = 50\\,\\text{VAr}$. Vì $u_L$ dạng $\\sin$ nên $i_L$ phải dạng $\\sin$; viết $\\cos$ là **sai**."
  },
  {
    id: "2.13",
    chapter: 2,
    stem: "Xét nhánh thuần dung $C$ giả thiết có dòng $i_C = \\sqrt{2}I_C\\sin(\\omega t + \\psi_{iC})$. Quan hệ nào dưới đây viết **sai**?",
    correct: "$\\psi_{uC} = \\psi_{iC} + 90^\\circ$ hay $\\varphi_C = \\psi_{uC} - \\psi_{iC} = 90^\\circ$",
    distractors: [
      "$u_C = \\dfrac{1}{C}\\int i_C\\,dt = \\sqrt{2}\\dfrac{I_C}{\\omega C}\\sin(\\omega t + \\psi_{iC} - 90^\\circ) = \\sqrt{2}U_C\\sin(\\omega t + \\psi_{uC})$",
      "$U_C = \\dfrac{I_C}{\\omega C}$ hay $z_C = \\dfrac{U_C}{I_C} = \\dfrac{1}{\\omega C} = x_C$",
      "$\\psi_{uC} = \\psi_{iC} - 90^\\circ$ hay $\\varphi_C = \\psi_{uC} - \\psi_{iC} = -90^\\circ$",
      "$P_C = \\dfrac{1}{T}\\int_0^T p_C\\,dt = 0;\\; Q_C = -U_C I_C = -x_C I_C^2$"
    ],
    explanation: "Trên nhánh thuần dung $C$, điện áp **chậm sau** dòng điện $90^\\circ$, tức $\\psi_{uC} = \\psi_{iC} - 90^\\circ$ và $\\varphi_C = -90^\\circ$. Viết $+90^\\circ$ là **sai**."
  },
  {
    id: "2.14",
    chapter: 2,
    stem: "Xét nhánh thuần dung $C = 10\\,\\mu\\text{F}$ có dòng $i_C = \\sqrt{2}\\cdot 1{,}5\\sin(10^3 t + 26^\\circ)\\,\\text{A}$. Kết quả nào dưới đây **sai**?",
    correct: "$x_C = 100\\,\\Omega;\\; Q_C = 225\\,\\text{VAr}$",
    distractors: [
      "$u_C = \\sqrt{2}\\cdot 150\\sin(10^3 t - 64^\\circ)\\,\\text{V}$",
      "$U_C = 150\\,\\text{V};\\; \\psi_{uC} = -64^\\circ$",
      "$P_C = 0;\\; Q_C = -225\\,\\text{VAr}$"
    ],
    explanation: "$x_C = \\dfrac{1}{10^3\\cdot 10\\cdot 10^{-6}} = 100\\,\\Omega$; $U_C = 100\\cdot 1{,}5 = 150\\,\\text{V}$; $\\psi_{uC} = 26^\\circ - 90^\\circ = -64^\\circ$. Công suất phản kháng của tụ điện mang dấu âm: $Q_C = -U_C I_C = -225\\,\\text{VAr}$. Viết $Q_C = +225\\,\\text{VAr}$ là **sai**."
  },
  {
    id: "2.15",
    chapter: 2,
    stem: "Xét nhánh thuần dung $C = 10\\,\\mu\\text{F}$ biết áp trên nhánh $u_C = \\sqrt{2}\\cdot 220\\cos(10^3 t - 26^\\circ)\\,\\text{V}$. Kết quả nào dưới đây **sai**?",
    correct: "$P_C = 0;\\; Q_C = 484\\,\\text{VAr}$",
    distractors: [
      "$i_C = \\sqrt{2}\\cdot 2{,}2\\cos(10^3 t + 64^\\circ)\\,\\text{A}$",
      "$x_C = 100\\,\\Omega;\\; Q_C = -484\\,\\text{VAr}$",
      "$I_C = 2{,}2\\,\\text{A};\\; \\psi_{iC} = +64^\\circ$"
    ],
    explanation: "$x_C = 100\\,\\Omega$; $I_C = 220/100 = 2{,}2\\,\\text{A}$; $\\psi_{iC} = -26^\\circ + 90^\\circ = +64^\\circ$; $Q_C = -U_C I_C = -220\\cdot 2{,}2 = -484\\,\\text{VAr}$. Viết $Q_C = +484\\,\\text{VAr}$ là **sai**."
  },
  {
    id: "2.16",
    chapter: 2,
    stem: "Xét nhánh nối tiếp R-L-C giả thiết có dòng $i = \\sqrt{2}I\\sin(\\omega t + \\psi_i)$. Quan hệ nào dưới đây viết **sai**?",
    correct: "$u = \\sqrt{2}U\\sin(\\omega t + \\psi_u) = \\sqrt{2}U\\sin(\\omega t + \\psi_i - \\varphi)$",
    distractors: [
      "$x_L = \\omega L = 2\\pi f L;\\; x_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C};\\; x = x_L - x_C$",
      "$z = \\dfrac{U}{I} = \\sqrt{R^2 + \\left(\\omega L - \\dfrac{1}{\\omega C}\\right)^2} = \\sqrt{R^2 + x^2}$",
      "$y = \\dfrac{I}{U} = \\dfrac{1}{z} = \\dfrac{1}{\\sqrt{R^2 + x^2}}$",
      "$\\tan\\varphi = \\dfrac{U_L - U_C}{U_r} = \\dfrac{x_L - x_C}{R} = \\dfrac{x}{R};\\; \\varphi = \\arctan\\dfrac{x}{R}$"
    ],
    explanation: "Theo định nghĩa góc lệch pha $\\varphi = \\psi_u - \\psi_i \\Rightarrow \\psi_u = \\psi_i + \\varphi$. Viết $\\psi_u = \\psi_i - \\varphi$ là **sai dấu**."
  },
  {
    id: "2.17",
    chapter: 2,
    stem: "Đối với nhánh nối tiếp R-L-C với kích thích điều hòa, biểu thức nào sau đây viết **sai**?",
    correct: "$X_C = 2\\pi f C$",
    distractors: [
      "$X_L = 2\\pi f L$",
      "$z = \\sqrt{R^2 + (X_L - X_C)^2}$",
      "$\\cos\\varphi = \\dfrac{R}{z}$",
      "$\\omega = \\dfrac{2\\pi}{T}$"
    ],
    explanation: "Dung kháng của tụ điện là $X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}$, không phải $2\\pi f C$."
  },
  {
    id: "2.18",
    chapter: 2,
    stem: "Cho sơ đồ mạch R-L-C nối tiếp như hình vẽ biết $i = I_m\\sin\\omega t$. Biểu thức nào dưới đây viết **sai**?",
    image: "diagrams/d_2_18.jpg",
    correct: "$U = U_r + U_L + U_C$",
    distractors: [
      "$u = u_r + u_L + u_C$",
      "$u = I_m R\\sin\\omega t + I_m X_L\\sin(\\omega t + \\frac{\\pi}{2}) + I_m X_C\\sin(\\omega t - \\frac{\\pi}{2})$",
      "$U^2 = U_r^2 + (U_L - U_C)^2 = I^2 R^2 + I^2(X_L - X_C)^2$",
      "$I = \\dfrac{U}{z};\\; z = \\sqrt{R^2 + (X_L - X_C)^2}$"
    ],
    explanation: "Các điện áp $u_r, u_L, u_C$ lệch pha nhau nên chỉ được cộng đại số các giá trị **tức thời** ($u = u_r + u_L + u_C$), tuyệt đối **không cộng đại số trị số hiệu dụng** ($U \\neq U_r + U_L + U_C$). Công thức đúng là $U = \\sqrt{U_r^2 + (U_L - U_C)^2}$."
  },
  {
    id: "2.19",
    chapter: 2,
    stem: "Xác định $U_L$ trong sơ đồ mạch điện xoay chiều điều hòa như hình vẽ nếu biết $U = 50\\,\\text{V};\\; U_C = 20\\,\\text{V};\\; U_r = 30\\,\\text{V}$. Đáp án nào **đúng**?",
    image: "diagrams/d_2_19.jpg",
    correct: "$60\\,\\text{V}$",
    distractors: [
      "$90\\,\\text{V}$",
      "$80\\,\\text{V}$",
      "$110\\,\\text{V}$",
      "$50\\,\\text{V}$"
    ],
    explanation: "Mạch nối tiếp C–L–R nên: $U^2 = U_r^2 + (U_L - U_C)^2 \\Rightarrow 50^2 = 30^2 + (U_L - 20)^2 \\Rightarrow |U_L - 20| = \\sqrt{2500 - 900} = 40$. Vì $U_L > 0$ nên $U_L = 20 + 40 = \\mathbf{60\\,\\text{V}}$."
  },
  {
    id: "2.20",
    chapter: 2,
    stem: "Trong mạch điện xoay chiều biết $u = 141\\sin(314t + 80^\\circ)\\,\\text{V};\\; i = 14{,}1\\sin(314t + 20^\\circ)\\,\\text{A}$. Tính công suất tác dụng trong mạch. Đáp án nào **đúng**?",
    correct: "$500\\,\\text{W}$",
    distractors: [
      "$308\\,\\text{W}$",
      "$616\\,\\text{W}$",
      "$1000\\,\\text{W}$",
      "$1236\\,\\text{W}$"
    ],
    explanation: "Ta có $U = \\dfrac{141}{\\sqrt{2}} \\approx 100\\,\\text{V}$, $I = \\dfrac{14{,}1}{\\sqrt{2}} \\approx 10\\,\\text{A}$, góc lệch pha $\\varphi = 80^\\circ - 20^\\circ = 60^\\circ$.\\nCông suất tác dụng: $P = U I \\cos\\varphi = 100 \\cdot 10 \\cdot \\cos 60^\\circ = 1000 \\cdot 0{,}5 = \\mathbf{500\\,\\text{W}}$."
  },
  {
    id: "2.21",
    chapter: 2,
    stem: "Mạch xoay chiều có áp và dòng thay đổi theo quy luật $u = 28{,}2\\sin(618t + 80^\\circ)\\,\\text{V};\\; i = 2{,}82\\sin(618t + 50^\\circ)\\,\\text{A}$. Tính công suất phản kháng trong mạch. Đáp án nào **đúng**?",
    correct: "$20\\,\\text{VAr}$",
    distractors: [
      "$40\\,\\text{VAr}$",
      "$79{,}5\\,\\text{VAr}$",
      "$68\\,\\text{VAr}$",
      "$39{,}75\\,\\text{VAr}$"
    ],
    explanation: "$U = \\dfrac{28{,}2}{\\sqrt{2}} \\approx 20\\,\\text{V}$, $I = \\dfrac{2{,}82}{\\sqrt{2}} \\approx 2\\,\\text{A}$, $\\varphi = 80^\\circ - 50^\\circ = 30^\\circ$.\\nCông suất phản kháng: $Q = U I \\sin\\varphi = 20 \\cdot 2 \\cdot \\sin 30^\\circ = 40 \\cdot 0{,}5 = \\mathbf{20\\,\\text{VAr}}$."
  },
  {
    id: "2.22",
    chapter: 2,
    stem: "Xác định điện kháng điện dung $X_C$ trong sơ đồ mạch điện xoay chiều như hình vẽ nếu $U = 200\\,\\text{V}$; Oátmét chỉ $640\\,\\text{W}$; Ampemet chỉ $4\\,\\text{A}$. Đáp án nào **đúng**?",
    image: "diagrams/d_2_22.jpg",
    correct: "$30\\,\\Omega$",
    distractors: [
      "$20\\,\\Omega$",
      "$50\\,\\Omega$",
      "$40\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    explanation: "Mạch gồm $C$ nối tiếp $R$: \\n- Tổng trở: $Z = \\dfrac{U}{I} = \\dfrac{200}{4} = 50\\,\\Omega$.\\n- Điện trở: $P = I^2 R \\Rightarrow R = \\dfrac{640}{4^2} = 40\\,\\Omega$.\\n- Dung kháng: $X_C = \\sqrt{Z^2 - R^2} = \\sqrt{50^2 - 40^2} = \\mathbf{30\\,\\Omega}$."
  },
  {
    id: "2.23",
    chapter: 2,
    stem: "Xác định công suất tác dụng trong sơ đồ mạch điện xoay chiều như hình vẽ biết $I_1 = 3\\,\\text{A};\\; I_2 = 4\\,\\text{A};\\; I = 5\\,\\text{A};\\; R_1 = R_2 = R = 2\\,\\Omega$. Đáp án nào **đúng**?",
    image: "diagrams/d_2_23.jpg",
    correct: "$100\\,\\text{W}$",
    distractors: [
      "$150\\,\\text{W}$",
      "$288\\,\\text{W}$",
      "$884\\,\\text{W}$",
      "$540\\,\\text{W}$"
    ],
    explanation: "Công suất tác dụng chỉ tiêu tán trên các phần tử điện trở ($L$ và $C$ thuần không tiêu thụ công suất tác dụng):\\n$$P = I_1^2 R_1 + I_2^2 R_2 + I^2 R = 3^2\\cdot 2 + 4^2\\cdot 2 + 5^2\\cdot 2 = 18 + 32 + 50 = \\mathbf{100\\,\\text{W}}$$"
  },
  {
    id: "2.24",
    chapter: 2,
    stem: "Biểu thức nào dưới đây áp dụng cho mạch điện xoay chiều bị viết **sai**?",
    correct: "$Q = U I \\cos\\varphi$",
    distractors: [
      "$S = U \\cdot I$",
      "$P = U I \\cos\\varphi$",
      "$Q = I^2 X$",
      "$S = \\sqrt{P^2 + Q^2}$"
    ],
    explanation: "Công suất phản kháng phải là $Q = U I \\sin\\varphi$ (còn $U I \\cos\\varphi$ là công suất tác dụng $P$)."
  }
];
