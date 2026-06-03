// ============================================================
// WINMART NAM ĐỊNH - 65 CỬA HÀNG (Chính xác từ Google Sheet)
// Nguồn: Sheet "Địa chỉ win", cột F = "T. Nam Định"
// ============================================================

const WINMART_NAM_DINH = [
  // ===== TP. NAM ĐỊNH (18 cửa hàng) =====
  { id: 1, name: "WM+ NDH 186 Hùng Vương", lat: 20.4336, lng: 106.184, district: "TP. Nam Định", address: "186 Hùng Vương, P. Vị Xuyên, TP Nam Định" },
  { id: 2, name: "WM+ NDH 308 Hoàng Văn Thụ", lat: 20.429709, lng: 106.174306, district: "TP. Nam Định", address: "308 Hoàng Văn Thụ, P. Quang Trung" },
  { id: 3, name: "WM+ NDH 147 Nguyễn Công Trứ", lat: 20.432861, lng: 106.154984, district: "TP. Nam Định", address: "147 Nguyễn Công Trứ, Xã Lộc Hoà" },
  { id: 4, name: "WM+ NDH 577 Trường Chinh", lat: 20.43822, lng: 106.18057, district: "TP. Nam Định", address: "577 Trường Chinh, P. Hạ Long" },
  { id: 5, name: "WM+ NDH 300 Giải Phóng", lat: 20.42436, lng: 106.158517, district: "TP. Nam Định", address: "300 Giải Phóng, Xã Mỹ Xá" },
  { id: 6, name: "WM+ NDH 156 Trần Thái Tông", lat: 20.43947, lng: 106.173235, district: "TP. Nam Định", address: "156 Trần Thái Tông, P. Thống Nhất" },
  { id: 7, name: "WM+ NDH 114 Đặng Xuân Bảng", lat: 20.4158306, lng: 106.1845016, district: "TP. Nam Định", address: "114 Đặng Xuân Bảng, P. Cửa Nam" },
  { id: 8, name: "WM+ NDH 111 Hàng Thao", lat: 20.4216976, lng: 106.1757584, district: "TP. Nam Định", address: "111 Hàng Thao, P. Ngô Quyền" },
  { id: 9, name: "WM+ NDH 182 Song Hào", lat: 20.4134235, lng: 106.1635361, district: "TP. Nam Định", address: "182 Song Hào, P. Văn Miếu" },
  { id: 10, name: "WM+ NDH 40 Đông A", lat: 20.435478, lng: 106.160626, district: "TP. Nam Định", address: "40 Đông A, P. Lộc Vượng" },
  { id: 11, name: "WM+ NDH 274 Trần Huy Liệu", lat: 20.4175987, lng: 106.1598663, district: "TP. Nam Định", address: "274 Trần Huy Liệu, P. Mỹ Xá" },
  { id: 12, name: "WM+ NDH 167 Phù Nghĩa", lat: 20.4433382, lng: 106.1844447, district: "TP. Nam Định", address: "167 Phù Nghĩa, P. Hạ Long" },
  { id: 13, name: "WM+ NDH 5 Phan Đình Phùng", lat: 20.4240574, lng: 106.1783146, district: "TP. Nam Định", address: "5 Phan Đình Phùng, P. Trần Hưng Đạo" },
  { id: 14, name: "WM+ NDH 33 Trần Huy Liệu", lat: 20.418895, lng: 106.165095, district: "TP. Nam Định", address: "33 Trần Huy Liệu, P. Năng Tĩnh" },
  { id: 15, name: "WM+ NDH 181 Trần Nhật Duật", lat: 20.436905, lng: 106.186476, district: "TP. Nam Định", address: "181 Trần Nhật Duật, P. Vị Xuyên" },
  { id: 16, name: "WM+ NBH 1364-1366 Trần Huy Liệu", lat: 20.404044, lng: 106.134075, district: "TP. Nam Định", address: "1364-1366 Trần Huy Liệu, P. Thành Nam" },
  { id: 17, name: "WM+ NBH 116B-118 Nguyễn Trãi", lat: 20.428082, lng: 106.1825694, district: "TP. Nam Định", address: "116B-118 Nguyễn Trãi" },
  { id: 18, name: "WM+ NBH 271 Đường Điện Biên", lat: 20.4303036, lng: 106.1624784, district: "TP. Nam Định", address: "271 Đường Điện Biên, Tổ 10 Cửa Bắc" },

  // ===== H. HẢI HẬU (8 cửa hàng) =====
  { id: 19, name: "WM+ NDH Khu Cao An, TT Cồn", lat: 20.124354, lng: 106.27143, district: "H. Hải Hậu", address: "Khu Cao An, TT Cồn, H. Hải Hậu" },
  { id: 20, name: "WM+ NDH Hải Anh, Hải Hậu", lat: 20.205069, lng: 106.26111, district: "H. Hải Hậu", address: "Xóm 16, Xã Hải Anh, H. Hải Hậu" },
  { id: 21, name: "WM+ NDH Thịnh Long, Hải Hậu", lat: 20.040908, lng: 106.222166, district: "H. Hải Hậu", address: "TDP 9, TT Thịnh Long" },
  { id: 22, name: "WM+ NDH Nguyễn Hoằng, Hải Hậu", lat: 20.198038, lng: 106.308356, district: "H. Hải Hậu", address: "Xóm Nguyễn Hoằng, Xã Hải Thanh" },
  { id: 23, name: "WM+ NBH Xóm 17, Hải Hưng", lat: 20.2261842, lng: 106.3304935, district: "H. Hải Hậu", address: "Xóm 17, Xã Hải Hưng" },
  { id: 24, name: "WM+ NBH Xóm 3, Hải Hưng", lat: 20.1967485, lng: 106.325922, district: "H. Hải Hậu", address: "Xóm 3, Xã Hải Hưng" },
  { id: 25, name: "WM+ NBH Xóm 3, Hải Anh", lat: 20.22581, lng: 106.2704, district: "H. Hải Hậu", address: "Xóm 3, Xã Hải Anh" },
  { id: 26, name: "WM+ NBH TDP 4, Hải Hậu", lat: 20.199645, lng: 106.293354, district: "H. Hải Hậu", address: "TDP 4, Xã Hải Hậu" },

  // ===== H. NGHĨA HƯNG (8 cửa hàng) =====
  { id: 27, name: "WM+ NDH 109 Phố Đoài", lat: 20.220092, lng: 106.184177, district: "H. Nghĩa Hưng", address: "109 Phố Đoài, TT Liễu Đề" },
  { id: 28, name: "WM+ NDH Nghĩa Thái, Nghĩa Hưng", lat: 20.245864, lng: 106.179334, district: "H. Nghĩa Hưng", address: "Xóm 10, Xã Nghĩa Thái" },
  { id: 29, name: "WM+ NDH Nghĩa Sơn, Nghĩa Hưng", lat: 20.204368, lng: 106.180679, district: "H. Nghĩa Hưng", address: "Xóm 4, Xã Nghĩa Sơn" },
  { id: 30, name: "WM+ NDH Phúc Thắng, Nghĩa Hưng", lat: 20.009458, lng: 106.17472818, district: "H. Nghĩa Hưng", address: "Xóm 1, Xã Phúc Thắng" },
  { id: 31, name: "WM+ NDH Khu phố 2, TT Quỹ Nhất", lat: 20.050328, lng: 106.145228, district: "H. Nghĩa Hưng", address: "Khu phố 2, TT Quỹ Nhất" },
  { id: 32, name: "WM+ NDH Khu Đông Bình, Nghĩa Hưng", lat: 19.998519, lng: 106.177781, district: "H. Nghĩa Hưng", address: "KP Đông Bình, TT Rạng Đông" },
  { id: 33, name: "WM+ NDH 116-118 Hải Đông", lat: 20.2198228, lng: 106.1783965, district: "H. Nghĩa Hưng", address: "116-118 Phố Hải Đông, Xã Nghĩa Trung" },
  { id: 34, name: "WM+ NBH Đào Khê Thượng", lat: 20.235917, lng: 106.134972, district: "H. Nghĩa Hưng", address: "Thôn Đào Khê Thượng, Xã Nghĩa Hưng" },

  // ===== H. GIAO THỦY (7 cửa hàng) =====
  { id: 35, name: "WM+ NDH Giao Yến, Giao Thủy", lat: 20.235509, lng: 106.396552, district: "H. Giao Thủy", address: "Xóm 5, Xã Giao Yến" },
  { id: 36, name: "WM+ NDH TDP Sơn Thọ, TT Ngô Đồng", lat: 20.2833, lng: 106.441646, district: "H. Giao Thủy", address: "TDP Sơn Thọ, TT Ngô Đồng" },
  { id: 37, name: "WM+ NDH 216 Triệu Việt Vương", lat: 20.201639, lng: 106.371417, district: "H. Giao Thủy", address: "216 Triệu Việt Vương, TT Quất Lâm" },
  { id: 38, name: "WM+ NBH Ngưỡng Nhân, Giao Hưng", lat: 20.268076, lng: 106.428039, district: "H. Giao Thủy", address: "Xóm Ngưỡng Nhân, Xã Giao Hưng" },
  { id: 39, name: "WM+ NBH Lâm Thọ, Giao Thủy", lat: 20.276034, lng: 106.439856, district: "H. Giao Thủy", address: "Thôn Lâm Thọ, Xã Giao Thủy" },
  { id: 40, name: "WM+ NBH Xóm Thủy Nhai", lat: 20.26303, lng: 106.517084, district: "H. Giao Thủy", address: "Xóm Thủy Nhai, Xã Giao Hòa" },
  { id: 41, name: "WM+ NBH Thôn Quyết Tiến 1", lat: 20.277161, lng: 106.398372, district: "H. Giao Thủy", address: "Thôn Quyết Tiến 1, Xã Giao Thủy" },

  // ===== H. Ý YÊN (5 cửa hàng) =====
  { id: 42, name: "WM+ NDH 57A TT Lâm, Ý Yên", lat: 20.319788, lng: 106.021017, district: "H. Ý Yên", address: "Khu A, đường 57A, TT Lâm" },
  { id: 43, name: "WM+ NDH Vũ Xuyên, Yên Dương", lat: 20.3563333, lng: 106.0429814, district: "H. Ý Yên", address: "Thôn Vũ Xuyên, Xã Yên Dương" },
  { id: 44, name: "WM+ NBH Xóm 34, Yên Đồng", lat: 20.2495504, lng: 106.0685154, district: "H. Ý Yên", address: "Xóm 34, Xã Yên Đồng" },
  { id: 45, name: "WM+ NBH Thôn Đồng Thái", lat: 20.2928342, lng: 106.107223, district: "H. Ý Yên", address: "Thôn Đồng Thái, Xã Yên Cường" },
  { id: 46, name: "WM+ NBH Hùng Vương, Vạn Thắng", lat: 20.298727, lng: 106.03562, district: "H. Ý Yên", address: "Hùng Vương, Xã Vạn Thắng" },

  // ===== H. VỤ BẢN (4 cửa hàng) =====
  { id: 47, name: "WM+ NDH TDP Văn Côi, Vụ Bản", lat: 20.331764, lng: 106.08074, district: "H. Vụ Bản", address: "TDP Văn Côi, TT Gôi" },
  { id: 48, name: "WM+ NDH Xóm Nhì, Trung Thành", lat: 20.382280, lng: 106.091248, district: "H. Vụ Bản", address: "Xóm Nhì, Xã Trung Thành" },
  { id: 49, name: "WM+ NDH Nhì Giáp, Liên Minh", lat: 20.3457916, lng: 106.1113406, district: "H. Vụ Bản", address: "Xóm Nhì Giáp, Xã Liên Minh" },
  { id: 50, name: "WM+ NBH Thôn Vĩnh Lại, Liên Minh", lat: 20.316017, lng: 106.121644, district: "H. Vụ Bản", address: "Thôn Vĩnh Lại, Xã Liên Minh" },

  // ===== H. NAM TRỰC (5 cửa hàng) =====
  { id: 51, name: "WM+ NDH 71 Quán Chiền", lat: 20.327934, lng: 106.175315, district: "H. Nam Trực", address: "71 Quán Chiền, Xã Nam Dương" },
  { id: 52, name: "WM+ NDH 107 Tổ 10, TT Nam Giang", lat: 20.337833, lng: 106.176678, district: "H. Nam Trực", address: "107 Tổ 10, TT Nam Giang" },
  { id: 53, name: "WM+ NDH Đồng Tâm, Nam Điền", lat: 20.4029123, lng: 106.1988091, district: "H. Nam Trực", address: "Thôn Đồng Tâm, Xã Nam Điền" },
  { id: 54, name: "WM+ NBH Xóm 1, Nam Minh", lat: 20.2995356, lng: 106.2225657, district: "H. Nam Trực", address: "Xóm 1, Xã Nam Minh" },
  { id: 55, name: "WM+ NBH Xóm Đông Tân, Nam Ninh", lat: 20.3378573, lng: 106.2365018, district: "H. Nam Trực", address: "Xóm Đông Tân, Xã Nam Ninh" },

  // ===== H. TRỰC NINH (4 cửa hàng) =====
  { id: 56, name: "WM+ NDH Đề Thám, Trực Ninh", lat: 20.200427, lng: 106.215135, district: "H. Trực Ninh", address: "Xóm Đề Thám, Xã Trực Cường" },
  { id: 57, name: "WM+ NDH Bắc Cường, Trực Ninh", lat: 20.20264, lng: 106.234906, district: "H. Trực Ninh", address: "Xóm Bắc Cường, Xã Trực Thái" },
  { id: 58, name: "WM+ NDH Xóm 4, Trung Lao", lat: 20.307131, lng: 106.262077, district: "H. Trực Ninh", address: "Xóm 4, Thôn Trung Lao, Xã Trung Đông" },
  { id: 59, name: "WM+ NBH Đình Cựu, Thống Nhất", lat: 20.3133166, lng: 106.271539, district: "H. Trực Ninh", address: "Thôn Đình Cựu, Xã Cổ Lễ" },

  // ===== H. XUÂN TRƯỜNG (1 cửa hàng) =====
  { id: 60, name: "WM+ NBH Xóm 2, Xuân Hưng", lat: 20.3039848, lng: 106.3543185, district: "H. Xuân Trường", address: "Xóm 2, Xã Xuân Hưng" },

  // ===== H. Ý YÊN (thêm) =====
  { id: 61, name: "WM+ NBH Thôn Phúc Xá, Yên Cường", lat: 20.287854, lng: 106.083881, district: "H. Ý Yên", address: "Thôn Phúc Xá, Xã Yên Cường" },
  { id: 62, name: "WM+ NBH Thôn An Hạ, Vũ Dương", lat: 20.3547868, lng: 106.0120368, district: "H. Ý Yên", address: "Thôn An Hạ, Xã Vũ Dương" },

  // ===== H. GIAO THỦY (thêm) =====
  { id: 63, name: "WM+ NBH Sơn Châu Đông, Giao Phúc", lat: 20.2681595, lng: 106.4459156, district: "H. Giao Thủy", address: "Xóm Sơn Châu Đông, Xã Giao Phúc" },

  // ===== H. HẢI HẬU (thêm) =====
  { id: 64, name: "WM+ NBH Xóm Đông Nghĩa, Hải Hưng", lat: 20.2111156, lng: 106.309989, district: "H. Hải Hậu", address: "Xóm Đông Nghĩa, Xã Hải Hưng" },

  // ===== H. NAM TRỰC (thêm) =====
  { id: 65, name: "WM+ NBH Xóm Thắng Lợi, Nam Hồng", lat: 20.393669, lng: 106.2680205, district: "H. Nam Trực", address: "Xóm Thắng Lợi, Xã Nam Hồng" },
];

