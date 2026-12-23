/* ==========================================================
   DANGNHAP.JS - Xử lý đăng nhập
   ========================================================== */

const formDangNhap = document.getElementById('form-dn');

formDangNhap.onsubmit = function (e) {
  e.preventDefault(); // không cho trình duyệt tải lại trang

  const email = formDangNhap.elements['email'].value.trim().toLowerCase();
  const matKhau = formDangNhap.elements['mk'].value;

  // Tìm tài khoản có email và mật khẩu trùng khớp
  const dsNguoiDung = layDuLieu('vp_users', []);
  let nguoiDung = null;
  for (let i = 0; i < dsNguoiDung.length; i++) {
    if (dsNguoiDung[i].email == email && dsNguoiDung[i].mk == matKhau) {
      nguoiDung = dsNguoiDung[i];
    }
  }

  // Không tìm thấy thì báo lỗi
  if (nguoiDung == null) {
    document.getElementById('loi').textContent = 'Email hoặc mật khẩu chưa đúng.';
    return;
  }

  // Tìm thấy: lưu người đang đăng nhập rồi chuyển trang
  luuDuLieu('vp_user', nguoiDung);

  let trangTiep = layThamSo('tiep'); // trang người dùng muốn vào trước khi bị yêu cầu đăng nhập
  if (trangTiep == null) {
    if (nguoiDung.vaiTro == 'admin' || nguoiDung.vaiTro == 'nhanvien') {
      trangTiep = 'QuanTri.html';
    } else {
      trangTiep = 'TrangChu.html';
    }
  }
  location.href = trangTiep;
};
