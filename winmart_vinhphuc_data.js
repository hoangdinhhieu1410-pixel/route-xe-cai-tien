// ═══════════════════════════════════════════════════════════
// VĨNH PHÚC — 107 cửa hàng Winmart + 2 Kho + Ecom T5
// Nguồn: Google Sheet "Địa chỉ win" + "vol T5"
// Trích xuất: 03/06/2026 (107 stores chính xác)
// ═══════════════════════════════════════════════════════════

const WINMART_VINH_PHUC = [
  { id: "VP001", name: "WM+ VPC 134B Trần Phú", lat: 21.319161, lng: 105.599033, district: "TP. Vĩnh Yên", address: "134B Trần Phú, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP002", name: "WM+ VPC 150 Chùa Cấm", lat: 21.240487, lng: 105.703094, district: "TP. Phúc Yên", address: "150 Chùa Cấm, Phường Trưng Nhị, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP003", name: "WM+ VPC 2 Nguyễn Văn Linh", lat: 21.278005, lng: 105.729454, district: "TP. Phúc Yên", address: "2 Nguyễn Văn Linh, Phường Xuân Hoà, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP004", name: "WM+ VPC 84 Tôn Đức Thắng", lat: 21.314245, lng: 105.616833, district: "TP. Vĩnh Yên", address: "84 Tôn Đức Thắng, Phường Khai Quang, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP005", name: "WM+ VPC 291 Mê Linh", lat: 21.3145, lng: 105.608, district: "TP. Vĩnh Yên", address: "291 Mê Linh, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP006", name: "WM+ VPC KHC 15 Nguyễn Tất Thành", lat: 21.3232141816331, lng: 105.603474703187, district: "TP. Vĩnh Yên", address: "Khu hành chính 15 Nguyễn Tất Thành, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP007", name: "WM+ VPC 141 Hùng Vương-Vĩnh Yên", lat: 21.3075179254473, lng: 105.584595692327, district: "TP. Vĩnh Yên", address: "141 Hùng Vương, Phường Tích Sơn, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP008", name: "WM+ VPC 38 Bà Triệu", lat: 21.314856, lng: 105.600316, district: "TP. Vĩnh Yên", address: "38 Bà Triệu, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP009", name: "WM+ VPC 82 Lý Thường Kiệt", lat: 21.3089009720257, lng: 105.571747457532, district: "TP. Vĩnh Yên", address: "82 Lý Thường Kiệt, Phường Đồng Tâm, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP010", name: "WM+ VPC Vinaconex Nguyễn Tất Thành", lat: 21.320819, lng: 105.595814, district: "TP. Vĩnh Yên", address: "SH 04, KĐT Vinaconex, Nguyễn Tất Thành, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP011", name: "WM+ VPC 301 Trường Chinh", lat: 21.279019, lng: 105.732448, district: "TP. Phúc Yên", address: "301 Trường Chinh, Phường Đồng Xuân, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP012", name: "WM+ VPC 9 Hai Bà Trưng", lat: 21.231182, lng: 105.710696, district: "TP. Phúc Yên", address: "9 Hai Bà Trưng, Phường Hùng Vương, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP013", name: "WM+ VPC 162 Trưng Trắc", lat: 21.240297, lng: 105.709019, district: "TP. Phúc Yên", address: "162 Trưng Trắc, Phường Trưng Trắc, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP014", name: "WM+ VPC 37 Chùa Hà", lat: 21.3234300378677, lng: 105.597369342163, district: "TP. Vĩnh Yên", address: "37 Chùa Hà, Xã Định Trung, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP015", name: "WM+ VPC 98 Nguyễn Trãi", lat: 21.228159, lng: 105.70565, district: "TP. Phúc Yên", address: "98 Nguyễn Trãi, Phường Hùng Vương, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP016", name: "WM+ VPC 50 Nguyễn Văn Linh", lat: 21.281883, lng: 105.72417, district: "TP. Phúc Yên", address: "Số 50 Nguyễn Văn Linh, Phường Xuân Hoà, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP017", name: "WM+ VPC Ngõ 14 Ngô Miễn, Phúc Yên", lat: 21.237137, lng: 105.724411, district: "TP. Phúc Yên", address: "Ngõ 14, đường Ngô Miễn, Xuân Mai 3, Phường Phúc Thắng, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP018", name: "WM+ VPC 19 Lê Xoay", lat: 21.308752, lng: 105.596726, district: "TP. Vĩnh Yên", address: "19 Lê Xoay, Phường Ngô Quyền, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP019", name: "WM+ VPC 41 Trần Hưng Đạo", lat: 21.2323055267333, lng: 105.705856323242, district: "TP. Phúc Yên", address: "Số 41 Đường Trần Hưng Đạo, Phường Hùng Vương, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP020", name: "WM+ VPC 45 Nguyễn Tất Thành", lat: 21.3076405, lng: 105.6246574, district: "TP. Vĩnh Yên", address: "Số 45 Đường Nguyễn Tất Thành, Phường Khai Quang, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP021", name: "WM+ VPC 81 Quang Trung", lat: 21.299768447876, lng: 105.56428527832, district: "TP. Vĩnh Yên", address: "81 Quang Trung, Phường Hội Hợp, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP022", name: "WM+ VPC 117 Đầm Vạc", lat: 21.30397, lng: 105.59931, district: "TP. Vĩnh Yên", address: "Số 117 Đường Đầm Vạc, Phường Đống Đa, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP023", name: "WM+ VPC 195 Nguyễn Viết Xuân", lat: 21.30657, lng: 105.60162, district: "TP. Vĩnh Yên", address: "Số nhà 195 Đường Nguyễn Viết Xuân, Phường Đống Đa, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP024", name: "WM+ VPC 205 Trần Phú", lat: 21.25992, lng: 105.71581, district: "TP. Phúc Yên", address: "Số 205 Đường Trần Phú, Phường Nam Viêm, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP025", name: "WM+ VPC 204 Lý Thường Kiệt", lat: 21.31636, lng: 105.56982, district: "TP. Vĩnh Yên", address: "Số 204 Đường Lý Thường Kiệt, Phường Đồng Tâm, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP026", name: "WM+ VPC TDP Mậu Thông, Vĩnh Yên", lat: 21.29989, lng: 105.62585, district: "TP. Vĩnh Yên", address: "Tổ dân phố Mậu Thông, Phường Khai Quang, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP027", name: "WM+ VPC CH5 The City Light", lat: 21.31554, lng: 105.6231, district: "TP. Vĩnh Yên", address: "Sàn thương mại dịch vụ CH5, Tòa The City Light, Đường Tôn Đức Thắng, Phường Khai Quang, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP028", name: "WM+ VPC 5 Ngô Gia Tự", lat: 21.32268, lng: 105.61129, district: "TP. Vĩnh Yên", address: "Số nhà 5 Đường Ngô Gia Tự, Phường Liên Bảo, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP029", name: "WM+ VPC L9-01 Khu đô thị VCI", lat: 21.3323, lng: 105.60015, district: "TP. Vĩnh Yên", address: "Căn L9-01 Khu đô thị VCI, Phường Định Trung, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP030", name: "WM+ VPC SH4 La Fortuna, Phạm Văn Đồng", lat: 21.31153, lng: 105.58655, district: "TP. Vĩnh Yên", address: "SH4, Chung cư La Fortuna, Đường Phạm Văn Đồng, Phường Tích Sơn, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP031", name: "WM+ VPC 105-106 Tòa B2 Khai Minh", lat: 21.31523, lng: 105.63143, district: "TP. Vĩnh Yên", address: "Căn 105+106 Tòa nhà B2 Khai Minh, TDP Minh Quyết, Phường Khai Quang, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP032", name: "WM+ VPC Nguyễn Lương Bằng, Vị Trù", lat: 21.2831622, lng: 105.6198945, district: "TP. Vĩnh Yên", address: "Đường Nguyễn Lương Bằng, Thôn Vị Trù, Xã Thanh Trù, Thành phố Vĩnh Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP033", name: "WM+ VPC Yên Điềm, Cao Minh", lat: 21.2949149, lng: 105.7141533, district: "TP. Phúc Yên", address: "Thôn Yên Điềm, Xã Cao Minh, Thành phố Phúc Yên, Tỉnh Vĩnh Phúc" },
  { id: "VP034", name: "WM+ PTO Ngô Miễn, Xuân Bến", lat: 21.238784999534, lng: 105.720524240544, district: "TP. Phúc Yên", address: "Đường Ngô Miễn, Tổ dân phố Xuân Bến, Phường Phúc Yên, Tỉnh Phú Thọ" },
  { id: "VP035", name: "WM+ VPC Khu 3 Thôn Đoài, Đường DT 305", lat: 21.2341661276013, lng: 105.574556866197, district: "H. Yên Lạc", address: "Khu 3, Thôn Đoài, Đường DT305, Thị Trấn Yên Lạc, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP036", name: "WM+ VPC Khu 3 Thôn Đoài, Đường DT 303", lat: 21.2346685652877, lng: 105.576484049643, district: "H. Yên Lạc", address: "Khu 3, thôn Đoài, Đường DT303, Thị Trấn Yên Lạc, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP037", name: "WM+ VPC TDP Quang Vinh, Bình Xuyên", lat: 21.31477, lng: 105.69018, district: "H. Bình Xuyên", address: "Tổ dân phố Quang Vinh, Thị trấn Bá Hiến, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP038", name: "WM+ VPC Ngã 5 Tam Hồng, Yên Lạc", lat: 21.22668, lng: 105.57185, district: "H. Yên Lạc", address: "Thôn Phù Lưu, Xã Tam Hồng, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP039", name: "WM+ PTO Đội Cấn, Vĩnh Tường", lat: 21.218018, lng: 105.515757, district: "H. Vĩnh Tường", address: "Số 101–103, Thôn Đội Cấn, Xã Vĩnh Tường, Tỉnh Phú Thọ" },
  { id: "VP040", name: "WM+ VPC TDP Độc Lập, Bình Xuyên", lat: 21.245675, lng: 105.621788, district: "H. Bình Xuyên", address: "Tổ dân phố Độc Lập, Thị Trấn Thanh Lãng, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP041", name: "WM+ VPC Chợ Hợp Châu, Tam Đảo", lat: 21.386811, lng: 105.610211, district: "H. Tam Đảo", address: "Thôn Đồi Thông, Thị trấn Hợp Châu, Huyện Tam Đảo, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP042", name: "WM+ VPC Giã Bàng, Yên Lạc", lat: 21.256292, lng: 105.546663, district: "H. Yên Lạc", address: "Khu 2, thôn Giã Bàng, Xã Tề Lỗ, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP043", name: "WM+ VPC Hoa Lư, Lập Thạch", lat: 21.431848, lng: 105.519842, district: "H. Lập Thạch", address: "Phố Hoa Lư, Thị Trấn Hoa Sơn, Huyện Lập Thạch, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP044", name: "WM+ VPC Bắc Cường, Vĩnh Tường", lat: 21.2590463, lng: 105.4899496, district: "H. Vĩnh Tường", address: "Thôn Bắc Cường, Thị Trấn Thổ Tang, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP045", name: "WM+ VPC Phố Lồ, Yên Lạc", lat: 21.211214, lng: 105.611909, district: "H. Yên Lạc", address: "Phố Lồ, Xã Nguyệt Đức, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP046", name: "WM+ VPC Trần Nguyên Hãn", lat: 21.250854, lng: 105.492082, district: "H. Vĩnh Tường", address: "Đường Trần Nguyên Hãn, Tổ dân phố Phương Viên, Thị Trấn Thổ Tang, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP047", name: "WM+ VPC TDP Tân Chiền, Lập Thạch", lat: 21.414263, lng: 105.462929, district: "H. Lập Thạch", address: "TDP Tân Chiền, Thị Trấn Lập Thạch, Huyện Lập Thạch, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP048", name: "WM+ VPC Khu Phố 1, Hương Canh", lat: 21.277552, lng: 105.647312, district: "H. Bình Xuyên", address: "Khu phố 1, Thị Trấn Hương Canh, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP049", name: "WM+ VPC Phố Me, Tam Dương", lat: 21.3770809173583, lng: 105.542129516602, district: "H. Tam Dương", address: "Phố Me, Thị Trấn Hợp Hòa, Huyện Tam Dương, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP050", name: "WM+ VPC Ngọc Động, Vĩnh Tường", lat: 21.2419644, lng: 105.5197214, district: "H. Vĩnh Tường", address: "Thôn Ngọc Động, Xã Bình Dương, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP051", name: "WM+ VPC TDP Cổ Độ, Bình Xuyên", lat: 21.3534965515137, lng: 105.631980895996, district: "H. Bình Xuyên", address: "TDP Cổ Độ, Tt Gia Khánh, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP052", name: "WM+ VPC Đại Đồng, Vĩnh Tường", lat: 21.27762, lng: 105.5046, district: "H. Vĩnh Tường", address: "Thôn 1, Xã Đại Đồng, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP053", name: "WM+ VPC Bồ Sao, Vĩnh Tường", lat: 21.2785038, lng: 105.4562992, district: "H. Vĩnh Tường", address: "Cổng Chợ Bồ Sao, Thôn Chùa, Xã Bồ Sao, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP054", name: "WM+ VPC Vọng Sơn, Lập Thạch", lat: 21.336792, lng: 105.461973, district: "H. Lập Thạch", address: "Thôn Vọng Sơn, Xã Triệu Đề, Huyện Lập Thạch, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP055", name: "WM+ VPC Hoàng Xá Đình, Vĩnh Tường", lat: 21.1904571, lng: 105.4921318, district: "H. Vĩnh Tường", address: "Thôn Hoàng Xá Đình, Xã Vĩnh Thịnh, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP056", name: "WM+ VPC Hoàng Đan, Tam Dương", lat: 21.33381, lng: 105.50413, district: "H. Tam Dương", address: "Thôn Vàng, Xã Hoàng Đan, Huyện Tam Dương, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP057", name: "WM+ VPC Khu 4 TT Tứ Trưng", lat: 21.2044429779053, lng: 105.52229309082, district: "H. Vĩnh Tường", address: "Khu 4, Thị Trấn Tứ Trưng, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP058", name: "WM+ VPC Thôn Chùa, Vĩnh Tường", lat: 21.19726, lng: 105.53233, district: "H. Vĩnh Tường", address: "Thôn Chùa, Xã Ngũ Kiên, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP059", name: "WM+ VPC Thọ Khánh, Tam Dương", lat: 21.2935884, lng: 105.5490973, district: "H. Tam Dương", address: "Thôn Thọ Khánh, Xã Hợp Thịnh, Huyện Tam Dương, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP060", name: "WM+ VPC Phố Kiệu, Vĩnh Tường", lat: 21.27895, lng: 105.52095, district: "H. Vĩnh Tường", address: "Phố Kiệu, Xã Chấn Hưng, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP061", name: "WM+ VPC Khu Phố 2, Hương Canh", lat: 21.2706165313721, lng: 105.650611877441, district: "H. Bình Xuyên", address: "Khu phố 2, Thị Trấn Hương Canh, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP062", name: "WM+ VPC Duy Phiên, Tam Dương", lat: 21.33908, lng: 105.55001, district: "H. Tam Dương", address: "Thôn Thượng, Xã Duy Phiên, Huyện Tam Dương, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP063", name: "WM+ VPC Xuân Húc 2, Vĩnh Tường", lat: 21.23336, lng: 105.53672, district: "H. Vĩnh Tường", address: "Thôn Xuân Húc 2, Xã Vân Xuân, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP064", name: "WM+ VPC Tảo Phú, Yên Lạc", lat: 21.2228, lng: 105.56673, district: "H. Yên Lạc", address: "Thôn Tảo Phú, Xã Tam Hồng, Huyện Yên Lạc, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP065", name: "WM+ VPC TDP Trại Dật, Bình Xuyên", lat: 21.24317, lng: 105.66705, district: "H. Bình Xuyên", address: "TDP Trại Dật, Thị trấn Đạo Đức, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP066", name: "WM+ VPC Lê Xoay, TT Vĩnh Tường", lat: 21.21829, lng: 105.511, district: "H. Vĩnh Tường", address: "Đường Lê Xoay, Khu 3, Thị Trấn Vĩnh Tường, Huyện Vĩnh Tường, Tỉnh Vĩnh Phúc, Việt Nam" },
  { id: "VP067", name: "WM+ VPC Khu Trung Tâm, Lãng Công", lat: 21.47009, lng: 105.37652, district: "H. Sông Lô", address: "Khu Trung Tâm, Thôn Phú Cường, Xã Lãng Công, Huyện Sông Lô" },
  { id: "VP068", name: "WM+ VPC Khu Chợ Đầm, Thái Hòa", lat: 21.4477011076676, lng: 105.525711886427, district: "H. Lập Thạch", address: "Khu Chợ Đầm, Xã Thái Hòa, Huyện Lập Thạch, Tỉnh Vĩnh Phúc" },
  { id: "VP069", name: "WM+ VPC TDP Then, TT Tam Sơn", lat: 21.41754, lng: 105.40269, district: "H. Sông Lô", address: "KV Cây Xanh, TDP Then, Thị trấn Tam Sơn, Huyện Sông Lô, Tỉnh Vĩnh Phúc" },
  { id: "VP070", name: "WM+ VPC Thôn Dùng, Cao Phong", lat: 21.3443381669287, lng: 105.44734825562, district: "H. Sông Lô", address: "Thôn Dùng, Xã Cao Phong, Huyện Sông Lô, Tỉnh Vĩnh Phúc" },
  { id: "VP071", name: "WM+ VPC 52 Thanh Vân", lat: 21.32958, lng: 105.56488, district: "H. Tam Dương", address: "Số nhà 52, Phố Thanh Vân, Xã Thanh Vân, Huyện Tam Dương, Tỉnh Vĩnh Phúc" },
  { id: "VP072", name: "WM+ VPC Cầu Tre, Hồ Sơn", lat: 21.41105, lng: 105.60426, district: "H. Tam Đảo", address: "Thôn Cầu Tre, Xã Hồ Sơn, Huyện Tam Đảo, Tỉnh Vĩnh Phúc" },
  { id: "VP073", name: "WM+ VPC TDP Đồng Bông, Kim Long", lat: 21.3793126764101, lng: 105.594385635581, district: "H. Tam Dương", address: "TDP Đồng Bông, Thị trấn Kim Long, Huyện Tam Dương, Tỉnh Vĩnh Phúc" },
  { id: "VP074", name: "WM+ VPC Yên Đồng, Yên Lạc", lat: 21.207821, lng: 105.5474463, district: "H. Yên Lạc", address: "Số nhà 276, Thôn Gia, Xã Yên Đồng, Huyện Yên Lạc, Tỉnh Vĩnh Phúc" },
  { id: "VP075", name: "WM+ VPC Trại Mới, TT Đại Đình", lat: 21.4481424954002, lng: 105.57222023793, district: "H. Tam Đảo", address: "Tổ dân phố Trại Mới, Thị trấn Đại Đình, Huyện Tam Đảo, Tỉnh Vĩnh Phúc" },
  { id: "VP076", name: "WM+ VPC Bảo Đức, Đạo Đức", lat: 21.32958, lng: 105.56488, district: "H. Bình Xuyên", address: "Thôn Bảo Đức, Thị trấn Đạo Đức, Huyện Bình Xuyên, Tỉnh Vĩnh Phúc" },
  { id: "VP077", name: "WM+ PTO Quế Trạo, Tam Sơn", lat: 21.4395149, lng: 105.4108978, district: "H. Sông Lô", address: "Thôn Quế Trạo B, Xã Tam Sơn, Tỉnh Phú Thọ" },
  { id: "VP078", name: "WM+ PTO Ngọc Bảo, Bình Nguyên", lat: 21.2706475, lng: 105.6747819, district: "H. Bình Xuyên", address: "Thôn Ngọc Bảo, Xã Bình Nguyên, Tỉnh Phú Thọ" },
  { id: "VP079", name: "WM+ PTO Thôn Mới, Vĩnh Hưng", lat: 21.2737821, lng: 105.4930146, district: "H. Vĩnh Tường", address: "Thôn Mới, Xã Vĩnh Hưng, Tỉnh Phú Thọ" },
  { id: "VP080", name: "WM+ PTO Hòa Bình, Hải Lựu", lat: 21.4601354727612, lng: 105.343268796566, district: "H. Sông Lô", address: "Thôn Hòa Bình, Xã Hải Lựu, Tỉnh Phú Thọ" },
  { id: "VP081", name: "WM+ PTO Thôn 7, Tam Dương", lat: 21.3630435718378, lng: 105.611589517051, district: "H. Tam Đảo", address: "Thôn 7, Xã Tam Dương, Tỉnh Phú Thọ" },
  { id: "VP082", name: "WM+ PTO TDP Liên Bình, Tam Dương", lat: 21.3889596197553, lng: 105.534718648676, district: "H. Tam Dương", address: "Tổ dân phố Liên Bình, Xã Tam Dương, Tỉnh Phú Thọ" },
  { id: "VP083", name: "WM+ PTO Hoa Cao, Tam Sơn", lat: 21.4261552, lng: 105.4194942, district: "H. Sông Lô", address: "Thôn Hoa Cao, Xã Tam Sơn, Tỉnh Phú Thọ" },
  { id: "VP084", name: "WM+ PTO Hòa Bình, Hải Lựu 2", lat: 21.4328403, lng: 105.3550502, district: "H. Sông Lô", address: "Thửa đất số 110, Tờ bản đồ số 9, Thôn Hòa Bình, Xã Hải Lựu, Tỉnh Phú Thọ" },
  { id: "VP085", name: "WM+ PTO Tân Tiến, Đạo Trù", lat: 21.4963501846863, lng: 105.532770318383, district: "H. Tam Đảo", address: "Thôn Tân Tiến, Xã Đạo Trù, Tỉnh Phú Thọ" },
  { id: "VP086", name: "WM+ PTO Làng Mạ, Tam Dương Bắc", lat: 21.4260041747853, lng: 105.592990062855, district: "H. Tam Đảo", address: "Thôn Làng Mạ, Xã Tam Dương Bắc, Tỉnh Phú Thọ" },
  { id: "VP087", name: "WM+ PTO Phú Nông, Vĩnh An", lat: 21.311244, lng: 105.505685, district: "H. Vĩnh Tường", address: "Thôn Phú Nông, Xã Vĩnh An, Tỉnh Phú Thọ" },
  { id: "VP088", name: "WM+ PTO Đại Tự 2, Liên Châu", lat: 21.1801076, lng: 105.5503264, district: "H. Yên Lạc", address: "Thôn Đại Tự 2, Xã Liên Châu, Tỉnh Phú Thọ" },
  { id: "VP089", name: "WM+ PTO Trung Kiên, Sơn Đông", lat: 21.3472107, lng: 105.471129, district: "H. Lập Thạch", address: "Thôn Trung Kiên, Xã Sơn Đông, Tỉnh Phú Thọ" },
  { id: "VP090", name: "WM+ PTO Hữu Phúc, Thái Hòa", lat: 21.4724364, lng: 105.5202987, district: "H. Lập Thạch", address: "Thôn Hữu Phúc, Xã Thái Hòa, Tỉnh Phú Thọ" },
  { id: "VP091", name: "WM+ PTO Thôn Trung, Vĩnh Thành", lat: 21.26608, lng: 105.476861, district: "H. Vĩnh Tường", address: "Thôn Trung, Xã Vĩnh Thành, Tỉnh Phú Thọ" },
  { id: "VP092", name: "WM+ PTO Nghệ Oản Trung, Hợp Lý", lat: 21.474917, lng: 105.453004, district: "H. Lập Thạch", address: "Thôn Nghệ Oản Trung, Xã Hợp Lý, Tỉnh Phú Thọ" },
  { id: "VP093", name: "WM+ PTO Cung Thượng, Yên Lạc", lat: 21.263259674835, lng: 105.578028830888, district: "H. Yên Lạc", address: "Thôn Cung Thượng, Xã Yên Lạc, Tỉnh Phú Thọ" },
  { id: "VP094", name: "WM+ PTO Bản Hậu, Lập Thạch", lat: 21.4051428545016, lng: 105.474779973953, district: "H. Lập Thạch", address: "Thôn Bản Hậu, Xã Lập Thạch, Tỉnh Phú Thọ" },
  { id: "VP095", name: "WM+ PTO Ngoại Trạch 2, Bình Nguyên", lat: 21.292871, lng: 105.650403, district: "H. Bình Xuyên", address: "Thôn Ngoại Trạch 2, Xã Bình Nguyên, Tỉnh Phú Thọ" },
  { id: "VP096", name: "WM+ PTO Đông Xuân, Tiên Lữ", lat: 21.380516, lng: 105.460128, district: "H. Lập Thạch", address: "Thôn Đông Xuân, Xã Tiên Lữ, Tỉnh Phú Thọ" },
  { id: "VP097", name: "WM+ PTO Thôn Trung, Thổ Tang", lat: 21.2138922, lng: 105.4834589, district: "H. Vĩnh Tường", address: "Thôn Trung, Xã Thổ Tang, Tỉnh Phú Thọ" },
  { id: "VP098", name: "WM+ PTO Lê Lợi, Hải Lựu", lat: 21.4585491084579, lng: 105.373127908097, district: "H. Sông Lô", address: "Thôn Lê Lợi, Xã Hải Lựu, Tỉnh Phú Thọ" },
  { id: "VP099", name: "WM+ PTO Gảnh Đá, Nguyệt Đức", lat: 21.1842865342761, lng: 105.616490329492, district: "H. Yên Lạc", address: "Đường số 1, Thôn Gảnh Đá, Xã Nguyệt Đức, Tỉnh Phú Thọ" },
  { id: "VP100", name: "WM+ PTO Nhật Chiêu 4, Liên Châu", lat: 21.17842622604, lng: 105.569236259682, district: "H. Yên Lạc", address: "Thôn Nhật Chiêu 4, Xã Liên Châu, Tỉnh Phú Thọ" },
  { id: "VP101", name: "WM+ PTO Nam Giáp, Sông Lô", lat: 21.350319, lng: 105.408978, district: "H. Sông Lô", address: "Thôn Nam Giáp, Xã Sông Lô, Tỉnh Phú Thọ" },
  { id: "VP102", name: "WM+ PTO TDP Vinh Tiến", lat: 21.3251153, lng: 105.6868411, district: "H. Bình Xuyên", address: "Tổ dân phố Vinh Tiến, Xã Bình Tuyền, Tỉnh Phú Thọ" },
  { id: "VP103", name: "WM+ PTO TDP 3 Tiên, Yên Lạc", lat: 21.238679, lng: 105.575842, district: "H. Yên Lạc", address: "Tổ dân phố 3 Tiên, Xã Yên Lạc, Tỉnh Phú Thọ" },
  { id: "VP104", name: "WM+ PTO Thôn Thiện Kế, Bình Xuyên", lat: 21.3215694360219, lng: 105.666190501647, district: "H. Bình Xuyên", address: "Thôn Thiện Kế, Xã Bình Xuyên, Tỉnh Phú Thọ" },
  { id: "VP105", name: "WM+ PTO Thôn Quang Minh, Tam Đảo", lat: 21.3791151790618, lng: 105.639020222685, district: "H. Tam Đảo", address: "Thôn Quang Minh, Xã Tam Đảo, Tỉnh Phú Thọ" },
  { id: "VP106", name: "WM+ PTO Ngũ Hồ, Bình Xuyên", lat: 21.3368566606222, lng: 105.669016611505, district: "H. Bình Xuyên", address: "Thôn Ngũ Hồ, Xã Bình Xuyên, Tỉnh Phú Thọ" },
  { id: "VP107", name: "WM+ PTO Thôn Chợ, Vĩnh Hưng", lat: 21.2867322373472, lng: 105.50156116852, district: "H. Vĩnh Tường", address: "Thôn Chợ, Xã Vĩnh Hưng, Tỉnh Phú Thọ" },
];

