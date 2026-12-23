/* Dữ liệu mẫu cho trang quản trị */
const ADMIN_DATA = {
  categories: [
    { id: 1, ten: 'Áo nam', nhom: 'Trang phục', mota: 'Áo thun, tank, hoodie nam' }, { id: 2, ten: 'Quần nam', nhom: 'Trang phục', mota: 'Short, jogger nam' },
    { id: 3, ten: 'Áo nữ', nhom: 'Trang phục', mota: 'Bra, crop top nữ' }, { id: 4, ten: 'Quần nữ', nhom: 'Trang phục', mota: 'Legging, short nữ' },
    { id: 5, ten: 'Lifting strap', nhom: 'Phụ kiện', mota: 'Dây kéo hỗ trợ lực nắm' }, { id: 6, ten: 'Quấn cổ tay', nhom: 'Phụ kiện', mota: 'Wrist wrap' },
    { id: 7, ten: 'Đai lưng', nhom: 'Phụ kiện', mota: 'Lifting belt' }, { id: 8, ten: 'Quấn gối', nhom: 'Phụ kiện', mota: 'Knee sleeve' },
    { id: 9, ten: 'Balo', nhom: 'Phụ kiện', mota: 'Balo tập' }, { id: 10, ten: 'Mũ', nhom: 'Phụ kiện', mota: 'Mũ lưỡi trai, mũ len' }, { id: 11, ten: 'Tất', nhom: 'Phụ kiện', mota: 'Tất thể thao' },
  ],
  orders: SEED_ORDERS,
  customers: [
    { id: 1, ten: 'Nguyễn Minh Khoa', email: 'khoa@mail.com', sdt: '0901234567', ngay: '10/09/2026', tt: 'Hoạt động' },
    { id: 2, ten: 'Trần Thu Hà', email: 'ha@mail.com', sdt: '0912345678', ngay: '15/09/2026', tt: 'Hoạt động' },
    { id: 3, ten: 'Lê Văn Đức', email: 'duc@mail.com', sdt: '0923456789', ngay: '01/10/2026', tt: 'Hoạt động' },
    { id: 4, ten: 'Phạm Quang Huy', email: 'huy@mail.com', sdt: '0934567890', ngay: '12/10/2026', tt: 'Hoạt động' },
    { id: 5, ten: 'Vũ Anh Tuấn', email: 'tuan@mail.com', sdt: '0956789012', ngay: '20/10/2026', tt: 'Đã khóa' },
  ],
  promos: [
    { id: 1, code: 'SEBASTIAN10', giam: 10, bd: '2026-11-01', kt: '2026-12-31' },
    { id: 2, code: 'GYMDAY15', giam: 15, bd: '2026-11-11', kt: '2026-11-15' },
    { id: 3, code: 'NEWMEMBER5', giam: 5, bd: '2026-10-01', kt: '2026-12-31' },
  ],
  banners: [
    { id: 1, ten: 'Bộ sưu tập mùa đông', link: 'products.html?group=nam', vitri: 'Trang chủ - đầu trang' },
    { id: 2, ten: 'Phụ kiện cho set nặng', link: 'products.html?group=phukien', vitri: 'Trang chủ - giữa trang' },
    { id: 3, ten: 'Giảm giá legging', link: 'product-detail.html?id=6', vitri: 'Trang danh mục' },
  ],
  feedback: [
    { id: 1, ten: 'Hoàng Nam', email: 'nam@mail.com', nd: 'Shop có size XXL cho đai lưng không?', ngay: '03/11/2026' },
    { id: 2, ten: 'Mai Phương', email: 'phuong@mail.com', nd: 'Mình muốn đổi size áo bra từ S sang M.', ngay: '02/11/2026' },
    { id: 3, ten: 'Quốc Bảo', email: 'bao@mail.com', nd: 'Khi nào có thêm màu olive cho hoodie?', ngay: '30/10/2026' },
  ],
  revenue7: [['T2', 4.2], ['T3', 6.8], ['T4', 3.9], ['T5', 7.5], ['T6', 9.1], ['T7', 12.4], ['CN', 8.3]], // triệu đồng
  revenue6m: [['Tháng 6', 38], ['Tháng 7', 45], ['Tháng 8', 52], ['Tháng 9', 61], ['Tháng 10', 74], ['Tháng 11', 29]],
};
const stock = { 1: 42, 2: 30, 3: 25, 4: 8, 5: 18, 6: 6, 7: 22, 8: 15, 9: 60, 10: 35, 11: 4, 12: 12, 13: 20, 14: 16, 15: 28, 16: 24, 17: 19, 18: 21, 19: 33, 20: 17, 21: 12, 22: 26, 23: 30, 24: 14, 25: 40, 26: 36, 27: 55, 28: 48 };
