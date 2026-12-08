import { SkinCondition } from "@/types/derma";

export const SKIN_CONDITIONS: SkinCondition[] = [
  {
    id: "mun-viem",
    name: "Mụn viêm / Mụn trứng cá",
    shortLabel: "Mụn viêm",
    group: "facial",
    isMedicalCondition: false,
    severityHint: "Chăm sóc chuyên sâu, đi khám nếu mụn bọc nang nặng",
    keywords: [
      "mun",
      "mun viem",
      "mun boc",
      "mun mu",
      "mun sung",
      "mun an",
      "mun dau den",
      "noi mun",
      "trung ca",
      "acne",
      "sung do",
    ],
    summary:
      "Lỗ chân lông bị bít tắc bởi bã nhờn và tế bào chết, tạo môi trường cho vi khuẩn C. acnes phát triển gây sưng viêm.",
    causes: [
      "Tăng tiết bã nhờn quá mức do nội tiết, căng thẳng hoặc thời tiết nóng ẩm.",
      "Sừng hóa cổ nang lông làm tắc nghẽn lỗ chân lông.",
      "Làm sạch chưa kỹ hoặc dùng sản phẩm có kết cấu quá đặc gây bí da.",
    ],
    symptoms: [
      "Nốt mụn sưng đỏ, chạm vào hơi đau hoặc có đầu mủ trắng.",
      "Thường tập trung ở vùng chữ T, hai bên má hoặc quai hàm.",
      "Dễ để lại vết thâm đỏ hoặc sẹo lõm nếu tự ý nặn.",
    ],
    recommendedIngredients: [
      {
        name: "Salicylic Acid (BHA 0.5% - 2%)",
        reason: "Tan trong dầu, đi sâu làm sạch lỗ chân lông và giảm viêm hiệu quả.",
      },
      {
        name: "Niacinamide (4% - 10%)",
        reason: "Hỗ trợ kiềm dầu, làm dịu nốt đỏ và hạn chế thâm sau mụn.",
      },
      {
        name: "Zinc PCA",
        reason: "Điều tiết tuyến bã nhờn và hỗ trợ kháng khuẩn nhẹ nhàng.",
      },
      {
        name: "Panthenol (Vitamin B5) / Madecassoside",
        reason: "Phục hồi hàng rào da khi đang dùng hoạt chất trị mụn.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Dầu khoáng nặng / Dầu dừa nguyên chất",
        reason: "Dễ gây bít tắc lỗ chân lông, làm bùng phát thêm mụn ẩn và mụn viêm.",
      },
      {
        name: "Cồn khô nồng độ cao & hạt scrub thô",
        reason: "Làm tổn thương bề mặt da và kích thích phản ứng viêm mạnh hơn.",
      },
    ],
    careTips: [
      "Rửa mặt 2 lần/ngày bằng sữa rửa mặt dịu nhẹ có pH khoảng 5.5.",
      "Tuyệt đối không dùng tay nặn mụn khi nhân chưa gom cồi.",
      "Thay vỏ gối định kỳ 1 tuần/lần và dùng kem chống nắng mỏng nhẹ không gây bít tắc.",
    ],
    whenToSeeDoctor: [
      "Mụn nang, mụn bọc kích thước lớn, đau nhức sâu dưới da.",
      "Mụn lan rộng nhanh, xuất hiện nhiều sẹo rỗ hoặc không cải thiện sau 8 tuần tự chăm sóc.",
    ],
  },
  {
    id: "da-dau",
    name: "Da dầu / Lỗ chân lông to",
    shortLabel: "Da dầu",
    group: "facial",
    isMedicalCondition: false,
    severityHint: "Kiểm soát dầu thừa & cấp nước cân bằng",
    keywords: [
      "da dau",
      "nhon",
      "bong dau",
      "do dau",
      "vung chu t",
      "lo chan long to",
      "dau thua",
      "bi da",
      "oily",
    ],
    summary:
      "Tuyến bã nhờn hoạt động mạnh khiến bề mặt da nhanh bóng nhờn, lỗ chân lông giãn nở và dễ sinh mụn đầu đen.",
    causes: [
      "Yếu tố cơ địa và khí hậu nóng ẩm kích thích tiết dầu liên tục.",
      "Thiếu nước tầng biểu bì khiến da phải tiết thêm dầu để tự bảo vệ.",
      "Rửa mặt quá nhiều lần hoặc dùng chất tẩy rửa mạnh gây mất cân bằng màng ẩm.",
    ],
    symptoms: [
      "Da bóng nhờn rõ rệt sau 2–3 giờ rửa mặt, đặc biệt vùng trán và mũi.",
      "Lỗ chân lông nhìn thấy rõ, dễ xuất hiện sợi bã nhờn.",
      "Lớp kem chống nắng hoặc trang điểm nhanh xuống tông, dễ trôi.",
    ],
    recommendedIngredients: [
      {
        name: "Niacinamide",
        reason: "Cân bằng lượng dầu tiết ra và hỗ trợ thu nhỏ cảm quan lỗ chân lông.",
      },
      {
        name: "BHA (Salicylic Acid)",
        reason: "Hòa tan dầu thừa tích tụ sâu trong nang lông.",
      },
      {
        name: "Hyaluronic Acid dạng mỏng nhẹ",
        reason: "Cấp nước tức thì mà không gây nhờn rít bề mặt.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Chất tẩy rửa gốc sulfate quá mạnh (SLS)",
        reason: "Làm khô căng bề mặt, kích hoạt cơ chế tiết dầu bù mạnh hơn.",
      },
      {
        name: "Kem dưỡng dạng sáp đặc chứa nhiều bơ thực vật",
        reason: "Gây nặng mặt và bít tắc lỗ chân lông.",
      },
    ],
    careTips: [
      "Ưu tiên kết cấu dạng gel, lotion hoặc serum thấm nhanh.",
      "Dùng giấy thấm dầu chấm nhẹ thay vì rửa mặt quá 2 lần mỗi ngày.",
      "Tẩy tế bào chết hóa học nhẹ nhàng 2–3 lần/tuần.",
    ],
    whenToSeeDoctor: [
      "Da vừa đổ dầu nhiều vừa bong vảy đỏ ngứa quanh cánh mũi, chân mày (nghi ngờ viêm da tiết bã).",
    ],
  },
  {
    id: "da-kho",
    name: "Da khô / Thiếu ẩm bong tróc",
    shortLabel: "Da khô / thiếu ẩm",
    group: "facial",
    isMedicalCondition: false,
    severityHint: "Cấp ẩm đa tầng & khóa ẩm phục hồi hàng rào lipid",
    keywords: [
      "da kho",
      "kho cang",
      "bong troc",
      "thieu am",
      "moc mat",
      "nut ne",
      "san sui",
      "kho rat",
      "dry",
    ],
    summary:
      "Hàng rào lipid bị suy yếu làm tăng tốc độ thoát hơi nước qua biểu bì, khiến da căng rát, kém mịn và dễ xuất hiện nếp nhăn mảnh.",
    causes: [
      "Ngồi điều hòa nhiều giờ, thời tiết hanh khô hoặc rửa mặt bằng nước quá nóng.",
      "Thiếu hụt Ceramide và các yếu tố giữ ẩm tự nhiên (NMF) trên bề mặt da.",
      "Lạm dụng hoạt chất tẩy da chết hoặc sữa rửa mặt tạo bọt mạnh.",
    ],
    symptoms: [
      "Cảm giác căng tức sau khi rửa mặt, bề mặt da sần sùi, kém đàn hồi.",
      "Xuất hiện vảy khô nhỏ quanh khóe miệng, cánh mũi hoặc hai bên má.",
      "Lớp nền trang điểm dễ bị mốc, không tiệp vào da.",
    ],
    recommendedIngredients: [
      {
        name: "Hyaluronic Acid đa phân tử",
        reason: "Ngậm nước và cấp ẩm sâu cho nhiều tầng biểu bì.",
      },
      {
        name: "Ceramide & Cholesterol",
        reason: "Tái thiết lớp màng lipid giúp giảm thất thoát nước.",
      },
      {
        name: "Glycerin & Panthenol (B5)",
        reason: "Hút ẩm bền vững và làm dịu cảm giác khô rát.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Cồn khô (Alcohol Denat) ở đầu bảng thành phần",
        reason: "Bay hơi nhanh kéo theo độ ẩm tự nhiên của da.",
      },
      {
        name: "Hương liệu nồng & tinh dầu bạc hà",
        reason: "Dễ gây châm chích trên nền da đang thiếu ẩm.",
      },
    ],
    careTips: [
      "Thoa serum và kem dưỡng ngay trong vòng 1 phút sau khi rửa mặt khi da còn hơi ẩm.",
      "Hạn chế rửa mặt bằng nước nóng, ưu tiên nước mát hoặc ấm nhẹ.",
      "Uống đủ nước và có thể dùng máy tạo ẩm trong phòng điều hòa.",
    ],
    whenToSeeDoctor: [
      "Da khô nứt kèm mảng đỏ ngứa dữ dội kéo dài (có thể chuyển sang chàm hoặc viêm da cơ địa).",
    ],
  },
  {
    id: "tham-nam",
    name: "Thâm mụn / Nám & Không đều màu",
    shortLabel: "Thâm nám",
    group: "facial",
    isMedicalCondition: false,
    severityHint: "Ức chế sắc tố kết hợp chống nắng nghiêm ngặt",
    keywords: [
      "tham",
      "nam",
      "tan nhang",
      "sam da",
      "khong deu mau",
      "dom nau",
      "tham mun",
      "xi mau",
      "melasma",
    ],
    summary:
      "Tăng sinh melanin cục bộ sau viêm (thâm mụn) hoặc do tia UV và nội tiết (nám, tàn nhang) làm bề mặt da kém rạng rỡ.",
    causes: [
      "Tác động kéo dài của tia UVA/UVB khi không chống nắng đủ lượng.",
      "Phản ứng tăng sắc tố sau tổn thương mụn viêm hoặc kích ứng.",
      "Thay đổi nội tiết tố và quá trình lão hóa tự nhiên.",
    ],
    symptoms: [
      "Đốm nâu, mảng sạm đối xứng ở gò má, trán hoặc các vết thâm tối màu sau mụn.",
      "Sắc da tổng thể xỉn màu, thiếu sức sống.",
    ],
    recommendedIngredients: [
      {
        name: "Vitamin C (L-Ascorbic Acid / Dẫn xuất ổn định)",
        reason: "Chống oxy hóa mạnh, làm sáng da và mờ vết thâm mới.",
      },
      {
        name: "Thiamidol / Arbutin / Tranexamic Acid",
        reason: "Ức chế enzyme tyrosinase giúp giảm hình thành melanin tại gốc.",
      },
      {
        name: "Niacinamide",
        reason: "Ngăn chặn vận chuyển túi sắc tố lên bề mặt biểu bì.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Sản phẩm tẩy trắng cấp tốc không rõ nguồn gốc (chứa Corticoid/Thủy ngân)",
        reason: "Gây bào mòn da, giãn mao mạch và bật nám nặng hơn về sau.",
      },
      {
        name: "Tẩy tế bào chết quá dày khi không chống nắng kỹ",
        reason: "Khiến da nhạy cảm ánh sáng và dễ sạm ngược.",
      },
    ],
    careTips: [
      "Chống nắng phổ rộng SPF 50+ PA++++ mỗi ngày là bước quan trọng nhất.",
      "Kiên trì sử dụng hoạt chất làm sáng tối thiểu 8–12 tuần để thấy hiệu quả rõ rệt.",
      "Kết hợp che chắn vật lý (mũ rộng vành, khẩu trang chống UV) khi ra nắng.",
    ],
    whenToSeeDoctor: [
      "Nám chân sâu lan rộng nhanh hoặc xuất hiện đốm sắc tố thay đổi hình dạng, màu sắc bất thường.",
    ],
  },
  {
    id: "da-nhay-cam",
    name: "Da nhạy cảm / Dễ kích ứng",
    shortLabel: "Da nhạy cảm",
    group: "facial",
    isMedicalCondition: false,
    severityHint: "Tối giản chu trình & ưu tiên phục hồi dịu nhẹ",
    keywords: [
      "nhay cam",
      "kich ung",
      "do mat",
      "cham chich",
      "di ung",
      "nong rat",
      "mong do",
      "sensitive",
      "ngứa mặt",
      "ngua mat",
    ],
    summary:
      "Hàng rào bảo vệ da mỏng yếu khiến các đầu dây thần kinh dễ phản ứng quá mức với mỹ phẩm, thời tiết hoặc khói bụi.",
    causes: [
      "Bẩm sinh có hàng rào biểu bì mỏng hoặc tiền sử dùng treatment mạnh, kem trộn.",
      "Thay đổi nhiệt độ đột ngột, ô nhiễm không khí hoặc stress kéo dài.",
      "Sử dụng sản phẩm chứa hương liệu, tinh dầu hoặc chất bảo quản dễ gây dị ứng.",
    ],
    symptoms: [
      "Da dễ ửng đỏ, nóng bừng hoặc châm chích khi thoa sản phẩm mới.",
      "Thường đi kèm cảm giác khô căng hoặc ngứa râm ran.",
    ],
    recommendedIngredients: [
      {
        name: "Panthenol (Vitamin B5) 5%",
        reason: "Làm dịu cảm giác châm chích và thúc đẩy tái tạo biểu bì.",
      },
      {
        name: "Madecassoside (Chiết xuất rau má)",
        reason: "Kháng viêm nhẹ nhàng và giảm ửng đỏ nhanh chóng.",
      },
      {
        name: "Ceramide & Shea Butter tinh khiết",
        reason: "Gia cố hàng rào bảo vệ tự nhiên của da.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Hương liệu tổng hợp (Fragrance) & Tinh dầu (Essential Oils)",
        reason: "Là nhóm tác nhân hàng đầu gây kích ứng tiếp xúc.",
      },
      {
        name: "AHA/BHA/Retinol nồng độ cao khi da đang đỏ rát",
        reason: "Làm trầm trọng thêm tình trạng tổn thương hàng rào da.",
      },
    ],
    careTips: [
      "Áp dụng quy trình tối giản 3 bước: Làm sạch dịu nhẹ – Phục hồi – Chống nắng.",
      "Luôn thử sản phẩm mới trên vùng da nhỏ sau tai hoặc quai hàm trong 48 giờ.",
      "Ưu tiên dược mỹ phẩm không hương liệu, đã kiểm nghiệm trên da nhạy cảm.",
    ],
    whenToSeeDoctor: [
      "Mặt sưng nề, nổi mề đay, đỏ rát kéo dài nhiều ngày hoặc nghi ngờ viêm da tiếp xúc dị ứng.",
    ],
  },
  {
    id: "nam-da-dau",
    name: "Nấm da đầu / Gàu mảng dai dẳng",
    shortLabel: "Nấm da đầu",
    group: "dermatology",
    isMedicalCondition: true,
    severityHint: "Bệnh lý da liễu – Cần khám bác sĩ nếu rụng tóc mảng hoặc chảy dịch",
    keywords: [
      "nam da dau",
      "gau mang",
      "ngua da dau",
      "vay trang",
      "rung toc",
      "da dau bong troc",
      "nam toc",
      "viem da dau",
      "gau nhieu",
    ],
    summary:
      "Tình trạng phát triển quá mức của vi nấm (như Malassezia hoặc nấm sợi Trichophyton) trên da đầu gây ngứa dữ dội, bong vảy mảng và có thể kèm rụng tóc.",
    causes: [
      "Độ ẩm cao, để tóc ướt đi ngủ hoặc đội mũ bảo hiểm bí hơi lâu ngày.",
      "Dùng chung lược, khăn tắm, mũ với người đang nhiễm nấm.",
      "Rối loạn tiết bã nhờn tạo nguồn dinh dưỡng cho nấm men phát triển.",
    ],
    symptoms: [
      "Ngứa da đầu nhiều, đặc biệt khi đổ mồ hôi.",
      "Xuất hiện gàu thành từng mảng trắng/vàng bám sát chân tóc hoặc da đầu đỏ rát.",
      "Có thể thấy nốt sần nhỏ, vùng tóc gãy rụng loang lổ ở trường hợp nấm sợi.",
    ],
    recommendedIngredients: [
      {
        name: "Ketoconazole (1% - 2%)",
        reason: "Hoạt chất kháng nấm phổ rộng giúp ức chế màng tế bào vi nấm hiệu quả.",
      },
      {
        name: "Selenium Sulfide (1% - 2.5%)",
        reason: "Giảm tốc độ tăng sinh nấm Malassezia và làm sạch vảy gàu mảng.",
      },
      {
        name: "Piroctone Olamine & Salicylic Acid",
        reason: "Hỗ trợ kiểm soát vi nấm dịu nhẹ và bong lớp vảy sừng bám da đầu.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Dầu gội chứa quá nhiều dầu dưỡng nặng (Silicone/Dầu dừa) bôi sát chân tóc",
        reason: "Gây bết ẩm da đầu, tạo môi trường thuận lợi cho nấm tái phát.",
      },
      {
        name: "Tự ý bôi thuốc mỡ chứa Corticoid mạnh lên da đầu",
        reason: "Có thể làm nấm lan rộng hơn và gây teo da đầu.",
      },
    ],
    careTips: [
      "Sấy khô hoàn toàn chân tóc ngay sau khi gội, không để tóc ẩm đi ngủ.",
      "Khi dùng dầu gội kháng nấm, ủ bọt trên da đầu 3–5 phút rồi xả sạch; dùng 2–3 lần/tuần.",
      "Giặt sạch vỏ gối, vệ sinh lót mũ bảo hiểm thường xuyên và không dùng chung lược.",
    ],
    whenToSeeDoctor: [
      "Xuất hiện mảng rụng tóc tròn, sưng đỏ có mủ hoặc đóng vảy tiết dày.",
      "Không cải thiện sau 2–4 tuần dùng dầu gội hỗ trợ kháng nấm không kê đơn.",
      "Trẻ em có dấu hiệu nấm da đầu (thường cần thuốc uống kháng nấm theo chỉ định bác sĩ).",
    ],
  },
  {
    id: "nam-tay",
    name: "Nấm tay / Tổ đỉa (Mụn nước lòng bàn tay)",
    shortLabel: "Nấm tay / Tổ đỉa",
    group: "dermatology",
    isMedicalCondition: true,
    severityHint: "Bệnh lý da liễu – Cần phân biệt nấm da tay và tổ đỉa tại phòng khám",
    keywords: [
      "nam tay",
      "to dia",
      "mun nuoc",
      "ke ngon tay",
      "bong da tay",
      "ngua long ban tay",
      "nut ke tay",
      "ngua tay",
      "nam da tay",
    ],
    summary:
      "Tổn thương thường gặp ở lòng bàn tay, rìa và kẽ ngón tay với biểu hiện ngứa, mụn nước sâu hoặc bong vảy khô nứt; cần phân biệt rõ giữa nhiễm nấm da tay và chàm tổ đỉa.",
    causes: [
      "Tiếp xúc thường xuyên với nước, xà phòng, hóa chất tẩy rửa làm hỏng hàng rào da tay.",
      "Nhiễm vi nấm sợi ở kẽ tay hoặc phản ứng dị ứng/cơ địa chàm tổ đỉa.",
      "Đổ mồ hôi tay nhiều và môi trường làm việc ẩm ướt.",
    ],
    symptoms: [
      "Nổi mụn nước nhỏ nằm sâu dưới da ở rìa ngón tay hoặc lòng bàn tay, rất ngứa.",
      "Da tay khô ráp, bong vảy thành mảng, nứt nẻ đau rát khi cử động.",
      "Tổn thương có xu hướng tái phát theo mùa hoặc khi tiếp xúc hóa chất.",
    ],
    recommendedIngredients: [
      {
        name: "Glycerin, Petrolatum & Ceramide",
        reason: "Tạo màng bảo vệ da tay, giảm mất nước và hạn chế kích ứng từ hóa chất.",
      },
      {
        name: "Niacinamide & Panthenol (B5)",
        reason: "Làm dịu ngứa, hỗ trợ phục hồi các vết nứt nhỏ trên da tay.",
      },
      {
        name: "Hoạt chất kháng nấm (Clotrimazole / Ketoconazole - khi bác sĩ xác định nấm)",
        reason: "Tiêu diệt vi nấm gây bệnh nếu đúng nguyên nhân là nấm da tay.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Nước rửa chén, bột giặt tiếp xúc trực tiếp không mang găng tay",
        reason: "Phá hủy hoàn toàn lớp lipid bảo vệ, khiến mụn nước và vết nứt nặng hơn.",
      },
      {
        name: "Chọc vỡ mụn nước hoặc ngâm tay nước muối đặc/lá cây không rõ vệ sinh",
        reason: "Rất dễ gây bội nhiễm vi khuẩn, mưng mủ.",
      },
    ],
    careTips: [
      "Đeo găng tay lót cotton bên trong khi rửa bát, giặt đồ hoặc tiếp xúc hóa chất.",
      "Thoa kem dưỡng phục hồi không mùi ngay sau mỗi lần rửa tay.",
      "Giữ kẽ ngón tay khô thoáng, lau nhẹ bằng khăn mềm thay vì chà xát.",
    ],
    whenToSeeDoctor: [
      "Cần bác sĩ da liễu soi nấm để phân biệt chính xác nấm tay (dùng kháng nấm) hay tổ đỉa (chàm), tránh bôi sai thuốc.",
      "Vùng tay sưng nóng, mụn nước đục mủ, chảy dịch vàng hoặc đau nhức nhiều.",
    ],
  },
  {
    id: "nut-ne-got-chan",
    name: "Nứt nẻ gót chân / Dày sừng bàn chân",
    shortLabel: "Nứt nẻ gót chân",
    group: "dermatology",
    isMedicalCondition: false,
    severityHint: "Dưỡng ẩm chứa Urea nồng độ phù hợp; khám ngay nếu chảy máu hoặc bị tiểu đường",
    keywords: [
      "got chan",
      "nut ne got",
      "nut got",
      "chai san",
      "kho chan",
      "bong da chan",
      "day sung",
      "ban chan",
    ],
    summary:
      "Lớp sừng vùng gót chân dày lên và mất độ đàn hồi do thiếu ẩm, áp lực trọng lượng cơ thể và ma sát, dẫn đến các khe nứt khô ráp.",
    causes: [
      "Vùng da gót chân không có tuyến bã nhờn nên rất dễ mất ẩm.",
      "Thói quen đi chân trần, mang dép hở gót hoặc đứng lâu nhiều giờ.",
      "Thời tiết khô lạnh hoặc ngâm chân nước quá nóng làm khô lớp biểu bì.",
    ],
    symptoms: [
      "Viền gót chân khô trắng, sờ thấy cứng và thô ráp.",
      "Xuất hiện các đường nứt nông đến sâu, có thể đau rát khi đi lại.",
    ],
    recommendedIngredients: [
      {
        name: "Urea (10% - 25%)",
        reason: "Vừa hút ẩm sâu vừa làm mềm và bạt nhẹ lớp sừng chai cứng hiệu quả nhất cho gót chân.",
      },
      {
        name: "Ceramide & Lactic Acid",
        reason: "Tăng cường độ mềm mại và phục hồi hàng rào ẩm vùng da dày.",
      },
      {
        name: "Chiết xuất Nghệ / Vitamin E / Petrolatum",
        reason: "Hỗ trợ làm dịu vết nứt nông và khóa ẩm qua đêm.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Dùng dao cạo hoặc đá bọt mài quá mạnh",
        reason: "Gây trầy xước sâu, dễ nhiễm trùng đặc biệt ở người lớn tuổi.",
      },
      {
        name: "Ngâm chân nước quá nóng với xà phòng kiềm mạnh",
        reason: "Làm mất hết độ ẩm tự nhiên của bàn chân.",
      },
    ],
    careTips: [
      "Ngâm chân nước ấm khoảng 5–10 phút, thấm khô rồi thoa ngay kem chứa Urea.",
      "Mang tất cotton mỏng sau khi bôi kem vào buổi tối để tăng hiệu quả khóa ẩm gấp đôi.",
      "Hạn chế đi chân đất trên nền gạch cứng; ưu tiên giày dép có đệm gót êm.",
    ],
    whenToSeeDoctor: [
      "Vết nứt sâu chảy máu, sưng đỏ, rỉ dịch hoặc đau nhiều khi bước đi.",
      "Người mắc bệnh tiểu đường hoặc suy giảm tuần hoàn chân cần khám bác sĩ trước khi xử lý vết nứt.",
    ],
  },
  {
    id: "viem-da-co-dia",
    name: "Viêm da cơ địa / Chàm (Eczema)",
    shortLabel: "Viêm da cơ địa / Chàm",
    group: "dermatology",
    isMedicalCondition: true,
    severityHint: "Bệnh lý mạn tính – Cần phác đồ bác sĩ trong đợt bùng phát cấp",
    keywords: [
      "viem da",
      "viem da co dia",
      "cham",
      "eczema",
      "man do",
      "ngua du doi",
      "day da",
      "di ung co dia",
      "kho ngua",
      "atopic",
    ],
    summary:
      "Bệnh lý viêm da mạn tính liên quan đến suy giảm hàng rào bảo vệ da và phản ứng miễn dịch, đặc trưng bởi các đợt da khô đỏ, ngứa nhiều và dễ tái phát.",
    causes: [
      "Yếu tố di truyền làm thiếu hụt protein filaggrin và lipid gian bào.",
      "Tác nhân kích hoạt: thời tiết hanh khô, mạt bụi, phấn hoa, xà phòng hương liệu hoặc stress.",
      "Vòng xoắn ngứa – gãi làm tổn thương da ngày càng trầm trọng.",
    ],
    symptoms: [
      "Mảng da khô đỏ, sần sùi, ngứa nhiều (thường nặng hơn về đêm).",
      "Hay gặp ở nếp gấp khuỷu tay, khoeo chân, cổ, cổ tay hoặc má (ở trẻ nhỏ).",
      "Giai đoạn cấp có thể nổi mụn nước nhỏ rỉ dịch; mạn tính da dày sừng và thâm sạm.",
    ],
    recommendedIngredients: [
      {
        name: "Ceramide & Omega-6 (Dầu hoa anh thảo / Hạt nho)",
        reason: "Bù đắp lipid thiếu hụt và tái tạo hàng rào da bị tổn thương.",
      },
      {
        name: "Yến mạch keo (Colloidal Oatmeal) & Licochalcone A",
        reason: "Làm dịu cơn ngứa và giảm đỏ viêm an toàn cho cả da rất nhạy cảm.",
      },
      {
        name: "Glycerin, Vaseline & Shea Butter",
        reason: "Dưỡng ẩm chuyên sâu, cắt giảm tần suất bùng phát đợt chàm.",
      },
    ],
    ingredientsToAvoid: [
      {
        name: "Xà phòng cục kiềm cao, sữa tắm tạo bọt chứa SLS và hương liệu",
        reason: "Làm mất màng ẩm và kích phát cơn ngứa ngay sau khi tắm.",
      },
      {
        name: "Tự ý mua thuốc bôi Corticoid dùng kéo dài không có đơn bác sĩ",
        reason: "Gây mỏng da, rạn da, rối loạn sắc tố và lệ thuộc thuốc.",
      },
    ],
    careTips: [
      "Tắm nước ấm vừa (không quá 10 phút) bằng dầu tắm/sữa tắm không xà phòng dành riêng cho da chàm.",
      "Áp dụng quy tắc '3 phút vàng': thoa kem dưỡng ẩm chuyên biệt ngay sau khi thấm khô người.",
      "Mặc quần áo cotton thoáng mềm, cắt ngắn móng tay để tránh trầy xước khi ngủ.",
    ],
    whenToSeeDoctor: [
      "Đợt bùng phát đỏ rát lan rộng, ngứa ảnh hưởng giấc ngủ cần thuốc kháng viêm kê đơn.",
      "Xuất hiện dấu hiệu bội nhiễm: rỉ dịch vàng, đóng vảy mật ong, sưng đau hoặc sốt.",
    ],
  },
];

export const CONDITION_MAP: Record<string, SkinCondition> = Object.fromEntries(
  SKIN_CONDITIONS.map((c) => [c.id, c])
);
