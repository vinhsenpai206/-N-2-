/* ==========================================================
   TIENICH.JS - Các hàm dùng chung cho mọi trang
   Gồm: localStorage, giỏ hàng, thẻ sản phẩm, đầu trang
   ========================================================== */

// ---------- 1. Đọc / ghi dữ liệu trong localStorage ----------

// Đọc dữ liệu theo tên khóa. Nếu chưa có thì trả về giá trị mặc định
function layDuLieu(khoa, macDinh) {
  const chuoi = localStorage.getItem(khoa);
  if (chuoi == null) {
    return macDinh;
  }
  return JSON.parse(chuoi);
}

// Ghi dữ liệu (đổi sang chuỗi JSON trước khi lưu)
function luuDuLieu(khoa, giaTri) {
  localStorage.setItem(khoa, JSON.stringify(giaTri));
}

// ---------- 2. Khởi tạo dữ liệu lần đầu ----------

function khoiTaoDuLieu() {
  // Hai tài khoản mẫu
  const admin = { id: 1, ten: 'Admin VEX PIXEL', email: 'admin@vexpixel.vn', sdt: '0900000000', mk: 'admin123', vaiTro: 'admin' };
  const nhanVien = { id: 2, ten: 'Nhân viên VEX PIXEL', email: 'nhanvien@vexpixel.vn', sdt: '0900000001', mk: 'nhanvien123', vaiTro: 'nhanvien' };

  // Nếu cấu trúc dữ liệu đã đổi thì xóa sản phẩm và giỏ hàng cũ
  if (localStorage.getItem('vp_phienban') != '22') {
    localStorage.removeItem('vp_sp');
    localStorage.setItem('vp_phienban', '22');
  }

  // Chưa có sản phẩm thì lấy từ DuLieu.js
  if (layDuLieu('vp_sp', null) == null) {
    luuDuLieu('vp_sp', SANPHAM);
  }

  // Bổ sung tồn kho cho dữ liệu cũ mà không xóa sản phẩm hay đơn hàng hiện có
  const dsSanPham = layDuLieu('vp_sp', []);
  let canLuuSanPham = false;
  for (let i = 0; i < dsSanPham.length; i++) {
    if (dsSanPham[i].tonKho == undefined) {
      dsSanPham[i].tonKho = 10;
      canLuuSanPham = true;
    } else if (!Number.isInteger(dsSanPham[i].tonKho) || dsSanPham[i].tonKho < 0) {
      dsSanPham[i].tonKho = 0;
      canLuuSanPham = true;
    }
  }
  if (canLuuSanPham) {
    luuDuLieu('vp_sp', dsSanPham);
  }

  // Chưa có tài khoản thì tạo 2 tài khoản mẫu
  const dsNguoiDung = layDuLieu('vp_users', null);
  if (dsNguoiDung == null) {
    luuDuLieu('vp_users', [admin, nhanVien]);
  } else {
    // Dữ liệu cũ chưa có nhân viên thì thêm vào
    let coNhanVien = false;
    for (let i = 0; i < dsNguoiDung.length; i++) {
      if (dsNguoiDung[i].vaiTro == 'nhanvien') {
        coNhanVien = true;
      }
    }
    if (!coNhanVien) {
      dsNguoiDung.push(nhanVien);
      luuDuLieu('vp_users', dsNguoiDung);
    }
  }
}
khoiTaoDuLieu();

// ---------- 3. Các hàm nhỏ ----------

// 15990000 -> "15.990.000₫"
function dinhDangTien(so) {
  return so.toLocaleString('vi-VN') + '₫';
}

// Lấy giá trị trên địa chỉ, ví dụ ?id=xm-dt-1 -> layThamSo('id') = "xm-dt-1"
function layThamSo(ten) {
  return new URLSearchParams(location.search).get(ten);
}

function layDanhSachSanPham() {
  return layDuLieu('vp_sp', []);
}

function gopSoLuongTheoSanPham(danhSachMua) {
  const dsGop = [];
  for (let i = 0; i < danhSachMua.length; i++) {
    const dong = danhSachMua[i];
    if (dong.id == undefined || !Number.isInteger(dong.sl) || dong.sl < 1) {
      return { ok: false, loi: 'Số lượng sản phẩm không hợp lệ.' };
    }

    let daCo = false;
    for (let j = 0; j < dsGop.length; j++) {
      if (dsGop[j].id == dong.id) {
        dsGop[j].sl += dong.sl;
        daCo = true;
        break;
      }
    }
    if (!daCo) {
      dsGop.push({ id: dong.id, sl: dong.sl });
    }
  }
  return { ok: true, danhSach: dsGop };
}

