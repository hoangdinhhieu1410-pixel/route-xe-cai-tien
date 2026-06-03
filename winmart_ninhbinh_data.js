// ═══════════════════════════════════════════════════════════
// NINH BÌNH — 60 cửa hàng Winmart + 2 Kho + Ecom T5
// Nguồn: Google Sheet "Địa chỉ win" + "vol T5"
// Trích xuất: 03/06/2026 (57 NB + 3 HB = 60 stores, 185 Ecom)
// ═══════════════════════════════════════════════════════════

const WINMART_NINH_BINH = [
  // TP. Ninh Bình — 10 stores
  { id: "NB001", name: "WM+ NBH 106 Đường 30/6", lat: 20.246748, lng: 105.972567, district: "TP. Ninh Bình", address: "106 Đường 30/6, Phường Nam Thành, TP. Ninh Bình, Ninh Bình" },
  { id: "NB002", name: "WM+ NBH 126 Xuân Thành", lat: 20.2603, lng: 105.965, district: "TP. Ninh Bình", address: "126 Xuân Thành, Phường Tân Thành, TP. Ninh Bình, Ninh Bình" },
  { id: "NB003", name: "WM+ NBH 278 Hải Thượng Lãn Ông", lat: 20.2499, lng: 105.966, district: "TP. Ninh Bình", address: "278 Hải Thượng Lãn Ông, Phường Phúc Thành, TP. Ninh Bình, Ninh Bình" },
  { id: "NB004", name: "WM+ NBH 28 Hoàng Hoa Thám", lat: 20.2517, lng: 105.978, district: "TP. Ninh Bình", address: "28 Hoàng Hoa Thám, Phường Thanh Bình, TP. Ninh Bình, Ninh Bình" },
  { id: "NB005", name: "WM+ NBH 518 Nguyễn Công Trứ", lat: 20.2456027, lng: 105.9895543, district: "TP. Ninh Bình", address: "518 Nguyễn Công Trứ, Phường Ninh Sơn, TP. Ninh Bình, Ninh Bình" },
  { id: "NB006", name: "WM+ NBH 263 Trần Hưng Đạo", lat: 20.280623, lng: 105.961346, district: "TP. Ninh Bình", address: "263 Trần Hưng Đạo, Phường Ninh Khánh, TP. Ninh Bình, Ninh Bình" },
  { id: "NB007", name: "WM+ NBH 52 Vân Giang", lat: 20.254646, lng: 105.974252, district: "TP. Ninh Bình", address: "52 Vân Giang, Phường Vân Giang, TP. Ninh Bình, Ninh Bình" },
  { id: "NB008", name: "WM+ NBH Phố 10, Đông Thành", lat: 20.261938, lng: 105.970038, district: "TP. Ninh Bình", address: "Phố 10, Phường Đông Thành, TP. Ninh Bình, Ninh Bình" },
  { id: "NB009", name: "WM+ NBH 69 Nguyễn Huệ", lat: 20.2480625, lng: 105.9747544, district: "TP. Ninh Bình", address: "69 Nguyễn Huệ, Phường Nam Bình, TP. Ninh Bình, Ninh Bình" },
  { id: "NB010", name: "WM+ NBH 178 Xuân Thành, Hoa Lư", lat: 20.2594884134906, lng: 105.962709487711, district: "TP. Ninh Bình", address: "178 Xuân Thành, Phường Hoa Lư, TP. Ninh Bình, Ninh Bình" },

  // TP. Tam Điệp — 6 stores
  { id: "NB011", name: "WM+ NBH 93 Đồng Giao", lat: 20.1569786071777, lng: 105.910484313965, district: "TP. Tam Điệp", address: "93 Đồng Giao, Phường Bắc Sơn, TP. Tam Điệp, Ninh Bình" },
  { id: "NB012", name: "WM+ NBH 832 Quang Trung", lat: 20.15067, lng: 105.901777, district: "TP. Tam Điệp", address: "832 Quang Trung, Phường Tây Sơn, TP. Tam Điệp, Ninh Bình" },
  { id: "NB013", name: "WM+ NBH 73 Ngô Thì Nhậm", lat: 20.1534, lng: 105.92, district: "TP. Tam Điệp", address: "73 Ngô Thì Nhậm, Phường Trung Sơn, TP. Tam Điệp, Ninh Bình" },
  { id: "NB014", name: "WM+ NBH 105 Trần Phú", lat: 20.160257, lng: 105.918168, district: "TP. Tam Điệp", address: "105 Trần Phú, Phường Bắc Sơn, TP. Tam Điệp, Ninh Bình" },
  { id: "NB015", name: "WM+ NBH 10 Núi Vàng", lat: 20.1539116, lng: 105.9139893, district: "TP. Tam Điệp", address: "10 Núi Vàng, Phường Trung Sơn, TP. Tam Điệp, Ninh Bình" },
  { id: "NB016", name: "WM+ NBH 62 Thiên Quan", lat: 20.1632166, lng: 105.9282308, district: "TP. Tam Điệp", address: "62 Thiên Quan, Phường Yên Sơn, TP. Tam Điệp, Ninh Bình" },

  // H. Nho Quan — 10 stores
  { id: "NB017", name: "WM+ NBH Phú Lộc, Nho Quan", lat: 20.237089, lng: 105.799826, district: "H. Nho Quan", address: "Ngã 3 Rịa, Xã Phú Lộc, H. Nho Quan, Ninh Bình" },
  { id: "NB018", name: "WM+ NBH 34 Lương Văn Thăng", lat: 20.321612, lng: 105.74995, district: "H. Nho Quan", address: "34 Lương Văn Thăng, TT. Nho Quan, H. Nho Quan, Ninh Bình" },
  { id: "NB019", name: "WM+ NBH Phong Lai 1, Đồng Phong", lat: 20.325979, lng: 105.737018, district: "H. Nho Quan", address: "Xóm Phong Lai 1, Xã Đồng Phong, H. Nho Quan, Ninh Bình" },
  { id: "NB020", name: "WM+ NBH Quỳnh Phong 3, Tây Hoa Lư", lat: 20.2225741, lng: 105.8431518, district: "H. Nho Quan", address: "TDP Quỳnh Phong 3, Phường Tây Hoa Lư, H. Nho Quan, Ninh Bình" },
  { id: "NB021", name: "WM+ NBH Lạc Long, Gia Lâm", lat: 20.4254205, lng: 105.7826436, district: "H. Nho Quan", address: "Xóm Lạc Long, Xã Gia Lâm, H. Nho Quan, Ninh Bình" },
  { id: "NB022", name: "WM+ NBH Thôn Trung Chính, Gia Lâm", lat: 20.412425, lng: 105.782099, district: "H. Nho Quan", address: "Thôn Trung Chính, Xã Gia Lâm, H. Nho Quan, Ninh Bình" },
  { id: "NB023", name: "WM+ NBH Sào Lâm, Thanh Sơn", lat: 20.266616, lng: 105.771974, district: "H. Nho Quan", address: "Thôn Sào Lâm, Xã Thanh Sơn, H. Nho Quan, Ninh Bình" },
  { id: "NB024", name: "WM+ NBH Thôn 3, Phú Long", lat: 20.211772, lng: 105.796499, district: "H. Nho Quan", address: "Thôn 3, Xã Phú Long, H. Nho Quan, Ninh Bình" },
  { id: "NB025", name: "WM+ NBH Thôn Mỹ Lộc", lat: 20.381944, lng: 105.800583, district: "H. Nho Quan", address: "Thôn Mỹ Lộc, Xã Gia Tường, H. Nho Quan, Ninh Bình" },
  { id: "NB026", name: "WM+ NBH Thôn Liên Phương, Phú Sơn", lat: 20.3639853, lng: 105.733307, district: "H. Nho Quan", address: "Thôn Liên Phương, Xã Phú Sơn, H. Nho Quan, Ninh Bình" },

  // H. Gia Viễn — 7 stores
  { id: "NB027", name: "WM+ NBH Phố Me, Gia Viễn", lat: 20.347408, lng: 105.835814, district: "H. Gia Viễn", address: "Phố Me, TT. Me, H. Gia Viễn, Ninh Bình" },
  { id: "NB028", name: "WM+ NBH Gia Sinh, Gia Viễn", lat: 20.285807, lng: 105.862309, district: "H. Gia Viễn", address: "TDP4, Phường Tây Hoa Lư, H. Gia Viễn, Ninh Bình" },
  { id: "NB029", name: "WM+ NBH Phù Long, Gia Vân", lat: 20.3472462, lng: 105.8791984, district: "H. Gia Viễn", address: "Thôn Phù Long, Xã Gia Vân, H. Gia Viễn, Ninh Bình" },
  { id: "NB030", name: "WM+ NBH thôn Tùy Hối, xã Gia Vân", lat: 20.3247597, lng: 105.9142763, district: "H. Gia Viễn", address: "Thôn Tùy Hối, Xã Gia Vân, H. Gia Viễn, Ninh Bình" },
  { id: "NB031", name: "WM+ NBH Phố Thống Nhất, xã Gia Viễn", lat: 20.346768, lng: 105.843224, district: "H. Gia Viễn", address: "Đường ĐT 477, Xã Gia Viễn, H. Gia Viễn, Ninh Bình" },
  { id: "NB032", name: "WM+ NBH Đồng Chưa, xã Gia Viễn", lat: 20.3335, lng: 105.8325, district: "H. Gia Viễn", address: "Đường ĐT477C, Xã Gia Viễn, H. Gia Viễn, Ninh Bình" },
  { id: "NB033", name: "WM+ NBH Thôn Mới, Gia Viễn", lat: 20.3483881759201, lng: 105.82982911281, district: "H. Gia Viễn", address: "Thôn Mới, Xã Gia Viễn, H. Gia Viễn, Ninh Bình" },

  // H. Hoa Lư — 3 stores
  { id: "NB034", name: "WM+ NBH Văn Lâm, Hoa Lư", lat: 20.214677, lng: 105.935277, district: "H. Hoa Lư", address: "Thôn Văn Lâm, Xã Ninh Hải, H. Hoa Lư, Ninh Bình" },
  { id: "NB035", name: "WM+ NBH Thôn Trung, Trường Yên", lat: 20.2908969176135, lng: 105.906838293996, district: "H. Hoa Lư", address: "Thôn Trung, Xã Trường Yên, H. Hoa Lư, Ninh Bình" },
  { id: "NB036", name: "WM+ NBH Khê Hạ, Hoa Lư", lat: 20.236101, lng: 105.940711, district: "H. Hoa Lư", address: "TDP Khê Hạ, Phường Hoa Lư, H. Hoa Lư, Ninh Bình" },

  // H. Yên Khánh — 6 stores
  { id: "NB037", name: "WM+ NBH Phố 3, TT Yên Ninh", lat: 20.180922, lng: 106.064212, district: "H. Yên Khánh", address: "Phố 3, TT. Yên Ninh, H. Yên Khánh, Ninh Bình" },
  { id: "NB038", name: "WM+ NBH Phú Tân, Yên Khánh", lat: 20.229787, lng: 106.025509, district: "H. Yên Khánh", address: "Phố Phú Tân, Phường Đông Hoa Lư, H. Yên Khánh, Ninh Bình" },
  { id: "NB039", name: "WM+ NBH Xóm 2, Khánh Hội", lat: 20.1807976, lng: 106.0952315, district: "H. Yên Khánh", address: "Xóm 2, Xã Khánh Hội, H. Yên Khánh, Ninh Bình" },
  { id: "NB040", name: "WM+ NBH Xóm 1, Khánh Thiện", lat: 20.2135043, lng: 106.1007763, district: "H. Yên Khánh", address: "Xóm 1, Xã Khánh Thiện, H. Yên Khánh, Ninh Bình" },
  { id: "NB041", name: "WM+ NBH 132 Thôn Bàng Lân", lat: 20.1786312, lng: 106.0606461, district: "H. Yên Khánh", address: "132 Thôn Bàng Lân, Xã Yên Khánh, H. Yên Khánh, Ninh Bình" },
  { id: "NB042", name: "WM+ NBH tổ dân phố Xuân, Đông Hoa Lư", lat: 20.2226662, lng: 106.007581, district: "H. Yên Khánh", address: "TDP Xuân, Phường Đông Hoa Lư, H. Yên Khánh, Ninh Bình" },

  // H. Yên Mô — 6 stores
  { id: "NB043", name: "WM+ NBH Phú Mỹ, Yên Mô", lat: 20.1432297, lng: 106.027827, district: "H. Yên Mô", address: "Xóm Phú Mỹ, Xã Yên Phong, H. Yên Mô, Ninh Bình" },
  { id: "NB044", name: "WM+ NBH Xóm 3 Đông Sơn", lat: 20.1056931, lng: 106.0180822, district: "H. Yên Mô", address: "Xóm 3 Đông Sơn, Xã Yên Mạc, H. Yên Mô, Ninh Bình" },
  { id: "NB045", name: "WM+ NBH 399 Phạm Thận Duật, Yên Mô", lat: 20.1522117, lng: 106.0182739, district: "H. Yên Mô", address: "Đường 480, Xã Yên Mô, H. Yên Mô, Ninh Bình" },
  { id: "NB046", name: "WM+ NBH Đông Đoài, Yên Mạc", lat: 20.0889218622447, lng: 106.021267505805, district: "H. Yên Mô", address: "Thôn Đông Đoài, Xã Yên Mạc, H. Yên Mô, Ninh Bình" },
  { id: "NB047", name: "WM+ NBH Xóm 1 Đông Thôn", lat: 20.090169, lng: 106.00675, district: "H. Yên Mô", address: "Xóm 1 Đông Thôn, Xã Đồng Thái, H. Yên Mô, Ninh Bình" },
  { id: "NB048", name: "WM+ NBH Xóm Nam Lộc, Yên Từ", lat: 20.112921, lng: 106.032086, district: "H. Yên Mô", address: "Xóm Nam Lộc, Xã Yên Từ, H. Yên Mô, Ninh Bình" },

  // H. Kim Sơn — 9 stores
  { id: "NB049", name: "WM+ NBH Số 8 Trì Chính", lat: 20.0932342, lng: 106.0896458, district: "H. Kim Sơn", address: "8 Phố Trì Chính, TT. Phát Diệm, H. Kim Sơn, Ninh Bình" },
  { id: "NB050", name: "WM+ NBH Xóm 5, Cồn Thoi", lat: 19.9945824, lng: 106.0708263, district: "H. Kim Sơn", address: "Xóm 5, Xã Cồn Thoi, H. Kim Sơn, Ninh Bình" },
  { id: "NB051", name: "WM+ NBH 09 Năm Dân", lat: 20.090828, lng: 106.08651, district: "H. Kim Sơn", address: "09 Phố Năm Dân, Xã Phát Diệm, H. Kim Sơn, Ninh Bình" },
  { id: "NB052", name: "WM+ NBH Xóm 11, Bình Minh", lat: 19.9649263, lng: 106.0745256, district: "H. Kim Sơn", address: "Xóm 11, Xã Bình Minh, H. Kim Sơn, Ninh Bình" },
  { id: "NB053", name: "WM+ NBH Xóm 9 Bình Minh", lat: 19.9770963, lng: 106.0744079, district: "H. Kim Sơn", address: "Xóm 9, Xã Bình Minh, H. Kim Sơn, Ninh Bình" },
  { id: "NB054", name: "WM+ NBH Xóm 3 Như Hoà, Quang Thiện", lat: 20.101823, lng: 106.109313, district: "H. Kim Sơn", address: "Xóm 3 Như Hoà, Xã Quang Thiện, H. Kim Sơn, Ninh Bình" },
  { id: "NB055", name: "WM+ NBH đường 481, xã Bình Minh", lat: 19.9910765, lng: 106.0659482, district: "H. Kim Sơn", address: "Đường 481, Xã Bình Minh, H. Kim Sơn, Ninh Bình" },
  { id: "NB056", name: "WM+ NBH Xóm 11, Xã Lai Thành", lat: 20.062635, lng: 106.042182, district: "H. Kim Sơn", address: "Xóm 11, Xã Lai Thành, H. Kim Sơn, Ninh Bình" },
  { id: "NB057", name: "WM+ NBH Xóm 3, Xã Bình Minh", lat: 20.0097833258146, lng: 106.07124505212, district: "H. Kim Sơn", address: "Xóm 3, Xã Bình Minh, H. Kim Sơn, Ninh Bình" },

  // H. Yên Thủy (HB) — 2 stores (placeholder)
  { id: "NB058", name: "WM+ HBH Yên Thủy 1", lat: 20.472, lng: 105.583, district: "H. Yên Thủy (HB)", address: "TT. Hàng Trạm, H. Yên Thủy, Hòa Bình" },
  { id: "NB059", name: "WM+ HBH Yên Thủy 2", lat: 20.445, lng: 105.568, district: "H. Yên Thủy (HB)", address: "Xã Yên Trị, H. Yên Thủy, Hòa Bình" },

  // H. Lạc Thủy (HB) — 1 store (placeholder)
  { id: "NB060", name: "WM+ HBH Lạc Thủy 1", lat: 20.488, lng: 105.667, district: "H. Lạc Thủy (HB)", address: "TT. Chi Nê, H. Lạc Thủy, Hòa Bình" },
];

