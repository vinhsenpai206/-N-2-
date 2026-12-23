/* ==========================================================
   QUANTRI.JS - Trang quản trị
   - Admin: dùng các thẻ thống kê, sản phẩm, đơn hàng, người dùng, doanh thu
   - Nhân viên: chỉ dùng thẻ Sản phẩm và Đơn hàng
   - Khách hàng hoặc chưa đăng nhập: bị chặn
   ========================================================== */

const nguoiDangNhap = layNguoiDung();

// Bảng quyền: mỗi vai trò được dùng những thẻ nào
const QUYEN = {
  admin: ['tk', 'sp', 'dh', 'nd', 'dt'],
  nhanvien: ['sp', 'dh'],
};
const TEN_VAI_TRO = { admin: 'Admin', nhanvien: 'Nhân viên', khach: 'Khách hàng' };
const TEN_DANH_MUC = { dt: 'Điện thoại', mtb: 'Máy tính bảng', tn: 'Tai nghe', dh: 'Đồng hồ thông minh' };
const TRANG_THAI = ['Chờ xử lý', 'Đang giao', 'Hoàn thành', 'Đã hủy'];

let cacTabDuocDung = null; // danh sách thẻ của người đang đăng nhập
if (nguoiDangNhap != null) {
  cacTabDuocDung = QUYEN[nguoiDangNhap.vaiTro]; // khách hàng sẽ là undefined
}
let maDangSua = null; // mã sản phẩm đang sửa (null = đang ở chế độ thêm mới)

if (!cacTabDuocDung) {
  // Không có quyền: hiện thông báo, ẩn nội dung quản trị
  document.getElementById('thong-bao-quyen').style.display = 'block';
  document.getElementById('noi-dung-quan-tri').style.display = 'none';
} else {
  document.getElementById('vai-tro').textContent = TEN_VAI_TRO[nguoiDangNhap.vaiTro];
  // Ẩn các nút thẻ mà vai trò này không được dùng
  const cacMa = ['tk', 'sp', 'dh', 'nd', 'dt'];
  for (let i = 0; i < cacMa.length; i++) {
    if (cacTabDuocDung.indexOf(cacMa[i]) == -1) {
      document.getElementById('nut-' + cacMa[i]).style.display = 'none';
    }
  }
  chonTab(cacTabDuocDung[0]); // mở thẻ đầu tiên
}

// ---------- Chuyển thẻ ----------
function chonTab(ma) {
  // Không có quyền thì bỏ qua
  if (!cacTabDuocDung || cacTabDuocDung.indexOf(ma) == -1) {
    return;
  }
  maDangSua = null;

  // Ẩn tất cả thẻ, bỏ tô màu các nút
  const cacMa = ['tk', 'sp', 'dh', 'nd', 'dt'];
  for (let i = 0; i < cacMa.length; i++) {
    document.getElementById('tab-' + cacMa[i]).className = 'the-tab';
    document.getElementById('nut-' + cacMa[i]).className = 'nut nut-phu';
  }
  // Hiện thẻ được chọn
  document.getElementById('tab-' + ma).className = 'the-tab hien';
  document.getElementById('nut-' + ma).className = 'nut on';

  // Đổ dữ liệu vào thẻ đó
  if (ma == 'tk') veThongKe();
  if (ma == 'sp') veSanPham();
  if (ma == 'dh') veDonHang();
  if (ma == 'nd') veNguoiDung();
  if (ma == 'dt') veDoanhThu();
}

// ---------- Thẻ 1: Thống kê (chỉ Admin) ----------
function veThongKe() {
  const dsDon = layDuLieu('vp_donhang', []);
  let doanhThu = 0;
  for (let i = 0; i < dsDon.length; i++) {
    if (dsDon[i].trangThai == 'Hoàn thành') {
      doanhThu = doanhThu + dsDon[i].tong;
    }
  }
  document.getElementById('so-sp').textContent = layDanhSachSanPham().length;
  document.getElementById('so-don').textContent = dsDon.length;
  document.getElementById('doanh-thu').textContent = dinhDangTien(doanhThu);
  document.getElementById('so-nguoi-dung').textContent = layDuLieu('vp_users', []).length;
}