function kiemTraTonKho(danhSachMua) {
  const ketQuaGop = gopSoLuongTheoSanPham(danhSachMua);
  if (!ketQuaGop.ok) {
    return ketQuaGop;
  }

  const dsSanPham = layDanhSachSanPham();
  for (let i = 0; i < ketQuaGop.danhSach.length; i++) {
    const dong = ketQuaGop.danhSach[i];
    let sp = null;
    for (let j = 0; j < dsSanPham.length; j++) {
      if (dsSanPham[j].id == dong.id) {
        sp = dsSanPham[j];
        break;
      }
    }
    if (sp == null) {
      return { ok: false, loi: 'Không tìm thấy sản phẩm trong kho.' };
    }
    if (dong.sl > sp.tonKho) {
      return { ok: false, loi: sp.ten + ' chỉ còn ' + sp.tonKho + ' sản phẩm trong kho.' };
    }
  }
  return { ok: true };
}

function thayDoiTonKho(danhSachMua, huong) {
  const ketQuaGop = gopSoLuongTheoSanPham(danhSachMua);
  if (!ketQuaGop.ok) {
    return ketQuaGop;
  }

  const dsSanPham = layDanhSachSanPham();
  const cacCapNhat = [];
  for (let i = 0; i < ketQuaGop.danhSach.length; i++) {
    const dong = ketQuaGop.danhSach[i];
    let sp = null;
    for (let j = 0; j < dsSanPham.length; j++) {
      if (dsSanPham[j].id == dong.id) {
        sp = dsSanPham[j];
        break;
      }
    }
    if (sp == null) {
      return { ok: false, loi: 'Không tìm thấy sản phẩm trong kho.' };
    }

    const tonKhoMoi = sp.tonKho + dong.sl * huong;
    if (tonKhoMoi < 0) {
      return { ok: false, loi: sp.ten + ' chỉ còn ' + sp.tonKho + ' sản phẩm trong kho.' };
    }
    cacCapNhat.push({ sp: sp, tonKho: tonKhoMoi });
  }

  for (let i = 0; i < cacCapNhat.length; i++) {
    cacCapNhat[i].sp.tonKho = cacCapNhat[i].tonKho;
  }
  luuDuLieu('vp_sp', dsSanPham);
  return { ok: true };
}

function layAnhSanPham(sp) {
  if (sp.id == 'xm-dt-1') {
    return 'ANH/Xiaomi/xiaomi-15-ultra-mauden.jpg';
  }
  if (sp.id == 'xm-dt-2') {
    return 'ANH/Xiaomi/xiaomi-15-mauden.png';
  }
  if (sp.id == 'xm-dt-3') {
    return 'ANH/Xiaomi/xiaomi-14-ultra-mauden.png';
  }
  if (sp.id == 'xm-dt-4') {
    return 'ANH/Xiaomi/xiaomi-14t-pro-mauden.png';
  }
  if (sp.id == 'gp-dt-1') {
    return 'ANH/GooglePixel/google-pixel-10pro-fold-mauden.png';
  }
  if (sp.id == 'gp-dt-2') {
    return 'ANH/GooglePixel/google-pixel-10proXL-mauden.png';
  }
  if (sp.id == 'gp-dt-3') {
    return 'ANH/GooglePixel/google-pixel-10pro-mauden.png';
  }
  if (sp.id == 'gp-dt-4') {
    return 'ANH/GooglePixel/google-pixel-9proXL-mauden.png';
  }
  if (sp.id == 'xm-mtb-1') {
    return 'ANH/MayTinhBang/xiaomi-pad-6max-14-mauxam.png';
  }
  return sp.anh;
}