// ═══════════════════════════════════════════════════════════
// TỔNG HỢP THEO HUYỆN — 10 quận/huyện, 60 cửa hàng
// ═══════════════════════════════════════════════════════════

const NB_DISTRICT_SUMMARY = [
  { name: 'TP. Ninh Bình', storeCount: 10, color: '#FF6B6B' },
  { name: 'H. Nho Quan', storeCount: 10, color: '#45B7D1' },
  { name: 'H. Kim Sơn', storeCount: 9, color: '#4ECDC4' },
  { name: 'H. Gia Viễn', storeCount: 7, color: '#96CEB4' },
  { name: 'H. Yên Khánh', storeCount: 6, color: '#F7DC6F' },
  { name: 'TP. Tam Điệp', storeCount: 6, color: '#FF8E53' },
  { name: 'H. Yên Mô', storeCount: 6, color: '#DDA0DD' },
  { name: 'H. Hoa Lư', storeCount: 3, color: '#BB8FCE' },
  { name: 'H. Yên Thủy (HB)', storeCount: 2, color: '#E8A87C' },
  { name: 'H. Lạc Thủy (HB)', storeCount: 1, color: '#85C1E9' },
];

// ═══════════════════════════════════════════════════════════
// KHO HÀNG — 2 kho
// ═══════════════════════════════════════════════════════════