function layNgayDonISO(don) {
  if (don.ngayISO != undefined) {
    return don.ngayISO;
  }
  if (typeof don.ngay != 'string') {
    return '';
  }

  const cacPhan = don.ngay.split('/');
  if (cacPhan.length == 3) {
    const ngay = Number(cacPhan[0]);
    const thang = Number(cacPhan[1]);
    const nam = Number(cacPhan[2]);
    if (ngay > 0 && ngay <= 31 && thang > 0 && thang <= 12 && nam > 0) {
      return String(nam).padStart(4, '0') + '-' + String(thang).padStart(2, '0') + '-' + String(ngay).padStart(2, '0');
    }
  }
  return '';
}

function veDoanhThu() {
  const tuNgay = document.getElementById('doanh-thu-tu').value;
  const denNgay = document.getElementById('doanh-thu-den').value;
  const loi = document.getElementById('loi-doanh-thu');
  loi.textContent = '';

  if (tuNgay != '' && denNgay != '' && tuNgay > denNgay) {
    loi.textContent = 'Ngày bắt đầu không được sau ngày kết thúc.';
    document.getElementById('tong-doanh-thu').textContent = dinhDangTien(0);
    document.getElementById('so-don-hoan-thanh').textContent = '0';
    document.getElementById('so-san-pham-da-ban').textContent = '0';
    document.getElementById('gia-tri-don-trung-binh').textContent = dinhDangTien(0);
    document.getElementById('bang-doanh-thu').innerHTML = '<tr><td colspan="5">Khoảng ngày không hợp lệ.</td></tr>';
    return;
  }

  const dsDon = layDuLieu('vp_donhang', []);
  const cacDonDoanhThu = [];
  let tongDoanhThu = 0;
  let tongSanPham = 0;
  for (let i = 0; i < dsDon.length; i++) {
    const don = dsDon[i];
    if (don.trangThai != 'Hoàn thành') {
      continue;
    }
    const ngayISO = layNgayDonISO(don);
    if ((tuNgay != '' && (ngayISO == '' || ngayISO < tuNgay)) ||
        (denNgay != '' && (ngayISO == '' || ngayISO > denNgay))) {
      continue;
    }

    cacDonDoanhThu.push(don);
    tongDoanhThu += Number(don.tong) || 0;
    for (let j = 0; j < don.dong.length; j++) {
      tongSanPham += Number(don.dong[j].sl) || 0;
    }
  }

  document.getElementById('tong-doanh-thu').textContent = dinhDangTien(tongDoanhThu);
  document.getElementById('so-don-hoan-thanh').textContent = cacDonDoanhThu.length;
  document.getElementById('so-san-pham-da-ban').textContent = tongSanPham;
  const trungBinh = cacDonDoanhThu.length == 0 ? 0 : tongDoanhThu / cacDonDoanhThu.length;
  document.getElementById('gia-tri-don-trung-binh').textContent = dinhDangTien(Math.round(trungBinh));

  let html = '';
  for (let i = cacDonDoanhThu.length - 1; i >= 0; i--) {
    const don = cacDonDoanhThu[i];
    let sanPham = '';
    for (let j = 0; j < don.dong.length; j++) {
      sanPham += don.dong[j].ten + ' x' + don.dong[j].sl + '<br>';
    }
    html += '<tr><td>' + don.ma + '<br><small>' + don.ngay + '</small></td>' +
      '<td>' + don.ten + '<br><small>' + don.email + ', ' + don.sdt + '</small></td>' +
      '<td>' + sanPham + '</td><td>' + don.pt + '</td><td>' + dinhDangTien(don.tong) + '</td></tr>';
  }
  if (cacDonDoanhThu.length == 0) {
    html = '<tr><td colspan="5">Không có đơn hàng hoàn thành trong khoảng thời gian này.</td></tr>';
  }
  document.getElementById('bang-doanh-thu').innerHTML = html;
}