function duongDanAnh(duongDan) {
  const url = '../' + duongDan;
  if (
    duongDan == 'ANH/Xiaomi/xiaomi-15-ultra-mauden.jpg' ||
    duongDan == 'ANH/Xiaomi/xiaomi-15-mauden.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-15-mautrang.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-15-mauxanhduong.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14-ultra-mauden.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14-ultra-mautrang.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14-ultra-mauxanhduong.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14t-pro-mauden.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14t-pro-mautrang.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-14t-pro-mauxanhduong.png' ||
    duongDan == 'ANH/Xiaomi/xiaomi-15-ultra-mauxanhduong.jpg' ||
    duongDan == 'ANH/Xiaomi/xiaomi-15-ultra-mau-trang.jpg' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10proXL-mauden.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10proXL-mautrang.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10proXL-mauxam.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-mauden.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-mautrang.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-mauxam.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-9proXL-mauden.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-9proXL-mautrang.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-9proXL-mauxam.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6max-14-mauxam.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6max-14-maubac.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6max-14-mauxanhduong.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6s-12.4-mauden.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6s-12.4-mautrang.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-6s-12.4-mauxanhduong.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7-pro.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7-pro-maubac.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7-pro-mauxanhduong.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7.webp' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7-maubac.png' ||
    duongDan == 'ANH/MayTinhBang/xiaomi-pad-7-mauxanhduong.png' ||
    duongDan == 'ANH/MayTinhBang/google-pixel-tablet-maubac.png' ||
    duongDan == 'ANH/MayTinhBang/google-tablet-mauxanhluc.png' ||
    duongDan == 'ANH/MayTinhBang/google-tablet-mauhong.png' ||
    duongDan == 'ANH/TaiNghe/xiaomi-buds-mauden.png' ||
    duongDan == 'ANH/TaiNghe/xiaomi-buds-mautrang.png' ||
    duongDan == 'ANH/TaiNghe/xiaomi-buds-mauvangchampagne.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-fold-mauden.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-fold-mautranggom.png' ||
    duongDan == 'ANH/GooglePixel/google-pixel-10pro-fold-mamxam.png'
  ) {
    return url + '?v=' + Date.now();
  }
  return url;
}

// Tìm sản phẩm theo mã, không thấy thì trả về null
function timSanPham(ma) {
  const ds = layDanhSachSanPham();
  for (let i = 0; i < ds.length; i++) {
    if (ds[i].id == ma) {
      return ds[i];
    }
  }
  return null;
}

// Người đang đăng nhập (null nếu chưa đăng nhập)
function layNguoiDung() {
  return layDuLieu('vp_user', null);
}

// Hiện thông báo nhỏ ở cuối màn hình trong 2 giây
function hienThongBao(noiDung) {
  const o = document.createElement('div');
  o.className = 'thong-bao';
  o.textContent = noiDung;
  document.body.appendChild(o);
  setTimeout(function () {
    o.remove();
  }, 2000);
}

// ---------- 4. Giỏ hàng ----------
// Giỏ hàng là danh sách các dòng: { id: mã sản phẩm, mau: tên màu, sl: số lượng }

function layGio() {
  return layDuLieu('vp_gio', []);
}

// Cập nhật con số trên biểu tượng giỏ hàng
function capNhatSoGio() {
  const gio = layGio();
  let tong = 0;
  for (let i = 0; i < gio.length; i++) {
    tong = tong + gio[i].sl;
  }
  document.getElementById('dem-gio').textContent = tong;
}

// Thêm sản phẩm vào giỏ (tenMau và soLuong có thể bỏ trống)
function themVaoGio(maSP, soLuong, tenMau, imLang) {
  const sp = timSanPham(maSP);
  if (sp == null) {
    hienThongBao('Không tìm thấy sản phẩm.');
    return false;
  }
  if (soLuong == undefined) {
    soLuong = 1;
  }
  soLuong = Number(soLuong);
  if (!Number.isInteger(soLuong) || soLuong < 1) {
    hienThongBao('Số lượng mua không hợp lệ.');
    return false;
  }
  if (tenMau == undefined) {
    tenMau = sp.mau[0].ten; // mặc định lấy màu đầu tiên
  }

  const gio = layGio();
  let soLuongTrongGio = 0;
  for (let i = 0; i < gio.length; i++) {
    if (gio[i].id == maSP) {
      soLuongTrongGio += Number(gio[i].sl) || 0;
    }
  }
  if (soLuongTrongGio + soLuong > sp.tonKho) {
    const conLai = Math.max(0, sp.tonKho - soLuongTrongGio);
    hienThongBao(conLai == 0 ? 'Sản phẩm đã hết hàng.' : 'Chỉ có thể thêm tối đa ' + conLai + ' sản phẩm nữa.');
    return false;
  }

  // Đã có dòng cùng sản phẩm và cùng màu chưa? Có thì cộng thêm số lượng
  let daCo = false;
  for (let i = 0; i < gio.length; i++) {
    if (gio[i].id == maSP && gio[i].mau == tenMau) {
      gio[i].sl = Number(gio[i].sl) + soLuong;
      daCo = true;
    }
  }
  // Chưa có thì thêm dòng mới
  if (daCo == false) {
    gio.push({ id: maSP, mau: tenMau, sl: soLuong });
  }

  luuDuLieu('vp_gio', gio);
  capNhatSoGio();
  if (!imLang) {
    hienThongBao('Đã thêm vào giỏ hàng');
  }
  return true;
}