const NB_WAREHOUSES = [
  { id: 'KHO_NQ', name: 'Kho Nho Quan', lat: 20.353386, lng: 105.794403, address: 'H. Nho Quan, T. Ninh Bình', color: '#FF4444' },
  { id: 'KHO_YK', name: 'Kho Yên Khánh', lat: 20.14593, lng: 106.031322, address: 'H. Yên Khánh, T. Ninh Bình', color: '#FF8800' },
];

// ═══════════════════════════════════════════════════════════
// PHÂN BỔ HUYỆN THEO KHO
// ═══════════════════════════════════════════════════════════

const NB_KHO_NQ_DISTRICTS = ['H. Nho Quan', 'H. Gia Viễn', 'TP. Tam Điệp', 'H. Hoa Lư', 'H. Yên Thủy (HB)', 'H. Lạc Thủy (HB)'];
const NB_KHO_YK_DISTRICTS = ['TP. Ninh Bình', 'H. Yên Khánh', 'H. Yên Mô', 'H. Kim Sơn'];

// ═══════════════════════════════════════════════════════════
// ĐƠN HÀNG ECOM THÁNG 5 — 185 đơn (175 NB + 10 HB), theo huyện & phường/xã
// ═══════════════════════════════════════════════════════════

const NB_ECOM_BY_DISTRICT = {
  'TP. Ninh Bình': { totalOrders: 38, wards: [
    { name: 'P. Đông Thành', orders: 6 }, { name: 'P. Nam Thành', orders: 4 },
    { name: 'P. Ninh Khánh', orders: 6 }, { name: 'P. Ninh Sơn', orders: 3 },
    { name: 'P. Phúc Thành', orders: 3 }, { name: 'P. Tân Thành', orders: 5 },
    { name: 'P. Thanh Bình', orders: 3 }, { name: 'P. Vân Giang', orders: 1 },
    { name: 'P. Bích Đào', orders: 3 }, { name: 'P. Nam Bình', orders: 4 },
  ]},
  'TP. Tam Điệp': { totalOrders: 19, wards: [
    { name: 'P. Bắc Sơn', orders: 7 }, { name: 'P. Trung Sơn', orders: 6 },
    { name: 'P. Tây Sơn', orders: 4 }, { name: 'Xã Yên Sơn', orders: 2 },
  ]},
  'H. Nho Quan': { totalOrders: 22, wards: [
    { name: 'TT. Nho Quan', orders: 5 }, { name: 'Xã Phú Lộc', orders: 2 },
    { name: 'Xã Đồng Phong', orders: 2 }, { name: 'Xã Đức Long', orders: 1 },
    { name: 'Xã Gia Lâm', orders: 2 }, { name: 'Xã Gia Thủy', orders: 1 },
    { name: 'Xã Gia Tường', orders: 1 }, { name: 'Xã Lạc Vân', orders: 1 },
    { name: 'Xã Phú Sơn', orders: 2 }, { name: 'Xã Văn Phong', orders: 1 },
    { name: 'Xã Phú Long', orders: 3 }, { name: 'Xã Thanh Sơn', orders: 1 },
  ]},
  'H. Gia Viễn': { totalOrders: 19, wards: [
    { name: 'TT. Me', orders: 3 }, { name: 'TT. Thịnh Vượng', orders: 2 },
    { name: 'Xã Gia Phú', orders: 2 }, { name: 'Xã Gia Phương', orders: 1 },
    { name: 'Xã Gia Tân', orders: 4 }, { name: 'Xã Gia Thịnh', orders: 1 },
    { name: 'Xã Gia Trấn', orders: 2 }, { name: 'Xã Gia Trung', orders: 2 },
    { name: 'Xã Gia Vân', orders: 2 },
  ]},
  'H. Hoa Lư': { totalOrders: 15, wards: [
    { name: 'Xã Ninh Hải', orders: 10 }, { name: 'Xã Trường Yên', orders: 4 },
    { name: 'TT. Thiên Tôn', orders: 1 },
  ]},
  'H. Yên Khánh': { totalOrders: 34, wards: [
    { name: 'TT. Yên Ninh', orders: 6 }, { name: 'Xã Khánh Phú', orders: 6 },
    { name: 'Xã Khánh An', orders: 2 }, { name: 'Xã Khánh Công', orders: 1 },
    { name: 'Xã Khánh Cư', orders: 2 }, { name: 'Xã Khánh Cường', orders: 3 },
    { name: 'Xã Khánh Hải', orders: 3 }, { name: 'Xã Khánh Hòa', orders: 2 },
    { name: 'Xã Khánh Hội', orders: 3 }, { name: 'Xã Khánh Hồng', orders: 2 },
    { name: 'Xã Khánh Lợi', orders: 2 }, { name: 'Xã Khánh Thiện', orders: 2 },
  ]},
  'H. Yên Mô': { totalOrders: 11, wards: [
    { name: 'Xã Yên Phong', orders: 2 }, { name: 'Xã Yên Đồng', orders: 3 },
    { name: 'Xã Yên Hòa', orders: 2 }, { name: 'Xã Yên Mạc', orders: 2 },
    { name: 'Xã Yên Từ', orders: 2 },
  ]},
  'H. Kim Sơn': { totalOrders: 17, wards: [
    { name: 'TT. Phát Diệm', orders: 7 }, { name: 'Xã Cồn Thoi', orders: 2 },
    { name: 'Xã Kim Mỹ', orders: 3 }, { name: 'Xã Lai Thành', orders: 2 },
    { name: 'Xã Quang Thiện', orders: 2 }, { name: 'Xã Thượng Kiệm', orders: 1 },
  ]},
  'H. Yên Thủy (HB)': { totalOrders: 6, wards: [
    { name: 'TT. Hàng Trạm', orders: 4 }, { name: 'Xã Yên Trị', orders: 2 },
  ]},
  'H. Lạc Thủy (HB)': { totalOrders: 4, wards: [
    { name: 'TT. Chi Nê', orders: 4 },
  ]},
};