// ═══════════════════════════════════════════════════════════
// TỔNG HỢP THEO HUYỆN — 9 quận/huyện, 107 cửa hàng
// ═══════════════════════════════════════════════════════════

const VP_DISTRICT_SUMMARY = [
  { name: 'TP. Vĩnh Yên', storeCount: 22, color: '#FF6B6B' },
  { name: 'H. Vĩnh Tường', storeCount: 17, color: '#45B7D1' },
  { name: 'H. Yên Lạc', storeCount: 12, color: '#F7DC6F' },
  { name: 'H. Bình Xuyên', storeCount: 12, color: '#4ECDC4' },
  { name: 'TP. Phúc Yên', storeCount: 12, color: '#FF8E53' },
  { name: 'H. Lập Thạch', storeCount: 9, color: '#96CEB4' },
  { name: 'H. Sông Lô', storeCount: 9, color: '#BB8FCE' },
  { name: 'H. Tam Dương', storeCount: 7, color: '#FFEAA7' },
  { name: 'H. Tam Đảo', storeCount: 7, color: '#DDA0DD' },
];

// ═══════════════════════════════════════════════════════════
// KHO HÀNG — 2 kho phân phối
// ═══════════════════════════════════════════════════════════

const VP_WAREHOUSES = [
  { id: 'KHO_BX', name: 'Kho Bình Xuyên', lat: 21.3055217, lng: 105.6525073, address: 'H. Bình Xuyên, T. Vĩnh Phúc', color: '#FF4444' },
  { id: 'KHO_TD', name: 'Kho Tam Dương', lat: 21.336935, lng: 105.502157, address: 'H. Tam Dương, T. Vĩnh Phúc', color: '#FF8800' },
];