// Tổng hợp theo huyện
const DISTRICT_SUMMARY = {
  "TP. Nam Định": { storeCount: 18, color: "#FF6B6B" },
  "H. Hải Hậu":   { storeCount: 9,  color: "#4ECDC4" },
  "H. Nghĩa Hưng":{ storeCount: 8,  color: "#45B7D1" },
  "H. Giao Thủy": { storeCount: 8,  color: "#96CEB4" },
  "H. Ý Yên":     { storeCount: 7,  color: "#FFEAA7" },
  "H. Nam Trực":   { storeCount: 6,  color: "#F7DC6F" },
  "H. Vụ Bản":    { storeCount: 4,  color: "#DDA0DD" },
  "H. Trực Ninh":  { storeCount: 4,  color: "#98D8C8" },
  "H. Xuân Trường":{ storeCount: 1,  color: "#BB8FCE" },
};

// Kho hàng (xác nhận từ user 02/06/2026)
const WAREHOUSES = [
  { id: "KHO_TP", name: "Kho TP Nam Định (Phúc Trọng Tín)", lat: 20.404617, lng: 106.1484736, address: "Công ty vận tải Phúc Trọng Tín, KCN An Xá, TP. Nam Định", color: "#FF4444" },
  { id: "KHO_HH", name: "Kho Hải Hậu", lat: 20.210749, lng: 106.293851, address: "H. Hải Hậu, T. Nam Định", color: "#FF8800" },
];

