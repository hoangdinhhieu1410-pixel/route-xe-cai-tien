// ═══════════════════════════════════════════════════════════
// HÀ NAM — 31 cửa hàng Winmart + 1 Kho + Ecom T5
// Nguồn: Google Sheet "Địa chỉ win" + "vol T5"
// Trích xuất: 03/06/2026 (31 stores, 116 Ecom)
// ═══════════════════════════════════════════════════════════

const WINMART_HA_NAM = [
  // TP. Phủ Lý — 12 stores
  { id: "HN001", name: "WM+ HNM 15 Đề Yêm", lat: 20.5404034, lng: 105.9028244, district: "TP. Phủ Lý", address: "15 Đề Yêm, Phường Lê Hồng Phong, TP. Phủ Lý, Hà Nam" },
  { id: "HN002", name: "WM+ HNM 173 Lê Công Thanh", lat: 20.542, lng: 105.92, district: "TP. Phủ Lý", address: "173 Lê Công Thanh, Phường Minh Khai, TP. Phủ Lý, Hà Nam" },
  { id: "HN003", name: "WM+ HNM 203 Đinh Tiên Hoàng", lat: 20.5318851, lng: 105.9197006, district: "TP. Phủ Lý", address: "203 Đinh Tiên Hoàng, Phường Trần Hưng Đạo, TP. Phủ Lý, Hà Nam" },
  { id: "HN004", name: "WM+ HNM 414 Lý Thường Kiệt", lat: 20.541, lng: 105.909, district: "TP. Phủ Lý", address: "414 Lý Thường Kiệt, Phường Lê Hồng Phong, TP. Phủ Lý, Hà Nam" },
  { id: "HN005", name: "WM+ HNM Thôn 1 Xã Phù Vân", lat: 20.5452042, lng: 105.900322, district: "TP. Phủ Lý", address: "Thôn 1, Xã Phù Vân, TP. Phủ Lý, Hà Nam" },
  { id: "HN006", name: "WM+ HNM 180 Nguyễn Văn Trỗi", lat: 20.540599, lng: 105.915058, district: "TP. Phủ Lý", address: "180 Nguyễn Văn Trỗi, Phường Hai Bà Trưng, TP. Phủ Lý, Hà Nam" },
  { id: "HN007", name: "WM+ HNM Lô 79 Nguyễn Viết Xuân", lat: 20.537007, lng: 105.924512, district: "TP. Phủ Lý", address: "Lô 79, Nguyễn Viết Xuân, Phường Liêm Chính, TP. Phủ Lý, Hà Nam" },
  { id: "HN008", name: "WM+ HNM 58 Đinh Tiên Hoàng", lat: 20.52978, lng: 105.91656, district: "TP. Phủ Lý", address: "58 Đinh Tiên Hoàng, Phường Thanh Châu, TP. Phủ Lý, Hà Nam" },
  { id: "HN009", name: "WM+ HNM 68 Lê Chân", lat: 20.5294567, lng: 105.9071373, district: "TP. Phủ Lý", address: "68 Lê Chân, Phường Lê Hồng Phong, TP. Phủ Lý, Hà Nam" },
  { id: "HN010", name: "WM+ HNM 212 Trường Chinh", lat: 20.5381125, lng: 105.9170447, district: "TP. Phủ Lý", address: "212 Trường Chinh, Phường Hai Bà Trưng, TP. Phủ Lý, Hà Nam" },
  { id: "HN011", name: "WM+ NBH KĐT Châu Sơn", lat: 20.523145, lng: 105.905209, district: "TP. Phủ Lý", address: "KĐT mới Châu Sơn, Phường Châu Sơn, TP. Phủ Lý, Hà Nam" },
  { id: "HN012", name: "WM+ NBH 146 Phan Huy Ích", lat: 20.504116, lng: 105.910656, district: "TP. Phủ Lý", address: "146 Phan Huy Ích, Phường Châu Sơn, TP. Phủ Lý, Hà Nam" },

  // H. Kim Bảng — 2 stores
  { id: "HN013", name: "WM+ HNM 109 Quang Trung", lat: 20.5784645, lng: 105.8720169, district: "H. Kim Bảng", address: "109 Quang Trung, TT. Quế, H. Kim Bảng, Hà Nam" },
  { id: "HN014", name: "WM+ HNM Thi Sơn, Kim Bảng", lat: 20.571355, lng: 105.873775, district: "H. Kim Bảng", address: "Xóm 7, Xã Thi Sơn, H. Kim Bảng, Hà Nam" },

  // TX. Duy Tiên — 7 stores
  { id: "HN015", name: "WM+ HNM Điệp Sơn, Yên Nam", lat: 20.6021422, lng: 105.9790326, district: "TX. Duy Tiên", address: "Thôn Điệp Sơn, Xã Yên Nam, TX. Duy Tiên, Hà Nam" },
  { id: "HN016", name: "WM+ HNM 345 Nguyễn Hữu Tiến", lat: 20.6431042, lng: 105.9225818, district: "TX. Duy Tiên", address: "345 Nguyễn Hữu Tiến, Phường Đồng Văn, TX. Duy Tiên, Hà Nam" },
  { id: "HN017", name: "WM+ NBH 45 Võ Văn Kiệt", lat: 20.6498628, lng: 105.9325586, district: "TX. Duy Tiên", address: "45 Võ Văn Kiệt, TDP Thần Nữ, Phường Đồng Văn, TX. Duy Tiên, Hà Nam" },
  { id: "HN018", name: "WM+ NBH 274 Phạm Ngọc Nhị", lat: 20.6390137, lng: 105.9118861, district: "TX. Duy Tiên", address: "274 Phạm Ngọc Nhị, Phường Duy Hà, TX. Duy Tiên, Hà Nam" },
  { id: "HN019", name: "WM+ NBH Số 1 TDP Nha Xá", lat: 20.6657031, lng: 106.0194868, district: "TX. Duy Tiên", address: "Số 1 TDP Nha Xá, Phường Duy Tân, TX. Duy Tiên, Hà Nam" },
  { id: "HN020", name: "WM+ NBH 133 TDP Điện Biên", lat: 20.6413855, lng: 106.0223012, district: "TX. Duy Tiên", address: "133 TDP Điện Biên, Phường Duy Tiên, TX. Duy Tiên, Hà Nam" },
  { id: "HN021", name: "WM+ NBH 1162 Lý Nhân Tông", lat: 20.5632219, lng: 105.978581, district: "TX. Duy Tiên", address: "1162 Lý Nhân Tông, TDP Câu Tử, Phường Tiên Sơn, TX. Duy Tiên, Hà Nam" },

  // H. Thanh Liêm — 2 stores
  { id: "HN022", name: "WM+ HNM TDP Non, Thanh Liêm", lat: 20.473994, lng: 105.952664, district: "H. Thanh Liêm", address: "TDP Non, TT. Tân Thanh, H. Thanh Liêm, Hà Nam" },
  { id: "HN023", name: "WM+ NBH Hòa Ngãi, Liêm Hà", lat: 20.4964065, lng: 105.9316195, district: "H. Thanh Liêm", address: "Thôn Hòa Ngãi, Xã Liêm Hà, H. Thanh Liêm, Hà Nam" },

  // H. Lý Nhân — 4 stores
  { id: "HN024", name: "WM+ HNM Thôn 7, Hòa Hậu", lat: 20.474281, lng: 106.167282, district: "H. Lý Nhân", address: "Thôn 7, Xã Hòa Hậu, H. Lý Nhân, Hà Nam" },
  { id: "HN025", name: "WM+ HNM 35 Trần Hưng Đạo", lat: 20.5594992, lng: 106.0297478, district: "H. Lý Nhân", address: "35 Trần Hưng Đạo, TDP Nam Cao, TT. Vĩnh Trụ, H. Lý Nhân, Hà Nam" },
  { id: "HN026", name: "WM+ NBH Thôn 3, Vĩnh Trụ", lat: 20.5391868, lng: 106.0575411, district: "H. Lý Nhân", address: "Thôn 3, Xã Vĩnh Trụ, H. Lý Nhân, Hà Nam" },
  { id: "HN027", name: "WM+ NBH Thôn Trần Xá, Nam Xang", lat: 20.6031441, lng: 106.0496715, district: "H. Lý Nhân", address: "Thôn Trần Xá, Xã Nam Xang, H. Lý Nhân, Hà Nam" },

  // H. Bình Lục — 4 stores
  { id: "HN028", name: "WM+ NBH Duy Dương, Bình An", lat: 20.471084, lng: 106.0442448, district: "H. Bình Lục", address: "Thôn Duy Dương, Xã Bình An, H. Bình Lục, Hà Nam" },
  { id: "HN029", name: "WM+ NBH Thôn 2 Cát Lại", lat: 20.558497, lng: 106.025109, district: "H. Bình Lục", address: "Thôn 2 Cát Lại, Xã Bình Lục, H. Bình Lục, Hà Nam" },
  { id: "HN030", name: "WM+ NBH Đội 4, Bình An", lat: 20.523161, lng: 106.0612392, district: "H. Bình Lục", address: "Thôn Đội 4, Xã Bình An, H. Bình Lục, Hà Nam" },
  { id: "HN031", name: "WM+ NBH Thôn Thượng Thụ", lat: 20.466369, lng: 106.003995, district: "H. Bình Lục", address: "Thôn Thượng Thụ, Xã Bình Mỹ, H. Bình Lục, Hà Nam" },
];

