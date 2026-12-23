/* Dữ liệu dùng chung cho trang người dùng và trang quản trị */
const STATUS = { cho: 'Chờ xác nhận', giao: 'Đang giao', xong: 'Hoàn thành', huy: 'Đã hủy' };
const SEED_ORDERS = [
    { id: 'SW100231', kh: 'Nguyễn Minh Khoa', sdt: '0901234567', dc: 'Hưng Yên', ngay: '03/11/2026', pay: 'COD', st: 'cho', items: [[1, 'M', 2], [9, 'Free size', 1]] },
    { id: 'SW100230', kh: 'Trần Thu Hà', sdt: '0912345678', dc: 'Hà Nội', ngay: '03/11/2026', pay: 'Chuyển khoản', st: 'giao', items: [[6, 'M', 1], [5, 'S', 1]] },
    { id: 'SW100229', kh: 'Lê Văn Đức', sdt: '0923456789', dc: 'Hải Phòng', ngay: '02/11/2026', pay: 'COD', st: 'giao', items: [[11, 'L', 1]] },
    { id: 'SW100228', kh: 'Phạm Quang Huy', sdt: '0934567890', dc: 'Nam Định', ngay: '01/11/2026', pay: 'COD', st: 'xong', items: [[4, 'L', 1], [10, '60cm', 1]] },
    { id: 'SW100227', kh: 'Đỗ Thảo Vy', sdt: '0945678901', dc: 'Hà Nội', ngay: '31/10/2026', pay: 'Chuyển khoản', st: 'xong', items: [[8, 'M', 2]] },
    { id: 'SW100226', kh: 'Vũ Anh Tuấn', sdt: '0956789012', dc: 'Thái Bình', ngay: '30/10/2026', pay: 'COD', st: 'huy', items: [[3, 'XL', 1]] },
    { id: 'SW100225', kh: 'Bùi Hải Nam', sdt: '0967890123', dc: 'Hưng Yên', ngay: '29/10/2026', pay: 'COD', st: 'xong', items: [[12, 'M', 1], [2, 'L', 1]] },
];
const orderTotal = (o) => o.items.reduce((s, [id, , q]) => s + getP(id).price * q, 0) - (o.giam || 0);
const stBadge = (k) => `<span class="badge-s s-${k}">${STATUS[k]}</span>`;
