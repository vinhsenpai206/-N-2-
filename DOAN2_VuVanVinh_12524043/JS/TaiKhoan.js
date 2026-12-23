/* ==========================================================
   TAIKHOAN.JS - Thông tin tài khoản và đơn hàng của tôi
   (không hiển thị mật khẩu)
   ========================================================== */

const nguoiDungHienTai = layNguoiDung();

if (nguoiDungHienTai == null) {
  // Chưa đăng nhập thì chuyển sang trang đăng nhập
  location.href = 'DangNhap.html?tiep=TaiKhoan.html';
} else {
  const ten = nguoiDungHienTai.ten || 'Khách hàng';
  document.getElementById('tk-ten').textContent = ten;
  document.getElementById('tk-avatar').textContent = ten.trim().charAt(0).toUpperCase();
  document.getElementById('tk-email').textContent = nguoiDungHienTai.email || 'Chưa cập nhật';
  document.getElementById('tk-sdt').textContent = nguoiDungHienTai.sdt || 'Chưa cập nhật';
  let vaiTro = 'Khách hàng';
  if (nguoiDungHienTai.vaiTro == 'admin') {
    vaiTro = 'Quản trị viên';
  } else if (nguoiDungHienTai.vaiTro == 'nhanvien') {
    vaiTro = 'Nhân viên';
  }
  document.getElementById('tk-vai-tro').textContent = vaiTro;

  veDonHangCuaToi();
}

function veDonHangCuaToi() {
  const tatCaDon = layDuLieu('vp_donhang', []);
  const trangThaiLoc = document.getElementById('loc-trang-thai').value;
  let html = '';
  let soDon = 0;
  let soDonHienThi = 0;
  let dangXuLy = 0;
  let hoanThanh = 0;
  let daHuy = 0;
  const cacLopTrangThai = {
    'Chờ xử lý': 'cho-xu-ly',
    'Đang giao': 'dang-giao',
    'Hoàn thành': 'hoan-thanh',
    'Đã hủy': 'da-huy',
  };

  // Duyệt từ cuối lên để đơn mới nhất nằm trên
  for (let i = tatCaDon.length - 1; i >= 0; i--) {
    const don = tatCaDon[i];
    if (don.email == nguoiDungHienTai.email) {
      soDon++;
      if (don.trangThai == 'Chờ xử lý' || don.trangThai == 'Đang giao') {
        dangXuLy++;
      } else if (don.trangThai == 'Hoàn thành') {
        hoanThanh++;
      } else if (don.trangThai == 'Đã hủy') {
        daHuy++;
      }
      if (trangThaiLoc != '' && don.trangThai != trangThaiLoc) {
        continue;
      }

      let sanPham = '';
      if (Array.isArray(don.dong)) {
        for (let j = 0; j < don.dong.length; j++) {
          sanPham += '<div class="tk-san-pham-don">' + don.dong[j].ten + ' <b>× ' + don.dong[j].sl + '</b></div>';
        }
      }
      if (sanPham == '') {
        sanPham = '<span class="tk-khong-du-lieu">Không có thông tin sản phẩm</span>';
      }
      const nutXoa = '<button class="nut-xoa-don" onclick="xoaDonHang(' + i + ', \'' + don.ma + '\')">Xóa</button>';
      const lopTrangThai = cacLopTrangThai[don.trangThai] || 'khac';
      html += '<tr><td><b class="tk-ma-don">' + don.ma + '</b></td>' +
        '<td>' + don.ngay + '</td>' +
        '<td>' + sanPham + '</td>' +
        '<td><b>' + dinhDangTien(don.tong) + '</b></td>' +
        '<td><div class="tk-trang-thai-nut"><span class="tk-trang-thai ' + lopTrangThai + '">' + don.trangThai + '</span>' + nutXoa + '</div></td></tr>';
      soDonHienThi++;
    }
  }

  document.getElementById('tk-tong-don').textContent = soDon;
  document.getElementById('tk-dang-xu-ly').textContent = dangXuLy;
  document.getElementById('tk-hoan-thanh').textContent = hoanThanh;
  document.getElementById('tk-da-huy').textContent = daHuy;
  document.getElementById('tk-so-don-hien-thi').textContent = 'Hiển thị ' + soDonHienThi + ' / ' + soDon + ' đơn hàng';

  if (soDon == 0) {
    document.getElementById('khong-co-don').style.display = 'block';
    document.getElementById('vung-bang-don').style.display = 'none';
  } else {
    document.getElementById('khong-co-don').style.display = 'none';
    document.getElementById('vung-bang-don').style.display = 'block';
    if (soDonHienThi == 0) {
      html = '<tr><td colspan="5">Không có đơn hàng phù hợp với trạng thái đã chọn.</td></tr>';
    }
    document.getElementById('don-hang').innerHTML = html;
  }
}

function xoaDonHang(viTri, maDon) {
  const tatCaDon = layDuLieu('vp_donhang', []);
  const don = tatCaDon[viTri];
  if (
    don == undefined ||
    don.email != nguoiDungHienTai.email ||
    don.ma != maDon
  ) {
    hienThongBao('Không thể xóa đơn hàng này.');
    return;
  }
  if (!confirm('Bạn có chắc muốn xóa đơn hàng ' + don.ma + '?')) {
    return;
  }

  if (don.coTheoDoiTonKho && don.daTruKho && don.trangThai != 'Hoàn thành') {
    const ketQuaKho = thayDoiTonKho(don.dong, 1);
    if (!ketQuaKho.ok) {
      hienThongBao(ketQuaKho.loi);
      return;
    }
  }

  tatCaDon.splice(viTri, 1);
  luuDuLieu('vp_donhang', tatCaDon);
  veDonHangCuaToi();
}

// Đăng xuất: xóa người đang đăng nhập rồi về trang chủ
function dangXuat() {
  localStorage.removeItem('vp_user');
  location.href = 'TrangChu.html';
}