// ═══════════════════════════════════════════════════════════
// PHÂN BỔ HUYỆN THEO KHO
// ═══════════════════════════════════════════════════════════

const VP_KHO_BX_DISTRICTS = ['H. Bình Xuyên', 'TP. Vĩnh Yên', 'TP. Phúc Yên', 'H. Yên Lạc'];
const VP_KHO_TD_DISTRICTS = ['H. Tam Dương', 'H. Tam Đảo', 'H. Lập Thạch', 'H. Sông Lô', 'H. Vĩnh Tường'];

// ═══════════════════════════════════════════════════════════
// ĐƠN HÀNG ECOM THÁNG 5 — 375 đơn, theo huyện & phường/xã
// ═══════════════════════════════════════════════════════════

const VP_ECOM_BY_DISTRICT = {
  'TP. Vĩnh Yên': { totalOrders: 97, wards: [
    { name: 'P. Liên Bảo', orders: 21 }, { name: 'P. Khai Quang', orders: 28 },
    { name: 'P. Đồng Tâm', orders: 9 }, { name: 'P. Đống Đa', orders: 6 },
    { name: 'P. Tích Sơn', orders: 7 }, { name: 'Xã Định Trung', orders: 9 },
    { name: 'Xã Thanh Trù', orders: 3 }, { name: 'P. Hội Hợp', orders: 8 },
    { name: 'P. Ngô Quyền', orders: 6 },
  ]},
  'TP. Phúc Yên': { totalOrders: 48, wards: [
    { name: 'P. Hùng Vương', orders: 8 }, { name: 'P. Xuân Hòa', orders: 11 },
    { name: 'P. Đồng Xuân', orders: 3 }, { name: 'P. Phúc Thắng', orders: 9 },
    { name: 'P. Trưng Nhị', orders: 3 }, { name: 'P. Trưng Trắc', orders: 5 },
    { name: 'Xã Cao Minh', orders: 3 }, { name: 'Xã Nam Viêm', orders: 6 },
  ]},
  'H. Bình Xuyên': { totalOrders: 43, wards: [
    { name: 'TT Hương Canh', orders: 8 }, { name: 'TT Gia Khánh', orders: 3 },
    { name: 'TT Thanh Lãng', orders: 5 }, { name: 'Xã Đạo Đức', orders: 5 },
    { name: 'Xã Bá Hiến', orders: 10 }, { name: 'Xã Tam Hợp', orders: 3 },
    { name: 'Xã Thiện Kế', orders: 9 },
  ]},
  'H. Vĩnh Tường': { totalOrders: 45, wards: [
    { name: 'TT Vĩnh Tường', orders: 6 }, { name: 'TT Thổ Tang', orders: 10 },
    { name: 'TT Tứ Trưng', orders: 2 }, { name: 'Xã Bình Dương', orders: 2 },
    { name: 'Xã Bồ Sao', orders: 1 }, { name: 'Xã Chấn Hưng', orders: 5 },
    { name: 'Xã Đại Đồng', orders: 5 }, { name: 'Xã Ngũ Kiên', orders: 2 },
    { name: 'Xã Vân Xuân', orders: 2 }, { name: 'Xã Vĩnh Thịnh', orders: 2 },
    { name: 'Xã Lũng Hòa', orders: 3 }, { name: 'Xã Kim Xá', orders: 2 },
    { name: 'Xã Nghĩa Hưng', orders: 3 }, { name: 'Xã Tân Cương', orders: 0 },
  ]},
  'H. Yên Lạc': { totalOrders: 49, wards: [
    { name: 'TT Yên Lạc', orders: 5 }, { name: 'Xã Tam Hồng', orders: 6 },
    { name: 'Xã Nguyệt Đức', orders: 3 }, { name: 'Xã Tề Lỗ', orders: 5 },
    { name: 'Xã Yên Đồng', orders: 3 }, { name: 'Xã Bình Định', orders: 3 },
    { name: 'Xã Đại Tự', orders: 1 }, { name: 'Xã Đồng Cương', orders: 2 },
    { name: 'Xã Đồng Văn', orders: 4 }, { name: 'Xã Hồng Châu', orders: 2 },
    { name: 'Xã Liên Châu', orders: 2 }, { name: 'Xã Trung Hà', orders: 2 },
    { name: 'Xã Trung Kiên', orders: 2 }, { name: 'Xã Trung Nguyên', orders: 7 },
    { name: 'Xã Văn Tiến', orders: 1 }, { name: 'Xã Yên Phương', orders: 1 },
  ]},
  'H. Lập Thạch': { totalOrders: 26, wards: [
    { name: 'TT Hoa Sơn', orders: 1 }, { name: 'TT Lập Thạch', orders: 6 },
    { name: 'Xã Thái Hòa', orders: 2 }, { name: 'Xã Triệu Đề', orders: 2 },
    { name: 'Xã Bàn Giản', orders: 1 }, { name: 'Xã Đình Chu', orders: 1 },
    { name: 'Xã Đồng Ích', orders: 2 }, { name: 'Xã Hợp Lý', orders: 1 },
    { name: 'Xã Liên Hòa', orders: 1 }, { name: 'Xã Sơn Đông', orders: 4 },
    { name: 'Xã Tiên Lữ', orders: 1 }, { name: 'Xã Tử Du', orders: 1 },
    { name: 'Xã Văn Quán', orders: 1 }, { name: 'Xã Xuân Lôi', orders: 2 },
  ]},
  'H. Sông Lô': { totalOrders: 17, wards: [
    { name: 'TT Tam Sơn', orders: 2 }, { name: 'Xã Cao Phong', orders: 2 },
    { name: 'Xã Lãng Công', orders: 1 }, { name: 'Xã Đôn Nhân', orders: 1 },
    { name: 'Xã Đồng Quế', orders: 1 }, { name: 'Xã Đồng Thịnh', orders: 3 },
    { name: 'Xã Đức Bác', orders: 1 }, { name: 'Xã Hải Lựu', orders: 2 },
    { name: 'Xã Như Thụy', orders: 1 }, { name: 'Xã Tân Lập', orders: 1 },
    { name: 'Xã Tứ Yên', orders: 1 }, { name: 'Xã Yên Thạch', orders: 1 },
  ]},
  'H. Tam Đảo': { totalOrders: 22, wards: [
    { name: 'Xã Hồ Sơn', orders: 3 }, { name: 'Xã Đại Đình', orders: 4 },
    { name: 'Xã Đạo Trù', orders: 2 }, { name: 'Xã Hợp Châu', orders: 4 },
    { name: 'Xã Minh Quang', orders: 3 }, { name: 'Xã Tam Quan', orders: 6 },
  ]},
  'H. Tam Dương': { totalOrders: 28, wards: [
    { name: 'TT Hợp Hòa', orders: 5 }, { name: 'Xã Duy Phiên', orders: 4 },
    { name: 'Xã Hoàng Đan', orders: 2 }, { name: 'Xã Hợp Thịnh', orders: 1 },
    { name: 'Xã Thanh Vân', orders: 3 }, { name: 'Xã An Hòa', orders: 2 },
    { name: 'Xã Đạo Tú', orders: 3 }, { name: 'Xã Đồng Tĩnh', orders: 3 },
    { name: 'Xã Kim Long', orders: 5 },
  ]},
};
