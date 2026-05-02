const episodes = [
    {
        id: 1,
        title: 'Tập 01: KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP TỰ DO',
        videoId: '6zB-KIdJaO8',
        image: 'assets/ho_chi_minh_style_1.png',
        detail: 'Tập đầu tiên nhấn mạnh về tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh: "Không có gì quý hơn độc lập, tự do". Trong bối cảnh kinh doanh hiện đại, điều này thể hiện tinh thần tự chủ, khởi nghiệp và khát vọng làm chủ vận mệnh của doanh nghiệp Việt Nam. Không phụ thuộc vào các nguồn lực ngoại bang một cách mù quáng, mà phải xây dựng được năng lực cốt lõi riêng.',
        analysis: 'Phân tích dưới góc độ quản trị, "độc lập, tự do" chính là tự chủ về tài chính, công nghệ và thị trường. Một doanh nghiệp chỉ có thể phát triển bền vững khi nắm giữ những công nghệ lõi và không bị chi phối hoàn toàn bởi đối tác hay nhà đầu tư. Tinh thần này khuyến khích sự đổi mới sáng tạo không ngừng để làm chủ cuộc chơi.',
        lesson: 'Bài học thực tế: Trong công việc, mỗi cá nhân cần rèn luyện tính chủ động, khả năng tự học và tự giải quyết vấn đề. Đừng chờ đợi sự sắp đặt của người khác mà hãy làm chủ công việc của mình. Đối với doanh nghiệp, cần đầu tư vào R&D để giữ vững sự tự chủ.'
    },
    {
        id: 2,
        title: 'Tập 02: CHẠM VÀO TÂM HỒN',
        videoId: 'QzawFFMoDvc',
        image: 'assets/ho_chi_minh_style_2.png',
        detail: 'Nghệ thuật thu phục nhân tâm của Bác Hồ là một trong những di sản vĩ đại nhất. Bác luôn biết cách "chạm vào tâm hồn" từng người, từ người nông dân đến trí thức lớn. Trong kinh doanh, đây chính là nghệ thuật lãnh đạo bằng sự thấu cảm (Empathy) và quản trị nhân sự lấy con người làm trung tâm.',
        analysis: 'Nhà lãnh đạo xuất sắc không chỉ dùng mệnh lệnh hay tiền bạc để điều hành, mà phải hiểu được tâm tư, nguyện vọng của nhân viên. Khi nhân viên cảm thấy được tôn trọng và thấu hiểu, họ sẽ cống hiến hết mình. Khách hàng cũng vậy, sản phẩm chạm được tới cảm xúc sẽ tạo ra lòng trung thành thương hiệu sâu sắc.',
        lesson: 'Bài học thực tế: Hãy lắng nghe nhân viên và đồng nghiệp nhiều hơn. Áp dụng phong cách quản trị "lãnh đạo phục vụ". Trong bán hàng và marketing, hãy tập trung vào giá trị cảm xúc và giải quyết nỗi đau (pain point) của khách hàng thay vì chỉ bán tính năng.'
    },
    {
        id: 3,
        title: 'Tập 03: DĨ BẤT BIẾN, ỨNG VẠN BIẾN',
        videoId: '6xLCyzf0LuQ',
        image: 'assets/ho_chi_minh_style_3.png',
        detail: 'Câu nói nổi tiếng Bác Hồ dặn cụ Huỳnh Thúc Kháng trước khi sang Pháp. "Dĩ bất biến" là giữ vững nguyên tắc, mục tiêu cuối cùng. "Ứng vạn biến" là sự linh hoạt, mềm dẻo trong cách thức thực hiện. Đây là triết lý chiến lược hoàn hảo cho thời đại VUCA (Biến động, Bất định, Phức tạp, Mơ hồ).',
        analysis: 'Trong kinh doanh, "bất biến" là tầm nhìn, sứ mệnh và giá trị cốt lõi của công ty. "Vạn biến" là mô hình kinh doanh, chiến lược marketing, và cách thức vận hành. Startup hay tập đoàn lớn đều cần giữ vững cái lõi đạo đức kinh doanh, nhưng phải linh hoạt thay đổi sản phẩm/dịch vụ theo biến động của thị trường.',
        lesson: 'Bài học thực tế: Đừng bao giờ thỏa hiệp với giá trị cốt lõi (sự chính trực, chất lượng). Tuy nhiên, đừng cứng nhắc bảo thủ với một quy trình cũ nếu nó không còn hiệu quả. Hãy linh hoạt đổi mới phương pháp làm việc để đạt được mục tiêu chung.'
    },
    {
        id: 4,
        title: 'Tập 04: LẤY THẾ THẮNG LỰC',
        videoId: '6Irz3fVfVws',
        image: 'assets/ho_chi_minh_style_1.png',
        detail: 'Một nghệ thuật quân sự tài tình của Việt Nam: khi lực lượng ta yếu hơn địch, ta dùng "Thế" để chiến thắng. "Thế" là thời cơ, là địa lợi, là lòng dân. Trong thương trường, doanh nghiệp nhỏ (lực yếu) hoàn toàn có thể thắng tập đoàn lớn (lực mạnh) nếu biết tạo "thế".',
        analysis: 'Khái niệm "Thế" tương đương với Lợi thế cạnh tranh ngách (Niche advantage) và Nắm bắt xu hướng (Trend). Một startup công nghệ không có nhiều vốn (lực yếu) nhưng đi đầu trong xu hướng AI (Thế mạnh) sẽ dễ dàng thu hút đầu tư và đánh bại các ông lớn chậm chạp.',
        lesson: 'Bài học thực tế: Thay vì đối đầu trực diện với đối thủ mạnh hơn bằng cuộc chiến về giá (lực), hãy tìm ra điểm khác biệt độc đáo (USP), chọn đúng thời điểm tung ra sản phẩm và tận dụng nền tảng mạng xã hội để tạo "thế" lan truyền.'
    },
    {
        id: 5,
        title: 'Tập 05: SÁNH VAI VỚI CÁC CƯỜNG QUỐC NĂM CHÂU',
        videoId: 'a1m0kXl2VXs',
        image: 'assets/ho_chi_minh_style_3.png',
        detail: 'Khát vọng cháy bỏng của Cụ Hồ là đưa Việt Nam sánh vai với các cường quốc. Trong bối cảnh hội nhập, đây là lời hiệu triệu các doanh nghiệp Việt Nam tự tin bước ra thế giới, xuất khẩu sản phẩm và trí tuệ Việt, khẳng định vị thế quốc gia.',
        analysis: 'Tư duy "Go Global" là bắt buộc để doanh nghiệp phát triển bứt phá. Phân tích thành công của FPT hay Viettel cho thấy: Người Việt hoàn toàn đủ năng lực cạnh tranh toàn cầu nếu có khát vọng lớn, dám nghĩ dám làm và chuẩn hóa sản phẩm theo tiêu chuẩn quốc tế.',
        lesson: 'Bài học thực tế: Nâng cao tiêu chuẩn công việc của bản thân lên mức quốc tế (học ngoại ngữ, cập nhật công nghệ toàn cầu). Xây dựng sản phẩm không chỉ phục vụ thị trường nội địa mà phải nhắm đến chất lượng xuất khẩu.'
    },
    {
        id: 6,
        title: 'Tập 06: GIAO LƯU VÀ HỎI ĐÁP',
        videoId: '92aCrbTLTSk',
        image: 'assets/ho_chi_minh_style_2.png',
        detail: 'Tập này tập trung vào việc giải đáp các thắc mắc thực tiễn từ người nghe về việc ứng dụng phong cách Cụ Hồ vào khởi nghiệp và quản lý. Tầm quan trọng của việc đối thoại cởi mở và tư duy phản biện.',
        analysis: 'Giao lưu hỏi đáp đại diện cho Văn hóa mở và Tổ chức học tập (Learning Organization). Trong một doanh nghiệp hiện đại, việc lãnh đạo sẵn sàng đối thoại, gỡ rối cho nhân viên sẽ tạo ra một môi trường làm việc minh bạch và sáng tạo.',
        lesson: 'Bài học thực tế: Luôn giữ tinh thần cầu thị. Khuyến khích văn hóa phản hồi (Feedback culture) trong công ty. Đừng ngại đặt câu hỏi khi không biết, và luôn sẵn sàng giải đáp để nâng đỡ người đi sau.'
    },
    {
        id: 7,
        title: 'Tập OFFLINE: NGHỊ QUYẾT 68 & KỶ NGUYÊN VƯƠN MÌNH',
        videoId: 'bZbwaC25eVg',
        image: 'assets/ho_chi_minh_style_3.png',
        detail: 'Buổi chia sẻ offline đặc biệt về kỷ nguyên vươn mình của dân tộc, kết hợp tinh thần thời đại (Nghị quyết 68) với những bài học lịch sử cốt lõi. Nhấn mạnh sự chuyển mình mạnh mẽ của nền kinh tế số.',
        analysis: 'Doanh nghiệp cần bám sát các định hướng vĩ mô và chính sách quốc gia để định hình chiến lược. "Kỷ nguyên vươn mình" đòi hỏi sự chuyển đổi số toàn diện và một tư duy đột phá, dám vượt qua các giới hạn truyền thống.',
        lesson: 'Bài học thực tế: Liên tục cập nhật các xu hướng vĩ mô (chuyển đổi số, AI, kinh tế xanh). Sẵn sàng tâm thế đổi mới bản thân để không bị bỏ lại phía sau trong kỷ nguyên mới.'
    },
    {
        id: 8,
        title: 'Tập ĐẶC BIỆT: Việt Nam chẳng có gì, chỉ có hành trang duy nhất là lịch sử',
        videoId: 'pgqga6kE38s',
        image: 'assets/ho_chi_minh_style_1.png',
        detail: 'Tập đúc kết series: Sức mạnh lớn nhất của chúng ta không phải là công nghệ hay vốn liếng, mà chính là chiều dài lịch sử hào hùng, tinh thần bất khuất và văn hóa đậm đà bản sắc. Đó là hành trang độc nhất vô nhị khi bước ra thế giới.',
        analysis: 'Trong Marketing hiện đại, đây chính là Sức mạnh của Câu chuyện thương hiệu (Brand Storytelling) dựa trên yếu tố văn hóa (Cultural Heritage). Khách hàng quốc tế mua sản phẩm Việt không chỉ vì tính năng mà vì câu chuyện đằng sau nó.',
        lesson: 'Bài học thực tế: Hãy tự hào về bản sắc văn hóa của mình. Khi xây dựng thương hiệu, hãy lồng ghép các yếu tố văn hóa lịch sử đặc sắc để tạo ra sự khác biệt không thể sao chép trên thị trường quốc tế.'
    }
];

export default episodes;
