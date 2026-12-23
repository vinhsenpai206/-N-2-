/* ==========================================================
   THANHTOAN.JS - Trang thanh toán (cần đăng nhập)
   ========================================================== */

const nguoiDatHang = layNguoiDung();
const gioHang = layGio();
let tongTien = 0; // tổng tiền của đơn (tính ở hàm hienThiTomTat)

if (nguoiDatHang == null) {
  // Chưa đăng nhập: sang trang đăng nhập, xong quay lại đây
  location.href = 'DangNhap.html?tiep=ThanhToan.html';
} else if (gioHang.length == 0) {
  document.getElementById('thanh-toan').innerHTML = '<p>Giỏ hàng trống. <a href="SanPham.html"><b>Chọn sản phẩm</b></a></p>';
} else {
  hienThiTomTat();
}

function hienThiTomTat() {
  const form = document.getElementById('form-tt');
  // Điền sẵn họ tên và số điện thoại của người đăng nhập
  form.elements['ten'].value = nguoiDatHang.ten;
  form.elements['sdt'].value = nguoiDatHang.sdt;

  // Liệt kê các sản phẩm trong giỏ và tính tổng tiền
  let html = '';
  for (let i = 0; i < gioHang.length; i++) {
    const sp = timSanPham(gioHang[i].id);
    if (sp == null) {
      continue;
    }
    const thanhTien = sp.gia * gioHang[i].sl;
    tongTien = tongTien + thanhTien;
    html += '<p>' + sp.ten + ' (' + gioHang[i].mau + ') x ' + gioHang[i].sl + ': <b>' + dinhDangTien(thanhTien) + '</b></p>';
  }
  html += '<hr style="margin:12px 0">';
  html += '<p>Tổng cộng: <strong style="color:#c62828;font-size:1.4rem">' + dinhDangTien(tongTien) + '</strong></p>';
  document.getElementById('tom-tat').innerHTML = html;

  // Khi bấm "Đặt hàng"
  form.onsubmit = function (e) {
    e.preventDefault();
    datHang(form);
  };
}

function datHang(form) {
  const gioDatHang = layGio();
  if (gioDatHang.length == 0) {
    hienThongBao('Giỏ hàng đang trống.');
    return;
  }
  const ketQuaKiemTra = kiemTraTonKho(gioDatHang);
  if (!ketQuaKiemTra.ok) {
    hienThongBao(ketQuaKiemTra.loi);
    return;
  }

  // Mã đơn: chữ VP + 6 chữ số cuối của thời gian hiện tại
  const maDon = 'VP' + String(Date.now()).slice(-6);
  const ngayDatHang = new Date();
  const ngayISO = ngayDatHang.getFullYear() + '-' +
    String(ngayDatHang.getMonth() + 1).padStart(2, '0') + '-' +
    String(ngayDatHang.getDate()).padStart(2, '0');

  // Tính lại tổng tiền theo giá hiện tại và lưu mã sản phẩm để quản lý tồn kho
  const dongDon = [];
  let tongDon = 0;
  for (let i = 0; i < gioDatHang.length; i++) {
    const sp = timSanPham(gioDatHang[i].id);
    if (sp != null) {
      dongDon.push({
        id: sp.id,
        ten: sp.ten + ' (' + gioDatHang[i].mau + ')',
        sl: gioDatHang[i].sl,
      });
      tongDon += sp.gia * gioDatHang[i].sl;
    }
  }

  // Kiểm tra và trừ tồn kho ngay trước khi ghi nhận đơn để tránh bán vượt số lượng
  const ketQuaTruKho = thayDoiTonKho(gioDatHang, -1);
  if (!ketQuaTruKho.ok) {
    hienThongBao(ketQuaTruKho.loi);
    return;
  }

  // Tạo đơn hàng mới
  const donMoi = {
    ma: maDon,
    email: nguoiDatHang.email,
    ten: form.elements['ten'].value,
    sdt: form.elements['sdt'].value,
    dc: form.elements['dc'].value,
    pt: form.elements['pt'].value,
    ngay: ngayDatHang.toLocaleDateString('vi-VN'),
    ngayISO: ngayISO,
    tong: tongDon,
    trangThai: 'Chờ xử lý',
    dong: dongDon,
    coTheoDoiTonKho: true,
    daTruKho: true,
  };

  // Lưu đơn hàng, xóa giỏ hàng
  const dsDon = layDuLieu('vp_donhang', []);
  dsDon.push(donMoi);
  luuDuLieu('vp_donhang', dsDon);
  luuDuLieu('vp_gio', []);
  capNhatSoGio();

  // Thông báo thành công
  document.getElementById('thanh-toan').innerHTML = `
    <div class="hop">
      <h2>Đặt hàng thành công</h2>
      <p>Mã đơn của bạn: <b>${maDon}</b>. Theo dõi đơn trong mục Tài khoản.</p>
      <br>
      <a class="nut" href="TrangChu.html">Về trang chủ</a>
    </div>`;
}
