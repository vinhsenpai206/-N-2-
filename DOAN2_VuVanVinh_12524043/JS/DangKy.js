/* ==========================================================
   DANGKY.JS - Xử lý đăng ký tài khoản khách hàng
   ========================================================== */

const formDangKy = document.getElementById('form-dk');

formDangKy.onsubmit = function (e) {
  e.preventDefault();

  const ten = formDangKy.elements['ten'].value.trim();
  const email = formDangKy.elements['email'].value.trim().toLowerCase();
  const sdt = formDangKy.elements['sdt'].value;
  const matKhau = formDangKy.elements['mk'].value;
  const nhapLai = formDangKy.elements['mk2'].value;
  const loi = document.getElementById('loi');

  // Kiểm tra mật khẩu nhập lại
  if (matKhau != nhapLai) {
    loi.textContent = 'Mật khẩu nhập lại chưa khớp.';
    return;
  }

  // Kiểm tra email đã được đăng ký chưa
  const dsNguoiDung = layDuLieu('vp_users', []);
  for (let i = 0; i < dsNguoiDung.length; i++) {
    if (dsNguoiDung[i].email == email) {
      loi.textContent = 'Email này đã được đăng ký.';
      return;
    }
  }

  // Tạo tài khoản mới (vai trò "khach" = khách hàng)
  const taiKhoanMoi = { id: Date.now(), ten: ten, email: email, sdt: sdt, mk: matKhau, vaiTro: 'khach' };
  dsNguoiDung.push(taiKhoanMoi);
  luuDuLieu('vp_users', dsNguoiDung);

  // Đăng nhập luôn rồi về trang chủ
  luuDuLieu('vp_user', taiKhoanMoi);
  location.href = 'TrangChu.html';
};