function xoaLocDoanhThu() {
  document.getElementById('doanh-thu-tu').value = '';
  document.getElementById('doanh-thu-den').value = '';
  veDoanhThu();
}

// ---------- Thẻ 2: Sản phẩm (thêm, sửa, xóa) ----------
function veSanPham() {
  const ds = layDanhSachSanPham();
  let html = '';
  for (let i = 0; i < ds.length; i++) {
    const sp = ds[i];
    html += `
      <tr>
        <td><img src="${duongDanAnh(layAnhSanPham(sp))}" width="50" alt=""></td>
        <td>${sp.ten}</td>
        <td>${sp.hang}</td>
        <td>${TEN_DANH_MUC[sp.danhMuc]}</td>
        <td>${dinhDangTien(sp.gia)}</td>
        <td>${sp.tonKho}</td>
        <td>
          <button class="nut nut-phu" onclick="suaSP('${sp.id}')">Sửa</button>
          <button class="nut nut-phu" onclick="xoaSP('${sp.id}')">Xóa</button>
        </td>
      </tr>`;
  }
  document.getElementById('bang-sp').innerHTML = html;
}

// Bấm "Sửa": đưa dữ liệu của sản phẩm vào biểu mẫu
function suaSP(ma) {
  const sp = timSanPham(ma);
  const form = document.getElementById('form-sp');
  maDangSua = ma;
  form.elements['ten'].value = sp.ten;
  form.elements['hang'].value = sp.hang;
  form.elements['dm'].value = sp.danhMuc;
  form.elements['gia'].value = sp.gia;
  form.elements['tonKho'].value = sp.tonKho;

  // Thông số: mỗi dòng "Nhãn: Giá trị"
  let chuoiTs = '';
  for (let i = 0; i < sp.thongSo.length; i++) {
    chuoiTs += sp.thongSo[i][0] + ': ' + sp.thongSo[i][1] + '\n';
  }
  form.elements['ts'].value = chuoiTs.trim();

  document.getElementById('nut-luu-sp').textContent = 'Lưu thay đổi';
  document.getElementById('nut-huy-sp').style.display = 'inline-block';
  window.scrollTo(0, 0);
}

// Bấm "Hủy" khi đang sửa
function huySua() {
  maDangSua = null;
  document.getElementById('form-sp').reset();
  document.getElementById('loi-sp').textContent = '';
  document.getElementById('nut-luu-sp').textContent = 'Thêm sản phẩm';
  document.getElementById('nut-huy-sp').style.display = 'none';
}

// Bấm nút "Thêm sản phẩm" / "Lưu thay đổi"
document.getElementById('form-sp').onsubmit = function (e) {
  e.preventDefault();
  const form = e.target;
  const ten = form.elements['ten'].value.trim();
  const hang = form.elements['hang'].value;
  const danhMuc = form.elements['dm'].value;
  const gia = Number(form.elements['gia'].value);
  const tonKho = Number(form.elements['tonKho'].value);
  if (!Number.isInteger(tonKho) || tonKho < 0) {
    document.getElementById('loi-sp').textContent = 'Số lượng tồn kho phải là số nguyên không âm.';
    return;
  }
  document.getElementById('loi-sp').textContent = '';

  // Đổi từng dòng "Nhãn: Giá trị" thành mảng [nhãn, giá trị]
  const cacDong = form.elements['ts'].value.split('\n');
  const thongSo = [];
  for (let i = 0; i < cacDong.length; i++) {
    const viTriHaiCham = cacDong[i].indexOf(':');
    if (viTriHaiCham > 0) {
      thongSo.push([cacDong[i].slice(0, viTriHaiCham).trim(), cacDong[i].slice(viTriHaiCham + 1).trim()]);
    }
  }

  const ds = layDanhSachSanPham(); // đọc lại danh sách mới nhất

  if (maDangSua != null) {
    // ----- Đang sửa: tìm sản phẩm có cùng mã và cập nhật -----
    for (let i = 0; i < ds.length; i++) {
      if (ds[i].id == maDangSua) {
        ds[i].ten = ten;
        ds[i].hang = hang;
        ds[i].danhMuc = danhMuc;
        ds[i].gia = gia;
        ds[i].tonKho = tonKho;
        ds[i].thongSo = thongSo;
      }
    }
  } else {
    // ----- Thêm mới: mượn ảnh và màu của một sản phẩm cùng hãng, cùng danh mục -----
    let mau = ds[0];
    for (let i = 0; i < ds.length; i++) {
      if (ds[i].hang == hang && ds[i].danhMuc == danhMuc) {
        mau = ds[i];
      }
    }
    ds.push({
      id: 'sp-' + Date.now(),
      ten: ten,
      hang: hang,
      danhMuc: danhMuc,
      gia: gia,
      tonKho: tonKho,
      anh: mau.anh,
      mau: mau.mau,
      moTa: ten + ' chính hãng, bảo hành 12 tháng tại VEX PIXEL.',
      thongSo: thongSo,
      chiTiet: [{ nhom: 'Thông số', muc: thongSo }],
    });
  }

  luuDuLieu('vp_sp', ds);
  huySua();
  veSanPham();
};