// Dữ liệu Ecom T5 - 398 đơn tại Nam Định (111 phường/xã)
// Nguồn: Sheet "vol T5"
const ECOM_BY_DISTRICT = {
  "TP. Nam Định": {
    totalOrders: 113,
    wards: [
      { name: "P. Hạ Long", orders: 4 },
      { name: "P. Quang Trung", orders: 10 },
      { name: "P. Vị Xuyên", orders: 8 },
      { name: "P. Cửa Nam", orders: 3 },
      { name: "P. Lộc Vượng", orders: 17 },
      { name: "P. Năng Tĩnh", orders: 7 },
      { name: "P. Ngô Quyền", orders: 1 },
      { name: "P. Thống Nhất", orders: 3 },
      { name: "P. Trần Hưng Đạo", orders: 7 },
      { name: "P. Văn Miếu", orders: 3 },
      { name: "Xã Mỹ Xá", orders: 12 },
      { name: "P. Bà Triệu", orders: 3 },
      { name: "P. Cửa Bắc", orders: 12 },
      { name: "P. Lộc Hạ", orders: 10 },
      { name: "P. Nguyễn Du", orders: 2 },
      { name: "P. Phan Đình Phùng", orders: 1 },
      { name: "P. Trần Đăng Ninh", orders: 2 },
      { name: "P. Trần Quang Khải", orders: 2 },
      { name: "P. Trần Tế Xương", orders: 3 },
      { name: "P. Vị Hoàng", orders: 3 },
      { name: "Xã Lộc Hòa", orders: 11 },
    ]
  },
  "H. Hải Hậu": {
    totalOrders: 65,
    wards: [
      { name: "TT Cồn", orders: 8 },
      { name: "TT Thịnh Long", orders: 8 },
      { name: "Xã Hải Anh", orders: 6 },
      { name: "Xã Hải Thanh", orders: 1 },
      { name: "TT Yên Định", orders: 10 },
      { name: "Xã Hải An", orders: 3 },
      { name: "Xã Hải Bắc", orders: 2 },
      { name: "Xã Hải Châu", orders: 2 },
      { name: "Xã Hải Chính", orders: 1 },
      { name: "Xã Hải Cường", orders: 1 },
      { name: "Xã Hải Đông", orders: 3 },
      { name: "Xã Hải Đường", orders: 5 },
      { name: "Xã Hải Giang", orders: 1 },
      { name: "Xã Hải Hà", orders: 1 },
      { name: "Xã Hải Hòa", orders: 2 },
      { name: "Xã Hải Hưng", orders: 11 },
    ]
  },
  "H. Nghĩa Hưng": {
    totalOrders: 42,
    wards: [
      { name: "TT Liễu Đề", orders: 4 },
      { name: "TT Quỹ Nhất", orders: 4 },
      { name: "TT Rạng Đông", orders: 6 },
      { name: "Xã Nghĩa Sơn", orders: 5 },
      { name: "Xã Nghĩa Thái", orders: 3 },
      { name: "Xã Nghĩa Trung", orders: 3 },
      { name: "Xã Phúc Thắng", orders: 2 },
      { name: "Xã Hoàng Nam", orders: 2 },
      { name: "Xã Nam Điền", orders: 2 },
      { name: "Xã Nghĩa Bình", orders: 1 },
      { name: "Xã Nghĩa Châu", orders: 4 },
      { name: "Xã Nghĩa Hải", orders: 3 },
      { name: "Xã Nghĩa Hồng", orders: 3 },
      { name: "Xã Nghĩa Hùng", orders: 2 },
      { name: "Xã Nghĩa Lạc", orders: 3 },
      { name: "Xã Nghĩa Lâm", orders: 1 },
      { name: "Xã Nghĩa Lợi", orders: 2 },
      { name: "Xã Nghĩa Minh", orders: 2 },
      { name: "Xã Nghĩa Phong", orders: 2 },
    ]
  },
  "H. Giao Thủy": {
    totalOrders: 19,
    wards: [
      { name: "TT Ngô Đồng", orders: 3 },
      { name: "TT Quất Lâm", orders: 2 },
      { name: "Xã Giao Yến", orders: 5 },
      { name: "TT Giao Thủy", orders: 2 },
      { name: "Xã Giao An", orders: 2 },
      { name: "Xã Giao Hà", orders: 2 },
      { name: "Xã Giao Nhân", orders: 3 },
    ]
  },
  "H. Ý Yên": {
    totalOrders: 29,
    wards: [
      { name: "TT Lâm", orders: 15 },
      { name: "Xã Yên Dương", orders: 2 },
      { name: "Xã Hồng Quang", orders: 3 },
      { name: "Xã Trung Nghĩa", orders: 1 },
      { name: "Xã Yên Bình", orders: 2 },
      { name: "Xã Yên Cường", orders: 3 },
      { name: "Xã Yên Đồng", orders: 3 },
    ]
  },
  "H. Nam Trực": {
    totalOrders: 48,
    wards: [
      { name: "TT Nam Giang", orders: 6 },
      { name: "Xã Nam Dương", orders: 5 },
      { name: "Xã Nam Mỹ", orders: 1 },
      { name: "Xã Bình Minh", orders: 3 },
      { name: "Xã Điền Xá", orders: 4 },
      { name: "Xã Đồng Sơn", orders: 2 },
      { name: "Xã Hồng Quang", orders: 6 },
      { name: "Xã Nam Cường", orders: 1 },
      { name: "Xã Nam Hải", orders: 1 },
      { name: "Xã Nam Hoa", orders: 1 },
      { name: "Xã Nam Hồng", orders: 2 },
      { name: "Xã Nam Hùng", orders: 5 },
      { name: "Xã Nam Lợi", orders: 1 },
      { name: "Xã Nam Thái", orders: 2 },
      { name: "Xã Nam Tiến", orders: 6 },
      { name: "Xã Nam Điền", orders: 2 },
    ]
  },
  "H. Vụ Bản": {
    totalOrders: 22,
    wards: [
      { name: "TT Gôi", orders: 4 },
      { name: "Xã Liên Minh", orders: 5 },
      { name: "Xã Trung Thành", orders: 3 },
      { name: "Xã Cộng Hòa", orders: 2 },
      { name: "Xã Đại An", orders: 2 },
      { name: "Xã Đại Thắng", orders: 1 },
      { name: "Xã Hiển Khánh", orders: 2 },
      { name: "Xã Hợp Hưng", orders: 1 },
      { name: "Xã Kim Thái", orders: 2 },
      { name: "Xã Liên Bảo", orders: 2 },
    ]
  },
  "H. Trực Ninh": {
    totalOrders: 10,
    wards: [
      { name: "Xã Trực Cường", orders: 2 },
      { name: "Xã Trực Thái", orders: 4 },
      { name: "Xã Trung Đông", orders: 4 },
    ]
  },
  "H. Xuân Trường": {
    totalOrders: 25,
    wards: [
      { name: "TT Xuân Trường", orders: 5 },
      { name: "Xã Thọ Nghiệp", orders: 5 },
      { name: "Xã Xuân Bắc", orders: 1 },
      { name: "Xã Xuân Châu", orders: 1 },
      { name: "Xã Xuân Đài", orders: 1 },
      { name: "Xã Xuân Hòa", orders: 1 },
      { name: "Xã Xuân Hồng", orders: 4 },
      { name: "Xã Xuân Kiên", orders: 2 },
      { name: "Xã Xuân Ngọc", orders: 3 },
      { name: "Xã Xuân Phong", orders: 1 },
      { name: "Xã Xuân Phú", orders: 1 },
    ]
  },
  "H. Mỹ Lộc": { totalOrders: 0, wards: [] },
};

// Tổng đơn Ecom Nam Định T5: 398 đơn (không tính 25 đơn H. Xuân Trường bị thiếu WM)

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WINMART_NAM_DINH, WAREHOUSES, DISTRICT_SUMMARY };
}