// ═══════════════════════════════════════════════════════════
// TỔNG HỢP THEO HUYỆN — 6 quận/huyện, 31 cửa hàng
// ═══════════════════════════════════════════════════════════

const HN_DISTRICT_SUMMARY = [
  { name: 'TP. Phủ Lý', storeCount: 12, color: '#FF6B6B' },
  { name: 'TX. Duy Tiên', storeCount: 7, color: '#45B7D1' },
  { name: 'H. Lý Nhân', storeCount: 4, color: '#F7DC6F' },
  { name: 'H. Bình Lục', storeCount: 4, color: '#4ECDC4' },
  { name: 'H. Kim Bảng', storeCount: 2, color: '#FF8E53' },
  { name: 'H. Thanh Liêm', storeCount: 2, color: '#96CEB4' },
];

// ═══════════════════════════════════════════════════════════
// KHO HÀNG — 1 kho duy nhất
// ═══════════════════════════════════════════════════════════

const HN_WAREHOUSES = [
  { id: 'KHO_PL', name: 'Kho Phủ Lý', lat: 20.539904, lng: 105.924747, address: 'TP. Phủ Lý, T. Hà Nam', color: '#FF4444' },
];

// ═══════════════════════════════════════════════════════════
// PHÂN BỔ HUYỆN THEO KHO — Tất cả thuộc Kho Phủ Lý
// ═══════════════════════════════════════════════════════════