// Xóa sản phẩm (có hỏi xác nhận)
function xoaSP(ma) {
  const dsDon = layDuLieu('vp_donhang', []);
  for (let i = 0; i < dsDon.length; i++) {
    const don = dsDon[i];
    if (don.coTheoDoiTonKho && don.daTruKho && don.trangThai != 'Hoàn thành') {
      for (let j = 0; j < don.dong.length; j++) {
        if (don.dong[j].id == ma) {
          hienThongBao('Không thể xóa sản phẩm đang có trong đơn hàng chưa hoàn thành.');
          return;
        }
      }
    }
  }
  if (!confirm('Xóa sản phẩm này?')) {
    return;
  }
  const ds = layDanhSachSanPham();
  const dsMoi = [];
  for (let i = 0; i < ds.length; i++) {
    if (ds[i].id != ma) {
      dsMoi.push(ds[i]); // giữ lại tất cả trừ sản phẩm bị xóa
    }
  }
  luuDuLieu('vp_sp', dsMoi);
  veSanPham();
}

// ---------- Thẻ 3: Đơn hàng ----------
function veDonHang() {
  const dsDon = layDuLieu('vp_donhang', []);
  let html = '';
  for (let i = 0; i < dsDon.length; i++) {
    const don = dsDon[i];

    // Danh sách sản phẩm của đơn
    let sanPham = '';
    for (let j = 0; j < don.dong.length; j++) {
      sanPham += don.dong[j].ten + ' x' + don.dong[j].sl + '<br>';
    }

    // Ô chọn trạng thái
    let tuyChon = '';
    for (let j = 0; j < TRANG_THAI.length; j++) {
      let chon = '';
      if (TRANG_THAI[j] == don.trangThai) {
        chon = 'selected';
      }
      tuyChon += '<option ' + chon + '>' + TRANG_THAI[j] + '</option>';
    }

    html += `
      <tr>
        <td>${don.ma}<br><small>${don.ngay}</small></td>
        <td>${don.ten}<br><small>${don.sdt}, ${don.dc}</small></td>
        <td>${sanPham}</td>
        <td>${dinhDangTien(don.tong)}</td>
        <td>${don.pt}</td>
        <td><select onchange="doiTrangThai(${i}, this.value)">${tuyChon}<option value="__xoa_don__">Xóa đơn hàng</option></select></td>
      </tr>`;
  }
  document.getElementById('bang-don').innerHTML = html;
  if (dsDon.length == 0) {
    document.getElementById('bang-don').innerHTML = '<tr><td colspan="6">Chưa có đơn hàng nào.</td></tr>';
  }
}