// Mua ngay: thêm vào giỏ rồi sang trang thanh toán
function muaNgay(maSP, soLuong, tenMau) {
  if (!themVaoGio(maSP, soLuong, tenMau, true)) {
    return;
  }
  location.href = 'ThanhToan.html';
}

// ---------- 5. Thẻ sản phẩm (dùng ở trang chủ, danh sách, chi tiết) ----------

function taoTheSanPham(sp) {
  // Tạo 5 dòng thông số, chỉ hiện khi rê chuột vào ảnh
  let thongSoHtml = '';
  for (let i = 0; i < sp.thongSo.length; i++) {
    thongSoHtml = thongSoHtml + '<li><b>' + sp.thongSo[i][0] + '</b>' + sp.thongSo[i][1] + '</li>';
  }

  const giaCu = Math.round((sp.gia * 1.1) / 1000) * 1000; // giá cũ (gạch ngang) cao hơn 10%
  let lopHang = 'gp';
  if (sp.hang == 'Xiaomi') {
    lopHang = 'xm';
  }

  return `
    <article class="the">
      <a href="ChiTietSanPham.html?id=${sp.id}">
        <div class="the-anh">
          <img src="${duongDanAnh(layAnhSanPham(sp))}" alt="${sp.ten}">
          <ul class="the-ts">${thongSoHtml}</ul>
        </div>
      </a>
      <div class="the-nhan">
        <span class="nhan ${lopHang}">${sp.hang}</span>
        <span class="nhan flagship">Flagship</span>
      </div>
      <a href="ChiTietSanPham.html?id=${sp.id}"><h3>${sp.ten}</h3></a>
      <div class="the-gia">
        <strong>${dinhDangTien(sp.gia)}</strong>
        <del>${dinhDangTien(giaCu)}</del>
      </div>
      <div class="the-nut">
        <button class="nut nut-phu" onclick="themVaoGio('${sp.id}')">Thêm vào giỏ</button>
        <button class="nut nut-cam" onclick="muaNgay('${sp.id}')">Mua ngay</button>
      </div>
    </article>`;
}

// ---------- 6. Đầu trang ----------

function capNhatDauTrang() {
  const nguoiDung = layNguoiDung();
  const lienKetTaiKhoan = document.getElementById('lien-ket-tai-khoan');
  const lienKetQuanTri = document.getElementById('lien-ket-quan-tri');

  if (nguoiDung == null) {
    // Chưa đăng nhập
    lienKetTaiKhoan.textContent = 'Đăng nhập';
    lienKetTaiKhoan.href = 'DangNhap.html';
    lienKetQuanTri.style.display = 'none';
  } else {
    // Đã đăng nhập: hiện tên người dùng
    lienKetTaiKhoan.textContent = nguoiDung.ten;
    lienKetTaiKhoan.href = 'TaiKhoan.html';
    // Liên kết Quản trị chỉ hiện với admin và nhân viên
    if (nguoiDung.vaiTro == 'admin' || nguoiDung.vaiTro == 'nhanvien') {
      lienKetQuanTri.style.display = 'inline';
    } else {
      lienKetQuanTri.style.display = 'none';
    }
  }

  // Giữ lại từ khóa đang tìm trong ô tìm kiếm
  const tuKhoa = layThamSo('q');
  if (tuKhoa != null) {
    document.getElementById('o-tim-kiem').value = tuKhoa;
  }

  capNhatSoGio();
}
capNhatDauTrang();