const HN_KHO_PL_DISTRICTS = ['TP. Phủ Lý', 'TX. Duy Tiên', 'H. Kim Bảng', 'H. Thanh Liêm', 'H. Lý Nhân', 'H. Bình Lục'];

// ═══════════════════════════════════════════════════════════
// ĐƠN HÀNG ECOM THÁNG 5 — 116 đơn, theo huyện & phường/xã
// ═══════════════════════════════════════════════════════════

const HN_ECOM_BY_DISTRICT = {
  'TP. Phủ Lý': { totalOrders: 57, wards: [
    { name: 'P. Lê Hồng Phong', orders: 12 }, { name: 'P. Hai Bà Trưng', orders: 3 },
    { name: 'P. Thanh Châu', orders: 8 }, { name: 'P. Liêm Chính', orders: 12 },
    { name: 'P. Minh Khai', orders: 4 }, { name: 'P. Trần Hưng Đạo', orders: 4 },
    { name: 'Xã Phù Vân', orders: 6 }, { name: 'P. Châu Sơn', orders: 8 },
  ]},
  'TX. Duy Tiên': { totalOrders: 20, wards: [
    { name: 'TT. Đồng Văn', orders: 10 }, { name: 'Xã Hoàng Đông', orders: 5 },
    { name: 'Xã Yên Nam', orders: 3 }, { name: 'Xã Mộc Nam', orders: 2 },
  ]},
  'H. Kim Bảng': { totalOrders: 5, wards: [
    { name: 'TT. Quế', orders: 2 }, { name: 'Xã Thi Sơn', orders: 3 },
  ]},
  'H. Thanh Liêm': { totalOrders: 9, wards: [
    { name: 'TT. Tân Thanh', orders: 6 }, { name: 'Xã Liêm Cần', orders: 3 },
  ]},
  'H. Lý Nhân': { totalOrders: 13, wards: [
    { name: 'TT. Vĩnh Trụ', orders: 7 }, { name: 'Xã Hòa Hậu', orders: 4 },
    { name: 'Xã Nguyên Lý', orders: 2 },
  ]},
  'H. Bình Lục': { totalOrders: 12, wards: [
    { name: 'TT. Bình Mỹ', orders: 6 }, { name: 'Xã Bình Nghĩa', orders: 3 },
    { name: 'Xã Bình An', orders: 3 },
  ]},
};