// Đổi trạng thái đơn thứ viTri và lưu ngay
function doiTrangThai(viTri, trangThaiMoi) {
  const dsDon = layDuLieu('vp_donhang', []);
  if (dsDon[viTri] == undefined) {
    veDonHang();
    return;
  }
  const don = dsDon[viTri];
  if (trangThaiMoi == '__xoa_don__') {
    if (confirm('Bạn có chắc muốn xóa đơn hàng ' + don.ma + '?')) {
      if (don.coTheoDoiTonKho && don.daTruKho && don.trangThai != 'Hoàn thành') {
        const ketQuaKho = thayDoiTonKho(don.dong, 1);
        if (!ketQuaKho.ok) {
          hienThongBao(ketQuaKho.loi);
          veDonHang();
          return;
        }
      }
      dsDon.splice(viTri, 1);
      luuDuLieu('vp_donhang', dsDon);
    }
    veDonHang();
    return;
  }
  if (trangThaiMoi == 'Đã hủy' && don.trangThai != 'Đã hủy' && don.coTheoDoiTonKho && don.daTruKho) {
    const ketQuaKho = thayDoiTonKho(don.dong, 1);
    if (!ketQuaKho.ok) {
      hienThongBao(ketQuaKho.loi);
      veDonHang();
      return;
    }
    don.daTruKho = false;
  } else if (don.trangThai == 'Đã hủy' && trangThaiMoi != 'Đã hủy' && don.coTheoDoiTonKho && !don.daTruKho) {
    const ketQuaKho = thayDoiTonKho(don.dong, -1);
    if (!ketQuaKho.ok) {
      hienThongBao(ketQuaKho.loi);
      veDonHang();
      return;
    }
    don.daTruKho = true;
  }
  don.trangThai = trangThaiMoi;
  luuDuLieu('vp_donhang', dsDon);
}

// ---------- Thẻ 4: Người dùng (chỉ Admin) ----------
function veNguoiDung() {
  const ds = layDuLieu('vp_users', []);
  let html = '';
  for (let i = 0; i < ds.length; i++) {
    let nutXoa = '';
    if (ds[i].vaiTro != 'admin') {
      // Tài khoản Admin không có nút Xóa
      nutXoa = '<button class="nut nut-phu" onclick="xoaNguoiDung(' + ds[i].id + ')">Xóa</button>';
    }
    html += '<tr><td>' + ds[i].ten + '</td><td>' + ds[i].email + '</td><td>' + ds[i].sdt + '</td><td>' + TEN_VAI_TRO[ds[i].vaiTro] + '</td><td>' + nutXoa + '</td></tr>';
  }
  document.getElementById('bang-nguoi-dung').innerHTML = html;
}

// Admin thêm tài khoản nhân viên
document.getElementById('form-nv').onsubmit = function (e) {
  e.preventDefault();
  const form = e.target;
  const email = form.elements['email'].value.trim().toLowerCase();
  const ds = layDuLieu('vp_users', []);

  // Email đã có thì báo lỗi
  for (let i = 0; i < ds.length; i++) {
    if (ds[i].email == email) {
      document.getElementById('loi-nv').textContent = 'Email này đã được đăng ký.';
      return;
    }
  }

  ds.push({
    id: Date.now(),
    ten: form.elements['ten'].value.trim(),
    email: email,
    sdt: form.elements['sdt'].value,
    mk: form.elements['mk'].value,
    vaiTro: 'nhanvien',
  });
  luuDuLieu('vp_users', ds);
  document.getElementById('loi-nv').textContent = '';
  form.reset();
  veNguoiDung();
};

// Xóa tài khoản (nhân viên hoặc khách hàng)
function xoaNguoiDung(id) {
  if (!confirm('Xóa người dùng này?')) {
    return;
  }
  const ds = layDuLieu('vp_users', []);
  const dsMoi = [];
  for (let i = 0; i < ds.length; i++) {
    if (ds[i].id != id) {
      dsMoi.push(ds[i]);
    }
  }
  luuDuLieu('vp_users', dsMoi);
  veNguoiDung();
}
