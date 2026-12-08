// Chương 8: Máy điện một chiều (40 câu: 8.1–8.40)
export const CH8_QUESTIONS = [
  {
    id: "8.1",
    chapter: 8,
    stem: "Nói về cấu tạo của máy điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Cấu tạo của máy điện một chiều giống hệt cấu tạo của máy điện đồng bộ.",
    distractors: [
      "Phần cảm gồm thân máy, thường làm bằng thép đúc, dùng để dẫn từ và bảo vệ máy. Phía trong có các cực từ chính và cực từ phụ đặt xen kẽ. Dây quấn phần cảm còn gọi là dây quấn kích từ.",
      "Phần ứng gồm lõi thép chế tạo từ các lá thép kỹ thuật điện ghép lại, có rãnh để đặt dây quấn. Dây quấn phần ứng gồm nhiều phần tử, mỗi phần tử gồm một hoặc nhiều vòng dây, hai đầu nối vào hai phiến đổi chiều.",
      "Vành đổi chiều gồm nhiều phiến bằng đồng ghép lại thành một hình trụ tròn, nối chặt ở đầu trục của máy. Giữa các phiến đồng có đặt chất cách điện.",
      "Chổi điện thường làm bằng than graphit hoặc kim loại pha graphit. Trong quá trình làm việc chổi điện đứng yên và tỳ sát lên vành đổi chiều."
    ],
    explanation: "Máy điện một chiều có **phần cảm đứng yên ở stato**, **phần ứng quay ở roto** kèm **vành đổi chiều (cổ góp) – chổi than**; hoàn toàn khác với máy điện đồng bộ (phần ứng đứng yên ở stato, phần cảm quay ở roto và không có cổ góp)."
  },
  {
    id: "8.2",
    chapter: 8,
    stem: "Máy điện một chiều thường được phân loại theo cách kích thích cho cực từ chính. Cách gọi nào dưới đây là **sai**?",
    correct: "Nếu là máy phát điện một chiều thì máy phát kích thích độc lập được gọi là máy phát một chiều tự kích thích.",
    distractors: [
      "Máy điện một chiều kích thích độc lập.",
      "Máy điện một chiều kích thích song song.",
      "Máy điện một chiều kích thích nối tiếp.",
      "Máy điện một chiều kích thích hỗn hợp."
    ],
    explanation: "Máy phát **kích thích độc lập** lấy dòng kích từ từ **nguồn điện bên ngoài**, còn các loại **tự kích thích** (song song, nối tiếp, hỗn hợp) lấy dòng kích từ ngay từ chính phần ứng của máy phát. Do đó gọi kích thích độc lập là tự kích thích là **sai**."
  },
  {
    id: "8.3",
    chapter: 8,
    stem: "Nói về máy phát điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Quá trình năng lượng trong máy phát: Máy phát nhận công suất cơ từ động cơ sơ cấp, bù tổn hao cơ và tổn hao sắt từ, phần còn lại là công suất điện phát ra.",
    distractors: [
      "Quá trình năng lượng trong máy phát: Máy phát nhận công suất cơ từ động cơ sơ cấp, bù tổn hao cơ và tổn hao sắt từ và biến thành năng lượng điện từ với công suất điện từ $P_{đt}$.",
      "Công suất điện từ $P_{đt}$ bù vào tổn hao trên dây quấn phần ứng, tổn hao trong mạch kích thích (đối với máy phát tự kích), phần còn lại là công suất điện phát ra.",
      "Nếu gọi $I$ là dòng điện tải, $I_ư$ là dòng điện phần ứng, $I_{kt}$ là dòng điện kích từ, ta có đối với máy phát kích thích nối tiếp $I = I_ư = I_{kt}$, máy phát kích từ song song $I = I_ư - I_{kt}$."
    ],
    explanation: "Phần còn lại sau khi công suất cơ đầu vào bù tổn hao cơ và tổn hao sắt từ mới là **công suất điện từ $P_{đt}$**; sau đó $P_{đt}$ còn phải trừ tiếp tổn hao đồng trong mạch phần ứng (và mạch kích từ nếu tự kích) thì mới ra công suất điện hữu ích $P_2$ phát ra ngoài."
  },
  {
    id: "8.4",
    chapter: 8,
    stem: "Nói về động cơ điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Quá trình năng lượng trong động cơ: Công suất điện đưa vào bù tổn hao trong mạch phần ứng và tổn hao trong mạch kích thích, phần còn lại là công suất cơ có ích trên trục động cơ.",
    distractors: [
      "Quá trình năng lượng trong động cơ: Công suất điện đưa vào bù tổn hao trong mạch phần ứng và tổn hao trong mạch kích thích, phần còn lại là công suất điện từ $P_{đt}$.",
      "Công suất điện từ $P_{đt}$ bù vào tổn hao sắt từ và tổn hao cơ, phần còn lại là công suất cơ có ích trên trục động cơ.",
      "Nếu gọi $I$ là dòng điện động cơ tiêu thụ từ lưới, $I_ư$ là dòng điện phần ứng, $I_{kt}$ là dòng điện kích từ, ta có đối với động cơ kích từ nối tiếp $I = I_ư = I_{kt}$, động cơ kích từ song song $I = I_ư + I_{kt}$."
    ],
    explanation: "Trong động cơ một chiều, công suất điện đưa vào sau khi trừ tổn hao đồng mạch phần ứng và mạch kích từ sẽ tạo ra **công suất điện từ $P_{đt}$**; sau đó $P_{đt}$ còn phải bù tổn hao sắt từ, tổn hao cơ và tổn hao phụ thì phần còn lại mới là công suất cơ có ích $P_2$ trên trục."
  },
  {
    id: "8.5",
    chapter: 8,
    stem: "Nói về sức điện động phần ứng, công suất điện từ và mô men điện từ của máy điện một chiều, chú thích nào dưới đây là **sai**?",
    correct: "Gọi $U$ là điện áp trên cực phần ứng, $R_{ư\\Sigma}$ là tổng điện trở mạch phần ứng: đối với máy phát điện một chiều có $U = E_ư + I_ư R_{ư\\Sigma}$, đối với động cơ điện một chiều có $U = E_ư - I_ư R_{ư\\Sigma}$.",
    distractors: [
      "Sức điện động phần ứng $E_ư = k_E \\Phi n$, với $\\Phi$ là từ thông của máy, $n$ là tốc độ quay của roto, $k_E = \\dfrac{pN}{60a}$.",
      "Mô men điện từ $M = k_M \\Phi I_ư$, với $\\Phi$ là từ thông của máy, $I_ư$ là dòng điện phần ứng, $k_M = \\dfrac{pN}{2\\pi a}$.",
      "Công suất điện từ của máy điện một chiều $P_{đt} = E_ư I_ư$.",
      "Gọi $U$ là điện áp trên cực phần ứng, $R_{ư\\Sigma}$ là tổng điện trở mạch phần ứng: đối với máy phát điện một chiều có $U = E_ư - I_ư R_{ư\\Sigma}$, đối với động cơ điện một chiều có $U = E_ư + I_ư R_{ư\\Sigma}$."
    ],
    explanation: "- Ở **máy phát**, $E_ư$ là nguồn phát ra dòng $I_ư$ nên điện áp đầu cực bị sụt áp: $U = E_ư - I_ư R_{ư\\Sigma}$.\n- Ở **động cơ**, điện áp lưới $U$ phải thắng sức phản điện động $E_ư$ và sụt áp: $U = E_ư + I_ư R_{ư\\Sigma}$.\nPhát biểu bị đảo ngược dấu là **sai**."
  },
  {
    id: "8.6",
    chapter: 8,
    stem: "Nói về phản ứng phần ứng trong máy điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Để khắc phục hậu quả xấu do phản ứng phần ứng người ta dùng cực từ phụ. Dây quấn cực từ phụ mắc nối tiếp với dây quấn phần ứng và quấn sao cho từ trường của nó cùng chiều với từ trường phần ứng.",
    distractors: [
      "Khi máy điện một chiều chạy không tải, trong máy chỉ có từ trường chính $\\Phi_0$ do cực từ chính gây ra (từ trường phần cảm).",
      "Khi máy điện một chiều có tải, dòng tải trong dây quấn phần ứng sẽ gây ra từ trường phần ứng. Tác dụng của từ trường phần ứng lên từ trường phần cảm gọi là phản ứng phần ứng.",
      "Phản ứng phần ứng làm từ trường trong máy bị biến dạng. Khi tải lớn phản ứng phần ứng làm từ thông của máy giảm.",
      "Để khắc phục hậu quả xấu do phản ứng phần ứng người ta dùng cực từ phụ. Dây quấn cực từ phụ mắc nối tiếp với dây quấn phần ứng và quấn sao cho từ trường của nó ngược chiều với từ trường phần ứng."
    ],
    explanation: "Để triệt tiêu tác dụng xấu của từ trường phần ứng tại vùng đổi chiều, dây quấn cực từ phụ (mắc nối tiếp với phần ứng) phải được quấn sao cho từ trường của nó **ngược chiều với từ trường phần ứng**, không phải cùng chiều."
  },
  {
    id: "8.7",
    chapter: 8,
    stem: "Nói về hiện tượng tia lửa trên cổ góp máy điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Nguyên nhân về cơ làm phát sinh tia lửa trên cổ góp có thể khắc phục bằng cách đặt cực từ phụ xen giữa cực từ chính của máy điện một chiều.",
    distractors: [
      "Khi máy điện làm việc, quá trình đổi chiều thường gây ra tia lửa giữa chổi than và cổ góp.",
      "Nguyên nhân về cơ làm phát sinh tia lửa trên cổ góp là do chổi than không tỳ sát vào cổ góp, do cổ góp không tròn, không nhẵn, do chổi than bị rung, do lực lò xo ép chổi than yếu...",
      "Nguyên nhân về điện làm phát sinh tia lửa trên cổ góp là do khi roto quay, liên tiếp có phần tử chuyển mạch từ mạch nhánh này sang mạch nhánh khác (phần tử đổi chiều).",
      "Trong các phần tử đổi chiều xuất hiện các s.đ.đ do hiện tượng tự cảm, hỗ cảm và từ trường phần ứng; các s.đ.đ này sinh dòng điện chạy quẩn và phóng ra dưới dạng tia lửa khi vành góp chuyển động."
    ],
    explanation: "Đặt **cực từ phụ** xen giữa các cực từ chính dùng để khắc phục **nguyên nhân về điện (điện từ)** gây tia lửa cổ góp (triệt tiêu s.đ.đ phản kháng và từ trường phần ứng ở vùng đổi chiều), **không** khắc phục được các nguyên nhân cơ học (rung, mòn, lệch cổ góp...)."
  },
  {
    id: "8.8",
    chapter: 8,
    stem: "Nói về máy phát điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Đối với máy phát điện một chiều kích thích hỗn hợp, khi hai dây quấn kích từ nối ngược có thể tạo điện áp ra hầu như không đổi.",
    distractors: [
      "Đối với máy phát điện một chiều kích thích song song, nếu nối không đúng dây quấn kích từ máy sẽ không thành lập được điện áp.",
      "Đối với máy phát điện một chiều kích thích độc lập, sự cố ngắn mạch rất nguy hiểm vì làm dòng điện phần ứng tăng lên rất lớn $I_ư = (5 \\div 15)I_{\\text{đm}}$.",
      "Đối với máy phát điện một chiều kích thích song song, sự cố ngắn mạch không nguy hiểm như ở máy phát kích thích độc lập (dòng ngắn mạch không vượt quá $2,5 I_{\\text{đm}}$).",
      "Đối với máy phát điện một chiều kích thích hỗn hợp, khi hai dây quấn kích từ nối thuận có thể tạo điện áp ra hầu như không đổi."
    ],
    explanation: "Ở máy phát kích thích hỗn hợp, muốn điện áp ra hầu như không đổi khi tải tăng thì cuộn kích từ nối tiếp phải **nối thuận (trợ từ)** với cuộn song song để bù lại sụt áp $I_ư R_ư$ và phản ứng phần ứng. Nếu nối ngược (khử từ), điện áp sẽ sụt rất dốc (chỉ dùng cho máy hàn)."
  },
  {
    id: "8.9",
    chapter: 8,
    stem: "Nói về điều kiện làm việc song song của các máy phát điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Để phụ tải phân phối tỷ lệ với công suất định mức của máy phát phải chọn các máy phát làm việc song song có đặc tính ngoài tính theo $\\%$ giữa dòng làm việc và dòng định mức theo điều kiện: máy phát có công suất lớn hơn thì đường đặc tính ngoài có độ dốc lớn hơn.",
    distractors: [
      "Phải đấu cực dương của máy phát vào cực dương của thanh góp, cực âm của máy phát vào cực âm của thanh góp (điều kiện cùng cực tính).",
      "Sức điện động của máy phát phải bằng điện áp của lưới.",
      "Nếu máy phát là loại kích thích hỗn hợp phải nối dây cân bằng.",
      "Để phụ tải phân phối tỷ lệ với công suất định mức của máy phát phải chọn các máy phát làm việc song song có đặc tính ngoài tính theo $\\%$ giữa dòng làm việc và dòng định mức có độ dốc như nhau."
    ],
    explanation: "Để phụ tải chia tỷ lệ đúng với công suất định mức của từng máy phát khi vận hành song song, các máy phát phải có đường đặc tính ngoài (tính theo đơn vị tương đối $\\%$) **có độ dốc như nhau** (trùng nhau), không phải máy lớn dốc hơn."
  },
  {
    id: "8.10",
    chapter: 8,
    stem: "Nói về động cơ điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Động cơ một chiều có cấu tạo đơn giản hơn so với động cơ không đồng bộ ba pha.",
    distractors: [
      "Nếu mở máy trực tiếp, dòng mở máy của động cơ có thể rất lớn $I_{mm} = (20 \\div 30)I_{\\text{đm}}$.",
      "Để hạn chế dòng mở máy có thể dùng biến trở mở máy hoặc giảm điện áp đặt vào phần ứng.",
      "Để điều chỉnh tốc độ động cơ một chiều có thể dùng các phương pháp: thay đổi điện trở mạch phần ứng, thay đổi từ thông (thay đổi dòng kích từ), hoặc thay đổi điện áp đặt vào phần ứng.",
      "Động cơ một chiều có ưu điểm lớn về mặt điều chỉnh tốc độ như: phạm vi điều chỉnh rộng, điều chỉnh liên tục và kinh tế, thiết bị điều chỉnh đơn giản."
    ],
    explanation: "Động cơ một chiều có thêm **vành đổi chiều (cổ góp) và hệ chổi than** nên cấu tạo **phức tạp hơn, giá thành đắt hơn và đòi hỏi bảo dưỡng nhiều hơn** so với động cơ không đồng bộ ba pha."
  },
  {
    id: "8.11",
    chapter: 8,
    stem: "Đặc tính cơ của động cơ một chiều có dạng $n = \\dfrac{U}{k_E \\Phi} - \\dfrac{R_ư}{k_E k_M \\Phi^2} M$. Chú thích nào dưới đây là **sai**?",
    correct: "Động cơ điện một chiều kích thích nối tiếp chỉ được phép làm việc ở chế độ không tải hoặc tải nhỏ.",
    distractors: [
      "Đối với động cơ một chiều kích thích độc lập đặc tính cơ là đường thẳng có độ dốc âm.",
      "Đối với động cơ một chiều kích thích song song, do $U = \\text{const}$ nên $I_{kt} = \\text{const}$, từ thông không đổi nên đặc tính cơ là đường thẳng có độ dốc âm.",
      "Đối với động cơ một chiều kích thích nối tiếp, do $I_ư = I_{kt}$ nên từ thông tỷ lệ với dòng điện phần ứng, đặc tính cơ là đường hypecbol.",
      "Đối với động cơ kích thích hỗn hợp, nếu dây quấn kích từ nối tiếp là phụ, dây quấn kích từ song song là chính và nối ngược sẽ có đặc tính cơ rất cứng.",
      "Đối với động cơ kích thích hỗn hợp làm việc nặng nề, dây quấn kích từ nối tiếp là chính, dây quấn kích từ song song là phụ và được nối thuận để đảm bảo tốc độ động cơ không tăng quá lớn khi mô men nhỏ."
    ],
    explanation: "Ở động cơ kích thích nối tiếp, khi không tải hoặc tải quá nhỏ ($I_ư \\to 0 \\Rightarrow \\Phi \\to 0$), tốc độ $n \\approx \\dfrac{U}{k_E \\Phi} \\to \\infty$ gây **lồng tốc** phá hỏng động cơ. Vì vậy động cơ kích thích nối tiếp **tuyệt đối không được chạy không tải hoặc tải quá nhỏ** ($< 20\\%\\text{–}25\\%$ tải định mức)."
  },
  {
    id: "8.12",
    chapter: 8,
    stem: "Đối với động cơ một chiều kích thích nối tiếp, nhận xét nào dưới đây là **sai**?",
    correct: "Với mức độ quá dòng điện như nhau thì động cơ một chiều kích thích nối tiếp có khả năng quá tải về mô men và khả năng khởi động không tốt bằng động cơ kích thích độc lập.",
    distractors: [
      "Đặc tính cơ của động cơ một chiều kích thích nối tiếp mềm và có độ cứng thay đổi theo phụ tải.",
      "Không nên sử dụng động cơ một chiều kích thích nối tiếp cho những truyền động có yêu cầu ổn định cao mà nên sử dụng nó cho những truyền động có yêu cầu thay đổi tốc độ theo tải.",
      "Động cơ một chiều kích thích nối tiếp có khả năng quá tải lớn về mô men: nhờ cuộn kích từ nối tiếp nên ở vùng dòng điện phần ứng lớn hơn định mức thì từ thông lớn hơn định mức, do đó mô men tăng nhanh hơn so với sự tăng của dòng điện.",
      "Động cơ một chiều kích thích nối tiếp rất thích hợp cho những truyền động làm việc thường có quá tải lớn và yêu cầu mô men khởi động lớn như máy nâng chuyển, máy cán thép..."
    ],
    explanation: "Vì $M = k_M \\Phi I_ư$ và ở kích thích nối tiếp $\\Phi$ tăng theo $I_ư$ (khi chưa bão hòa $M \\propto I_ư^2$), còn ở kích thích độc lập $\\Phi = \\text{const}$ ($M \\propto I_ư$), nên với cùng mức quá dòng thì động cơ kích thích nối tiếp có **khả năng quá tải mô men và mô men khởi động tốt hơn nhiều** so với động cơ kích thích độc lập."
  },
  {
    id: "8.13",
    chapter: 8,
    stem: "Đối với động cơ một chiều kích thích nối tiếp, nhận xét nào dưới đây là **sai**?",
    correct: "Có thể hãm động cơ một chiều kích thích nối tiếp bằng các phương pháp hãm ngược, hãm động năng hoặc hãm tái sinh.",
    distractors: [
      "Đặc điểm của động cơ một chiều kích thích nối tiếp là cuộn kích từ mắc nối tiếp với cuộn dây phần ứng nên cuộn kích từ có tiết diện lớn, điện trở nhỏ, số vòng ít, chế tạo dễ dàng.",
      "Vì từ thông của động cơ kích thích nối tiếp chỉ phụ thuộc vào dòng điện phần ứng nên khả năng chịu tải của động cơ không bị ảnh hưởng bởi sự sụt áp của lưới điện, thích hợp cho truyền động ngành giao thông có đường dây dài.",
      "Tốc độ không tải của động cơ một chiều kích thích nối tiếp thường lớn hơn rất nhiều so với tốc độ định mức nên không cho phép động cơ làm việc ở chế độ không tải.",
      "Do đặc điểm của động cơ một chiều kích thích nối tiếp có tốc độ không tải rất lớn nên động cơ chỉ thực hiện hãm ngược và hãm động năng chứ không có trạng thái hãm tái sinh."
    ],
    explanation: "Do tốc độ không tải lý tưởng $n_0 \\to \\infty$ (đặc tính cơ hypecbol không cắt trục tung), động cơ một chiều kích thích nối tiếp **không có trạng thái hãm tái sinh**, chỉ thực hiện được hãm ngược và hãm động năng."
  },
  {
    id: "8.14",
    chapter: 8,
    stem: "Đặc tính cơ của động cơ một chiều kích thích độc lập có dạng $n = \\dfrac{U}{k_E \\Phi} - \\dfrac{R_ư}{k_E k_M \\Phi^2} M$. Các họ đường đặc tính cơ khi điện áp phần ứng $U$, điện trở mạch phần ứng $R_ư$ và từ thông $\\Phi$ thay đổi như các hình a, b và c. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_14.jpg",
    correct: "Người ta thường sử dụng phương pháp thay đổi điện trở mạch phần ứng hoặc phương pháp thay đổi điện áp đặt vào phần ứng để hạn chế dòng điện khi khởi động và điều chỉnh tốc độ động cơ ở vùng trên tốc độ định mức.",
    distractors: [
      "Vì điện áp đặt vào phần ứng không thể vượt quá $U_{\\text{đm}}$ nên chỉ có thể thay đổi về phía giảm. Khi giảm điện áp đặt vào phần ứng, ta được một họ đường đặc tính cơ song song và thấp hơn đường đặc tính cơ tự nhiên.",
      "Vì điện trở mạch phần ứng chỉ có thể thay đổi về phía tăng nên khi tăng điện trở $R_p$ trong mạch phần ứng, ta được một họ các đường đặc tính cơ có cùng tốc độ không tải và độ dốc lớn hơn ($R_p$ càng lớn đường đặc tính càng mềm).",
      "Vì chỉ có thể giảm từ thông xuống dưới định mức nên khi giảm từ thông, tốc độ không tải lý tưởng và độ dốc của đường đặc tính cơ đều tăng ($n_0$ tăng, độ dốc tăng mạnh hơn).",
      "Người ta thường sử dụng phương pháp thay đổi điện trở mạch phần ứng hoặc phương pháp thay đổi điện áp đặt vào phần ứng để hạn chế dòng điện khi khởi động và điều chỉnh tốc độ động cơ ở vùng dưới tốc độ định mức."
    ],
    explanation: "Giảm điện áp $U$ và tăng điện trở phần ứng $R_p$ chỉ điều chỉnh được tốc độ ở **vùng dưới tốc độ định mức** ($n < n_{\\text{đm}}$). Muốn điều chỉnh lên vùng **trên tốc độ định mức** phải dùng phương pháp **giảm từ thông $\\Phi$**."
  },
  {
    id: "8.15",
    chapter: 8,
    stem: "Nói về mở máy động cơ điện một chiều kích thích độc lập, phát biểu nào dưới đây là **sai**?",
    correct: "Nếu hệ truyền động điện dùng động cơ một chiều kích thích độc lập thường phải mở máy, đảo chiều và hãm điện thường xuyên như ở máy trục tải, máy cán đảo chiều, thang máy lên xuống... thì không cần hạn chế dòng điện khi mở máy.",
    distractors: [
      "Lúc đóng điện cho động cơ, tốc độ còn bằng $0$, s.đ.đ $E_ư = k_E \\Phi n = 0$ nên dòng điện phần ứng lúc mở máy rất lớn: $I_{mm} = I_{nm} = \\dfrac{U - E_ư}{R_ư} = \\dfrac{U}{R_ư} = (10 \\div 20)I_{\\text{đm}}$.",
      "Động cơ có công suất càng lớn thì $R_ư$ càng nhỏ (dây to) nên $I_{mm}$ càng lớn, làm xấu chế độ chuyển mạch, đốt nóng mạnh động cơ và gây sụt áp lưới điện.",
      "Dòng điện mở máy lớn gây mô men mở máy lớn $M_{mm} = k_M \\Phi I_{mm}$ và tạo xung lực làm hệ truyền động bị giật, lắc, có thể gây gãy trục, vỡ bánh răng, đứt cáp, đứt xích...",
      "Để đảm bảo an toàn cho động cơ và các cơ cấu truyền động cũng như tránh ảnh hưởng xấu tới lưới điện, cần hạn chế dòng mở máy sao cho $I_{mm} = (1,5 \\div 2,5)I_{\\text{đm}}$."
    ],
    explanation: "Các hệ truyền động làm việc nặng nề, mở máy – đảo chiều – hãm liên tục (máy trục, máy cán, thang máy...) lại **càng bắt buộc phải hạn chế dòng mở máy** để tránh cháy cổ góp, phát nóng quá mức và hư hại cơ khí."
  },
  {
    id: "8.16",
    chapter: 8,
    stem: "Nói về vấn đề mở máy và đảo chiều quay của động cơ một chiều kích thích độc lập (hoặc song song), phát biểu nào dưới đây là **sai**?",
    correct: "Phương pháp đảo chiều quay của động cơ bằng đảo chiều từ trường thực hiện nhẹ nhàng do mạch kích từ có công suất nhỏ. Vì vậy, phương pháp này thực tế hay dùng.",
    distractors: [
      "Có thể hạn chế dòng điện mở máy động cơ một chiều kích thích độc lập (hoặc song song) bằng phương pháp mắc thêm điện trở phụ ở mạch phần ứng hoặc thay đổi điện áp phần ứng.",
      "Ưu điểm nổi trội của phương pháp mở máy bằng thay đổi điện áp đặt vào phần ứng là nếu tăng trơn điện áp mở máy thì quá trình tăng tốc của động cơ sẽ đều, êm.",
      "Muốn đảo chiều quay của động cơ điện một chiều có thể thực hiện hoặc đảo chiều từ trường (nhờ đảo chiều dòng kích từ), hoặc đảo chiều dòng điện phần ứng.",
      "Do số vòng dây mạch kích từ lớn, từ cảm mạnh nên đảo chiều quay bằng đảo chiều từ trường có thời gian đảo chiều kéo dài; ngoài ra lúc từ trường qua $0$ có thể làm tốc độ tăng mạnh nên thực tế ít dùng."
    ],
    explanation: "Mạch kích từ có độ tự cảm $L_{kt}$ rất lớn nên khi đảo chiều dòng kích từ sẽ gây quá điện áp cảm ứng mạnh, thời gian đảo chiều chậm và khi $\\Phi$ qua $0$ dễ gây lồng tốc/quá dòng phần ứng. Do đó **thực tế ít dùng đảo chiều từ trường**, mà chủ yếu dùng **đảo chiều dòng phần ứng**."
  },
  {
    id: "8.17",
    chapter: 8,
    stem: "Nói về các chỉ tiêu đánh giá chất lượng điều chỉnh tốc độ động cơ điện (một chiều và xoay chiều), phát biểu nào dưới đây là **sai**?",
    correct: "Độ cứng của đường đặc tính cơ là đại lượng được xác định theo quan hệ $\\beta = \\dfrac{\\Delta M}{\\Delta \\omega} = \\dfrac{\\Delta M}{\\Delta n}$. Đường đặc tính cơ càng nằm ngang thì càng cứng. Đặc tính của động cơ càng cứng thì độ ổn định tốc độ càng thấp trước sự thay đổi của mô men cản.",
    distractors: [
      "Dải điều chỉnh tốc độ (hay phạm vi điều chỉnh tốc độ) là tỷ số giữa các giá trị tốc độ làm việc lớn nhất và nhỏ nhất của hệ ứng với một mô men tải đã cho: $D = \\dfrac{\\omega_{\\max}}{\\omega_{\\min}} = \\dfrac{n_{\\max}}{n_{\\min}}$.",
      "Dải điều chỉnh tốc độ càng lớn càng tốt. Mỗi máy sản xuất yêu cầu một dải điều chỉnh nhất định và mỗi phương pháp điều chỉnh tốc độ chỉ đạt được một dải điều chỉnh nào đó.",
      "Độ trơn (hay độ bằng phẳng) khi điều chỉnh tốc độ được biểu thị bởi tỷ số giữa $2$ giá trị tốc độ của $2$ cấp kế tiếp trong dải điều chỉnh: $\\gamma = \\dfrac{\\omega_{i+1}}{\\omega_i} = \\dfrac{n_{i+1}}{n_i}$.",
      "Độ cứng của đường đặc tính cơ là $\\beta = \\dfrac{\\Delta M}{\\Delta \\omega} = \\dfrac{\\Delta M}{\\Delta n}$. Đường đặc tính cơ càng nằm ngang thì càng cứng; đặc tính càng cứng thì độ ổn định tốc độ càng cao trước sự thay đổi của mô men cản."
    ],
    explanation: "Độ cứng $|\\beta| = \\left|\\dfrac{\\Delta M}{\\Delta n}\\right|$ càng lớn thì khi mô men cản thay đổi $\\Delta M$, độ biến thiên tốc độ $\\Delta n$ càng nhỏ — nghĩa là **độ ổn định tốc độ càng cao** (không phải càng thấp)."
  },
  {
    id: "8.18",
    chapter: 8,
    stem: "Nói về đặc điểm của phương pháp điều chỉnh tốc độ động cơ một chiều kích thích độc lập (hoặc song song) bằng thay đổi điện áp phần ứng, phát biểu nào dưới đây là **sai**?",
    correct: "Chỉ thay đổi được tốc độ động cơ về phía tăng so với tốc độ cơ bản.",
    distractors: [
      "Điện áp phần ứng càng giảm, tốc độ động cơ càng nhỏ.",
      "Điều chỉnh trơn trong dải điều chỉnh $D \\approx 10:1$.",
      "Độ cứng đặc tính cơ giữ không thay đổi trong toàn dải điều chỉnh.",
      "Chỉ thay đổi được tốc độ động cơ về phía giảm so với tốc độ cơ bản."
    ],
    explanation: "Vì điện áp đặt vào phần ứng không được vượt quá $U_{\\text{đm}}$ ($U \\le U_{\\text{đm}}$), phương pháp này **chỉ cho phép điều chỉnh tốc độ về phía giảm** so với tốc độ cơ bản ($n < n_{\\text{đm}}$)."
  },
  {
    id: "8.19",
    chapter: 8,
    stem: "Nói về đặc điểm của phương pháp điều chỉnh tốc độ động cơ một chiều kích thích độc lập (hoặc song song) bằng thay đổi từ thông, phát biểu nào dưới đây là **sai**?",
    correct: "Độ cứng đặc tính cơ tăng khi giảm từ thông.",
    distractors: [
      "Từ thông càng giảm, tốc độ động cơ càng lớn.",
      "Điều chỉnh trơn trong dải điều chỉnh $D \\approx 3:1$.",
      "Độ cứng đặc tính cơ giảm khi giảm từ thông.",
      "Chỉ thay đổi được tốc độ động cơ về phía tăng so với tốc độ cơ bản."
    ],
    explanation: "Độ cứng đặc tính cơ của động cơ một chiều kích thích độc lập là $|\\beta| = \\dfrac{k_E k_M \\Phi^2}{R_ư} \\propto \\Phi^2$. Khi giảm từ thông $\\Phi$, **độ cứng đặc tính cơ giảm mạnh theo bình phương $\\Phi$** (đường đặc tính dốc hơn, mềm hơn)."
  },
  {
    id: "8.20",
    chapter: 8,
    stem: "Nói về đặc điểm của phương pháp điều chỉnh tốc độ động cơ một chiều kích thích độc lập (hoặc song song) bằng thay đổi điện trở mạch phần ứng, phát biểu nào dưới đây là **sai**?",
    correct: "Độ cứng đặc tính cơ tăng khi tăng điện trở mạch phần ứng.",
    distractors: [
      "Điện trở mạch phần ứng càng tăng, tốc độ động cơ càng giảm.",
      "Thực tế chỉ chuyển đổi điện trở theo từng cấp nên phương pháp này cho dải điều chỉnh $D \\approx 5:1$.",
      "Độ cứng đặc tính cơ giảm khi tăng điện trở mạch phần ứng.",
      "Chỉ thay đổi được tốc độ động cơ về phía giảm so với tốc độ cơ bản."
    ],
    explanation: "Độ cứng đặc tính cơ $|\\beta| = \\dfrac{k_E k_M \\Phi^2}{R_ư + R_p}$ tỷ lệ nghịch với tổng điện trở phần ứng. Khi tăng $R_p$, **độ cứng đặc tính cơ giảm** (đường đặc tính cơ mềm hơn)."
  },
  {
    id: "8.21",
    chapter: 8,
    stem: "Nói về vấn đề hãm điện động cơ điện một chiều, phát biểu nào dưới đây là **sai**?",
    correct: "Có thể hãm điện động cơ một chiều kích thích nối tiếp bằng các phương pháp hãm ngược, hãm động năng hoặc hãm tái sinh.",
    distractors: [
      "Trạng thái hãm điện của động cơ là trạng thái động cơ sinh ra mô men điện từ ngược với chiều quay mà động cơ đang có, cản trở và làm giảm hoặc triệt tiêu tốc độ của động cơ.",
      "Có $3$ trạng thái hãm điện động cơ điện là hãm tái sinh, hãm ngược và hãm động năng.",
      "Đặc điểm chung của cả $3$ trạng thái hãm điện là động cơ đều làm việc ở chế độ máy phát điện, biến cơ năng của hệ truyền động đang có thành điện năng để trả lại nguồn cấp (hãm tái sinh) hoặc tiêu thụ ở dạng nhiệt trên điện trở hãm (hãm ngược và hãm động năng).",
      "Do đặc điểm của động cơ một chiều kích thích nối tiếp có tốc độ không tải rất lớn nên hãm điện động cơ chỉ thực hiện hãm ngược và hãm động năng chứ không có trạng thái hãm tái sinh."
    ],
    explanation: "Động cơ một chiều kích thích nối tiếp có đường đặc tính hypecbol ($n_0 \\to \\infty$) nên **không có trạng thái hãm tái sinh**, chỉ có thể hãm ngược và hãm động năng."
  },
  {
    id: "8.22",
    chapter: 8,
    stem: "Trạng thái hãm tái sinh của động cơ một chiều kích thích độc lập xảy ra khi tốc độ quay lớn hơn tốc độ không tải lý tưởng ứng với đặc tính cơ đang làm việc. Hình sau là đặc tính cơ khi hãm tái sinh do giảm mạnh điện áp phần ứng. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_22.jpg",
    correct: "Đối với động cơ kích từ độc lập, khi giảm điện áp phần ứng luôn xảy ra trạng thái hãm tái sinh.",
    distractors: [
      "Giả sử động cơ kích từ độc lập đang làm việc tại điểm A trên đặc tính cơ 1 có tốc độ không tải $n_{01}$ với mô men cản $M_c$ và tốc độ $n_A$.",
      "Để giảm tốc độ, điện áp phần ứng giảm từ $U_1$ xuống $U_2$ ứng với đặc tính 2 có $n_{02} < n_A < n_{01}$. Do quán tính cơ, động cơ chuyển từ A sang B với $n_B = n_A > n_{02}$ nên xảy ra hãm tái sinh với mô men hãm cực đại $M_B = M_{h\\max}$.",
      "Tốc độ giảm nhanh trên đoạn hãm BC. Tới C thì $M_Đ = 0$, động cơ tiếp tục giảm tốc xuống dưới $n_{02}$, chuyển lại chế độ động cơ và làm việc ổn định tại D ($n_D < n_A$).",
      "Chỉ khi giảm mạnh điện áp phần ứng sao cho $n_{02} < n_A < n_{01}$ thì trạng thái hãm tái sinh mới diễn ra."
    ],
    explanation: "Nếu chỉ giảm nhẹ điện áp sao cho $n_{02} \\ge n_A$ thì điểm làm việc mới vẫn có $n < n_{02}$ ($M > 0$), động cơ chỉ giảm tốc tự do mà **không** đi qua trạng thái hãm tái sinh. Hãm tái sinh **chỉ xảy ra khi giảm mạnh điện áp** để $n_{02} < n_A$."
  },
  {
    id: "8.23",
    chapter: 8,
    stem: "Hình sau là đặc tính cơ của động cơ một chiều kích thích độc lập khi hãm ngược nhờ đưa điện trở phụ vào mạch phần ứng cho cơ cấu nâng hạ tải. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_23.jpg",
    correct: "Đặc tính hãm ngược là đoạn BD (mô men và tốc độ cùng dấu nhau).",
    distractors: [
      "Giả sử động cơ đang làm việc nâng tải tại điểm A trên đặc tính cơ 1 có tốc độ $n_A$ với mô men cản $M_c$.",
      "Đưa điện trở phụ $R_p$ đủ lớn vào mạch phần ứng, động cơ chuyển sang điểm B trên đặc tính 2, giảm tốc theo đoạn BD (vật vẫn được nâng lên chậm dần).",
      "Tới điểm D vật dừng lại nhưng vì $M_Đ < M_c$ nên vật tụt xuống, động cơ bắt đầu hãm ngược; mô men dương của động cơ có xu hướng kéo vật lên.",
      "Tại E thì $M_Đ = M_E = M_c$, động cơ quay đều, hãm ghìm vật để hạ vật với tốc độ đều $n_E$.",
      "Đoạn đặc tính hãm ngược là đoạn DE (mô men và tốc độ ngược dấu nhau)."
    ],
    explanation: "Trên đoạn BD (góc phần tư I), mô men $M > 0$ và tốc độ $n > 0$ **cùng dấu** nên động cơ vẫn đang ở **chế độ động cơ** (nâng chậm dần). Đoạn **hãm ngược** chính là đoạn **DE** ở góc phần tư IV ($M > 0, n < 0$, mô men và tốc độ ngược dấu nhau)."
  },
  {
    id: "8.24",
    chapter: 8,
    stem: "Hình sau là đặc tính cơ của động cơ một chiều kích thích độc lập khi hãm ngược nhờ đổi nối đảo chiều quay. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_24.jpg",
    correct: "Hãm ngược nhờ đảo chiều quay có thể thực hiện qua đảo chiều dòng kích từ hoặc đảo chiều dòng phần ứng. Trong thực tế thường dùng hãm nối ngược qua đảo chiều dòng kích từ.",
    distractors: [
      "Giả sử động cơ kích từ độc lập đang làm việc nâng tải tại điểm A trên đặc tính cơ 1 có tốc độ $n_A$ với mô men cản $M_c$.",
      "Để hãm đấu ngược, ta đảo điện áp đặt vào phần ứng: động cơ sinh mô men âm và chuyển điểm làm việc từ A sang $A'$, tạo mô men hãm.",
      "Để hạn chế mô men hãm ban đầu không quá $2,5 M_{\\text{đm}}$, thực tế việc đảo cực tính được kết hợp nối thêm điện trở phụ vào mạch phần ứng (đường 3 hoặc đường 4).",
      "Trường hợp điện trở phụ đủ lớn động cơ dừng lại ở điểm D (đường 3); trường hợp điện trở phụ không đủ lớn (đường 4), động cơ mở máy theo chiều ngược lại và ổn định tại điểm E.",
      "Hãm ngược nhờ đảo chiều quay có thể thực hiện qua đảo chiều dòng kích từ hoặc đảo chiều dòng phần ứng. Trong thực tế thường dùng hãm nối ngược qua đảo chiều dòng điện phần ứng."
    ],
    explanation: "Do mạch kích từ có điện cảm lớn (quá trình quá độ chậm, dễ gây quá áp và lồng tốc), trong thực tế hãm ngược nhờ đảo chiều quay **thường dùng đảo chiều dòng (điện áp) phần ứng**, không dùng đảo chiều dòng kích từ."
  },
  {
    id: "8.25",
    chapter: 8,
    stem: "Hình sau là đặc tính cơ của động cơ một chiều khi hãm động năng kích từ độc lập. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_25.jpg",
    correct: "Ở chế độ hãm động năng kích từ độc lập, động cơ hoàn toàn không nhận điện năng từ lưới.",
    distractors: [
      "Để hãm động năng kích từ độc lập, động cơ được giữ nguyên kích từ, còn phần ứng được cắt khỏi lưới điện và nối kín với một điện trở hãm $R_h$. Đặc tính hãm là đường thẳng đi qua gốc tọa độ.",
      "Điểm làm việc chuyển từ A sang B. Vì mô men âm nên tốc độ giảm theo đoạn B0; trong thời gian này vật vẫn được nâng lên chậm dần.",
      "Khi điểm làm việc dịch tới điểm 0 vật dừng lại; dưới tác dụng của tải thế năng, động cơ bị kéo quay ngược lại đến điểm D và hãm ghìm vật tụt xuống đều.",
      "Nếu điện trở hãm có giá trị nhỏ hơn thì dòng điện hãm và mô men hãm sẽ lớn (đường 3). Điện trở hãm $R_h$ thường chọn sao cho dòng hãm ban đầu không quá $2,5 I_{\\text{đm}}$.",
      "Ở chế độ hãm động năng kích từ độc lập, động cơ vẫn nhận một phần nhỏ điện năng từ lưới để kích từ và tiêu thụ cơ năng của hệ thành nhiệt trên điện trở hãm."
    ],
    explanation: "Trong hãm động năng **kích từ độc lập**, tuy phần ứng đã ngắt khỏi lưới nhưng **cuộn dây kích từ vẫn được nối với lưới (nguồn ngoài)** nên động cơ vẫn nhận một phần nhỏ điện năng từ lưới cho mạch kích từ. (Chỉ hãm động năng **tự kích** mới hoàn toàn không nhận điện năng từ lưới.)"
  },
  {
    id: "8.26",
    chapter: 8,
    stem: "Hình sau là đặc tính hãm động năng tự kích động cơ một chiều. Phát biểu nào dưới đây là **sai**?",
    image: "diagrams/d_8_26.jpg",
    correct: "Phương pháp hãm động năng tự kích có hiệu quả hơn phương pháp hãm động năng kích từ độc lập.",
    distractors: [
      "Đây là phương pháp hãm động năng mà dòng kích từ khi hãm là do chính động cơ cung cấp.",
      "Phương pháp hãm động năng tự kích không có hiệu quả bằng phương pháp hãm động năng kích từ độc lập.",
      "Ưu điểm của phương pháp hãm động năng tự kích là không cần nguồn ngoài nên có thể tiến hành hãm lúc mất điện.",
      "Ở chế độ hãm động năng tự kích, toàn bộ điện năng sản sinh bởi động cơ tiêu thụ trên điện trở hãm và đốt nóng động cơ là nhờ cơ năng hệ truyền động đang có."
    ],
    explanation: "Khi hãm động năng tự kích, tốc độ $n$ giảm kéo theo $E_ư$ giảm $\\Rightarrow$ dòng kích từ $I_{kt}$ và từ thông $\\Phi$ cũng giảm nhanh, làm mô men hãm nhỏ đi rất nhanh (đường đặc tính cong lõm sát trục tung). Vì vậy nó **kém hiệu quả hơn** hãm động năng kích từ độc lập."
  },
  {
    id: "8.27",
    chapter: 8,
    stem: "Hình sau là ký hiệu của một số loại động cơ điện. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_27.jpg",
    correct: "Hình 2: Động cơ điện đồng bộ.",
    distractors: [
      "Hình 1: Động cơ điện không đồng bộ ba pha roto lồng sóc.",
      "Hình 3: Động cơ điện một chiều kích thích độc lập.",
      "Hình 4: Động cơ điện một chiều kích thích song song.",
      "Hình 5: Động cơ điện một chiều kích thích nối tiếp."
    ],
    explanation: "Hình 2 có 3 đầu dây phía trên (stato 3 pha) và 3 đầu dây đi ra từ vòng tròn trong qua chổi than – vành trượt phía dưới: đây là ký hiệu của **động cơ không đồng bộ ba pha roto dây quấn**, không phải động cơ đồng bộ."
  },
  {
    id: "8.28",
    chapter: 8,
    stem: "Hình sau là ký hiệu của một số loại động cơ điện. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_28.jpg",
    correct: "Hình 1: Động cơ điện không đồng bộ ba pha roto lồng sóc.",
    distractors: [
      "Hình 2: Động cơ điện một chiều kích thích nối tiếp.",
      "Hình 3: Động cơ điện một chiều kích thích độc lập.",
      "Hình 4: Động cơ điện một chiều kích thích song song.",
      "Hình 5: Động cơ điện một chiều kích thích hỗn hợp."
    ],
    explanation: "Hình 1 có 3 đầu dây đưa ra từ mạch roto (vành trượt – chổi than) nên là ký hiệu của **động cơ không đồng bộ ba pha roto dây quấn**, không phải roto lồng sóc."
  },
  {
    id: "8.29",
    chapter: 8,
    stem: "Hình sau là ký hiệu của một số loại máy điện một chiều và chiều của các dòng điện khi chúng làm việc. Hãy xác định chế độ làm việc của máy điện. Đáp án nào **sai**?",
    image: "diagrams/d_8_29.jpg",
    correct: "Hình 2: Chế độ động cơ.",
    distractors: [
      "Hình 1: Chế độ động cơ.",
      "Hình 3: Chế độ máy phát.",
      "Hình 4: Chế độ động cơ."
    ],
    explanation: "Quy tắc nhận biết nhanh dựa vào chiều $I_ư$ và $E_ư$:\n- **Chế độ động cơ**: $I_ư$ **ngược chiều** $E_ư$ (như Hình 1 và Hình 4 — dòng $I$ đi từ cực $+$ vào máy).\n- **Chế độ máy phát**: $I_ư$ **cùng chiều** $E_ư$ (dòng $I$ đi ra khỏi cực $+$ của máy). Ở **Hình 2** (và Hình 3), $I_ư$ hướng sang trái **cùng chiều $E_ư$** và dòng $I$ đi lên ra khỏi cực $+$ nên Hình 2 là **Chế độ máy phát** (ghi \"Chế độ động cơ\" là **sai**)."
  },
  {
    id: "8.30",
    chapter: 8,
    stem: "Hình sau là ký hiệu của một số loại máy điện một chiều và chiều của các dòng điện khi chúng làm việc. Hãy xác định chế độ làm việc của máy điện. Đáp án nào **sai**?",
    image: "diagrams/d_8_30.jpg",
    correct: "Hình 2: Chế độ máy phát.",
    distractors: [
      "Hình 1: Chế độ máy phát.",
      "Hình 3: Chế độ máy phát.",
      "Hình 4: Chế độ động cơ."
    ],
    explanation: "Kiểm tra chiều dòng phần ứng $I_ư$ so với s.đ.đ $E_ư$:\n- Hình 1 và Hình 3: $I_ư$ cùng chiều $E_ư$ (dòng đi ra cực $+$) $\\Rightarrow$ **Chế độ máy phát** (đúng).\n- Hình 4: $I_ư$ ngược chiều $E_ư$ $\\Rightarrow$ **Chế độ động cơ** (đúng).\n- **Hình 2**: dòng $I$ đi từ cực $+$ vào máy và $I_ư$ hướng sang phải **ngược chiều $E_ư$** $\\Rightarrow$ đây là **Chế độ động cơ**, không phải chế độ máy phát."
  },
  {
    id: "8.31",
    chapter: 8,
    stem: "Trong các sơ đồ sau, sơ đồ nào vị trí đặt của các biến trở trước khi khởi động động cơ một chiều kích thích song song được đặt **đúng**?",
    image: "diagrams/d_8_31.jpg",
    correct: "Sơ đồ hình c.",
    distractors: [
      "Sơ đồ hình a.",
      "Sơ đồ hình b.",
      "Cả 3 sơ đồ.",
      "Sơ đồ hình a và b."
    ],
    explanation: "Trước khi khởi động động cơ một chiều kích thích song song, yêu cầu bắt buộc:\n1. Biến trở mở máy phần ứng $R_p$ phải đặt ở vị trí **lớn nhất ($R_p = R_{p\\max}$)** để hạn chế dòng khởi động $I_{mm}$.\n2. Biến trở mạch kích từ $R_{kt}$ phải đặt ở vị trí **nhỏ nhất ($R_{kt} = 0$)** để dòng kích từ và từ thông cực đại ($\\Phi = \\Phi_{\\max}$), giúp tạo mô men mở máy lớn và tránh lồng tốc.\nQuan sát con trượt trên 3 hình: chỉ **Sơ đồ hình c** đặt đúng đồng thời cả $R_p = \\max$ (con trượt phía trên, dòng đi qua toàn bộ $R_p$) và $R_{kt} = 0$ (con trượt phía dưới nối tắt toàn bộ $R_{kt}$)."
  },
  {
    id: "8.32",
    chapter: 8,
    stem: "Trong các sơ đồ đấu mạch động cơ điện một chiều sau, sơ đồ nào **không** cho phép động cơ quay hai chiều? Đáp án nào **đúng**?",
    image: "diagrams/d_8_32.jpg",
    correct: "Sơ đồ hình a.",
    distractors: [
      "Sơ đồ hình b.",
      "Sơ đồ hình c.",
      "Cả 3 sơ đồ.",
      "Sơ đồ hình b và c."
    ],
    explanation: "Mô men điện từ $M = k_M \\Phi I_ư$. Muốn đảo chiều quay phải đảo **một trong hai** đại lượng ($I_ư$ hoặc $I_{kt}$):\n- **Sơ đồ hình a**: cầu dao đảo cực đặt ở đầu nguồn chung, nên khi gạt cầu dao sẽ đảo cực tính **đồng thời cả phần ứng và cuộn kích từ KT** $\\Rightarrow$ cả $\\Phi$ và $I_ư$ cùng đổi dấu nên chiều mô men $M$ **không đổi** (không đảo chiều được).\n- Sơ đồ b đảo riêng phần ứng; sơ đồ c đảo riêng kích từ $\\Rightarrow$ cả b và c đều đảo chiều được."
  },
  {
    id: "8.33",
    chapter: 8,
    stem: "Hình sau là một số sơ đồ đấu mạch động cơ điện một chiều. Chú thích nào dưới đây là **sai**?",
    image: "diagrams/d_8_32.jpg",
    correct: "Muốn đảo chiều quay động cơ điện một chiều cần đồng thời đảo chiều điện áp đặt lên mạch phần ứng và đảo chiều dòng kích từ.",
    distractors: [
      "Muốn đảo chiều quay động cơ điện một chiều cần đảo chiều điện áp đặt lên mạch phần ứng hoặc đảo chiều dòng kích từ.",
      "Sơ đồ a không cho phép động cơ quay hai chiều.",
      "Sơ đồ b cho phép đảo chiều quay động cơ bằng cách đảo chiều điện áp đặt vào phần ứng.",
      "Sơ đồ c cho phép đảo chiều quay động cơ bằng cách đảo chiều dòng kích từ."
    ],
    explanation: "Nếu đảo **đồng thời** cả điện áp phần ứng ($I_ư \\to -I_ư$) và dòng kích từ ($\\Phi \\to -\\Phi$) thì $M = k_M (-\\Phi)(-I_ư) = +k_M \\Phi I_ư$ **không đổi dấu**, nên động cơ vẫn quay theo chiều cũ."
  },
  {
    id: "8.34",
    chapter: 8,
    stem: "Hình sau là sơ đồ đấu mạch một động cơ điện một chiều. Ở chế độ xác lập, dòng điện phần ứng $I_ư$, s.đ.đ phần ứng $E_ư$, điện áp đặt vào phần ứng $U_Đ$ và tốc độ quay $n$ của động cơ thay đổi như thế nào nếu biến trở $R_p$ được điều chỉnh về phía trên ($R_p$ tăng)? Giả thiết mô men trên trục động cơ không đổi. Đáp án nào **sai**?",
    image: "diagrams/d_8_34.jpg",
    correct: "S.đ.đ phần ứng $E_ư$ không thay đổi.",
    distractors: [
      "Dòng $I_ư$ không đổi.",
      "Điện áp đặt vào phần ứng động cơ $U_Đ$ giảm.",
      "Tốc độ động cơ $n$ giảm.",
      "S.đ.đ phần ứng $E_ư$ giảm."
    ],
    explanation: "Vì $R_{kt}$ và điện áp lưới $U$ không đổi nên $\\Phi = \\text{const}$. Do $M = k_M \\Phi I_ư = \\text{const}$ nên **$I_ư$ không đổi**.\nKhi $R_p$ tăng:\n- Sụt áp $I_ư R_p$ tăng $\\Rightarrow$ điện áp đặt lên phần ứng $U_Đ = U - I_ư R_p$ **giảm**.\n- $E_ư = U - I_ư(R_ư + R_p)$ **giảm**.\n- Tốc độ $n = \\dfrac{E_ư}{k_E \\Phi}$ **giảm**.\nDo đó nói \"$E_ư$ không thay đổi\" là **sai**."
  },
  {
    id: "8.35",
    chapter: 8,
    stem: "Hình sau là sơ đồ đấu mạch một động cơ điện một chiều. Ở chế độ xác lập, dòng điện phần ứng $I_ư$, dòng điện kích từ và tốc độ quay $n$ của động cơ thay đổi như thế nào nếu biến trở $R_{kt}$ được điều chỉnh về phía dưới ($R_{kt}$ giảm)? Giả thiết mô men trên trục động cơ không đổi. Đáp án nào **sai**?",
    image: "diagrams/d_8_34.jpg",
    correct: "Tốc độ động cơ tăng.",
    distractors: [
      "Dòng $I_ư$ giảm.",
      "Dòng điện kích từ tăng.",
      "Tốc độ động cơ $n$ giảm."
    ],
    explanation: "Khi giảm $R_{kt}$:\n- Dòng kích từ $I_{kt} = \\dfrac{U}{R_{dkt} + R_{kt}}$ **tăng** $\\Rightarrow$ từ thông $\\Phi$ **tăng**.\n- Do $M = k_M \\Phi I_ư = \\text{const}$ mà $\\Phi$ tăng nên dòng phần ứng **$I_ư$ giảm**.\n- Tốc độ $n = \\dfrac{U - I_ư(R_ư + R_p)}{k_E \\Phi}$ **giảm** (vì mẫu $\\Phi$ tăng mạnh, tức chuyển về đường đặc tính có $n_0$ thấp hơn).\nDo đó nói \"Tốc độ động cơ tăng\" là **sai**."
  },
  {
    id: "8.36",
    chapter: 8,
    stem: "Đối với động cơ điện một chiều, biểu thức nào dưới đây bị viết **sai**?",
    correct: "$n = \\dfrac{U}{k_E \\Phi} - \\dfrac{R_ư}{k_E \\Phi^2} \\cdot I_ư$",
    distractors: [
      "$n = \\dfrac{U}{k_E \\Phi} - \\dfrac{R_ư}{k_E k_M \\Phi^2} \\cdot M$",
      "$M = k_M \\Phi I_ư$",
      "$E_ư = k_E \\Phi n$",
      "$n_0 = \\dfrac{U}{k_E \\Phi}$"
    ],
    explanation: "Từ $U = E_ư + I_ư R_ư = k_E \\Phi n + I_ư R_ư$, rút ra phương trình đặc tính cơ điện đúng là:\n$$n = \\dfrac{U}{k_E \\Phi} - \\dfrac{R_ư}{k_E \\Phi} \\cdot I_ư$$\nMẫu số chỉ có $\\Phi$ bậc nhất (khi thay $I_ư = \\dfrac{M}{k_M \\Phi}$ mới xuất hiện $\\Phi^2$). Do đó viết $\\Phi^2$ ở phương trình theo $I_ư$ là **sai**."
  },
  {
    id: "8.37",
    chapter: 8,
    stem: "Hình sau là họ đường đặc tính cơ của một động cơ điện một chiều khi thay đổi từ thông. Xác định quan hệ dòng điện phần ứng của động cơ ứng với các điểm làm việc $a, b, c$ biết $a$ nằm trên đường đặc tính cơ tự nhiên. Đáp án nào **đúng**?",
    image: "diagrams/d_8_37.jpg",
    correct: "$I_a < I_b < I_c$",
    distractors: [
      "$I_a > I_b > I_c$",
      "$I_a = I_b = I_c$",
      "$I_a = I_b < I_c$"
    ],
    explanation: "Tốc độ không tải lý tưởng $n_0 = \\dfrac{U}{k_E \\Phi}$. Từ hình vẽ $n_0 < n_{01} < n_{02}$ suy ra từ thông giảm dần: $\\Phi_a > \\Phi_b > \\Phi_c$.\nCả ba điểm $a, b, c$ có cùng mô men $M_1 = k_M \\Phi I_ư \\Rightarrow I_ư = \\dfrac{M_1}{k_M \\Phi}$.\nVì $\\Phi_a > \\Phi_b > \\Phi_c$ nên dòng điện phần ứng tăng dần: **$I_a < I_b < I_c$**."
  },
  {
    id: "8.38",
    chapter: 8,
    stem: "Hình sau là họ đường đặc tính cơ của một động cơ điện một chiều. Xác định quan hệ dòng điện phần ứng của động cơ ứng với các điểm làm việc $a, b, c$ và $d$ biết $a$ nằm trên đường đặc tính cơ tự nhiên. Đáp án nào **đúng**?",
    image: "diagrams/d_8_38.jpg",
    correct: "$I_b > I_a = I_c = I_d$",
    distractors: [
      "$I_a = I_b = I_c = I_d$",
      "$I_b < I_a$",
      "$I_d > I_a$"
    ],
    explanation: "Phân tích 4 đường đặc tính cơ (cùng mô men tải $M_1$):\n- Đường 1 ($a$): tự nhiên ($U_{\\text{đm}}, \\Phi_{\\text{đm}}, R_ư$).\n- Đường 3 ($c$): cùng $n_0$, dốc hơn $\\Rightarrow$ thêm điện trở phụ $R_p$, vẫn giữ $\\Phi = \\Phi_{\\text{đm}}$.\n- Đường 4 ($d$): song song và thấp hơn đường 1 $\\Rightarrow$ giảm điện áp $U$, vẫn giữ $\\Phi = \\Phi_{\\text{đm}}$.\n- Đường 2 ($b$): có $n_{02} > n_0$ và dốc hơn $\\Rightarrow$ **giảm từ thông** $\\Phi_b < \\Phi_{\\text{đm}}$.\nTừ $I_ư = \\dfrac{M_1}{k_M \\Phi}$: vì $\\Phi_a = \\Phi_c = \\Phi_d = \\Phi_{\\text{đm}} > \\Phi_b$ nên **$I_b > I_a = I_c = I_d$**."
  },
  {
    id: "8.39",
    chapter: 8,
    stem: "Hình sau là họ đường đặc tính cơ điện của một động cơ điện một chiều khi thay đổi từ thông. Xác định quan hệ mô men của động cơ ứng với các điểm làm việc $a, b, c$ biết $a$ nằm trên đường đặc tính cơ tự nhiên. Đáp án nào **đúng**?",
    image: "diagrams/d_8_39.jpg",
    correct: "$M_a > M_b > M_c$",
    distractors: [
      "$M_a = M_b = M_c$",
      "$M_a < M_b < M_c$",
      "$M_a = M_b > M_c$"
    ],
    explanation: "Từ $n_0 < n_{01} < n_{02}$ suy ra từ thông giảm dần: $\\Phi_a > \\Phi_b > \\Phi_c$.\nTrên đồ thị $n(I_ư)$, cả 3 điểm $a, b, c$ có cùng dòng điện phần ứng $I_1$. Theo công thức $M = k_M \\Phi I_1$, mô men tỷ lệ thuận với từ thông $\\Phi$, suy ra **$M_a > M_b > M_c$**."
  },
  {
    id: "8.40",
    chapter: 8,
    stem: "Hình sau là họ đường đặc tính cơ điện của một động cơ điện một chiều. Xác định quan hệ s.đ.đ phần ứng của động cơ ứng với các điểm làm việc $a, b, c$ và $d$ biết $a$ nằm trên đường đặc tính cơ tự nhiên. Đáp án nào **đúng**?",
    image: "diagrams/d_8_40.jpg",
    correct: "$E_a = E_b > E_c > E_d$",
    distractors: [
      "$E_a = E_b = E_c = E_d$",
      "$E_a > E_b > E_c > E_d$",
      "$E_a < E_b < E_c < E_d$"
    ],
    explanation: "Xét tại cùng dòng điện phần ứng $I_1$:\n- Đường 1 ($a$, tự nhiên) và Đường 2 ($b$, giảm từ thông): đều giữ nguyên $U = U_{\\text{đm}}$ và điện trở phần ứng $R_ư$, nên theo phương trình $E_ư = U - I_1 R_ư$ ta có **$E_a = E_b$**.\n- Đường 3 ($c$, thêm $R_p$) và Đường 4 ($d$, giảm $U$): đều có cùng từ thông $\\Phi = \\Phi_{\\text{đm}}$ như đường 1, nên $E_ư = k_E \\Phi_{\\text{đm}} n$ tỷ lệ thuận với tốc độ $n$. Nhìn đồ thị tại $I_1$ thấy $n_a > n_c > n_d$, suy ra $E_a > E_c > E_d$.\nKết hợp lại được: **$E_a = E_b > E_c > E_d$**."
  }
];
