/* ==========================================================
   CHITIET.JS - Trang chi tiết sản phẩm: màu sắc, thông số
   ========================================================== */

const sp = timSanPham(layThamSo('id')); // mã sản phẩm lấy từ địa chỉ ?id=...
let mauDangChon = 0; // vị trí màu đang chọn (0 = màu đầu tiên)

if (sp == null) {
  document.getElementById('chi-tiet').innerHTML = '<p>Không tìm thấy sản phẩm. <a href="SanPham.html"><b>Quay lại danh sách</b></a></p>';
} else {
  hienThiChiTiet();
}

function hienThiChiTiet() {
  document.title = sp.ten + ' | VEX PIXEL';

  // Thông tin cơ bản
  document.getElementById('anh-chinh').src = duongDanAnh(anhTheoMau(0));
  document.getElementById('ten-sp').textContent = sp.ten;
  document.getElementById('gia-sp').textContent = dinhDangTien(sp.gia);
  document.getElementById('mo-ta').textContent = sp.moTa;
  document.getElementById('ten-mau').textContent = sp.mau[0].ten;
  document.getElementById('ton-kho-sp').textContent = 'Tồn kho: ' + sp.tonKho;
  document.getElementById('sl').max = Math.max(1, sp.tonKho);

  const nhanHang = document.getElementById('nhan-hang');
  nhanHang.textContent = sp.hang;
  if (sp.hang == 'Xiaomi') {
    nhanHang.className = 'nhan xm';
  } else {
    nhanHang.className = 'nhan gp';
  }

  // Các nút chọn màu và ảnh nhỏ theo màu
  let htmlMau = '';
  let htmlAnhNho = '';
  for (let i = 0; i < sp.mau.length; i++) {
    let lop = '';
    if (i == 0) {
      lop = 'on'; // màu đầu tiên đang được chọn
    }
    htmlMau += '<button class="o-mau ' + lop + '" style="background:' + sp.mau[i].ma + '" title="' + sp.mau[i].ten + '" onclick="chonMau(' + i + ')"></button>';
    htmlAnhNho += '<button class="' + lop + '" onclick="chonMau(' + i + ')"><img src="' + duongDanAnh(anhTheoMau(i)) + '" alt="' + sp.mau[i].ten + '"></button>';
  }
  document.getElementById('chon-mau').innerHTML = htmlMau;
  document.getElementById('thu-nho').innerHTML = htmlAnhNho;

  // Thông số nổi bật (5 ô)
  let htmlNoiBat = '';
  for (let i = 0; i < sp.thongSo.length; i++) {
    htmlNoiBat += '<div><b>' + sp.thongSo[i][0] + '</b>' + sp.thongSo[i][1] + '</div>';
  }
  document.getElementById('noi-bat').innerHTML = htmlNoiBat;

  // Bảng thông số kỹ thuật chi tiết: mỗi nhóm có 1 dòng tiêu đề và nhiều dòng thông số
  let htmlBang = '';
  for (let i = 0; i < sp.chiTiet.length; i++) {
    const nhom = sp.chiTiet[i];
    htmlBang += '<tr class="nhom"><th colspan="2">' + nhom.nhom + '</th></tr>';
    for (let j = 0; j < nhom.muc.length; j++) {
      htmlBang += '<tr><td>' + nhom.muc[j][0] + '</td><td>' + nhom.muc[j][1] + '</td></tr>';
    }
  }
  document.getElementById('bang-ts').innerHTML = htmlBang;

  // 4 sản phẩm cùng danh mục (trừ chính nó)
  const tatCa = layDanhSachSanPham();
  let htmlLienQuan = '';
  let dem = 0;
  for (let i = 0; i < tatCa.length; i++) {
    if (tatCa[i].danhMuc == sp.danhMuc && tatCa[i].id != sp.id && dem < 4) {
      htmlLienQuan += taoTheSanPham(tatCa[i]);
      dem = dem + 1;
    }
  }
  document.getElementById('lien-quan').innerHTML = htmlLienQuan;
}

function anhTheoMau(vitri) {
  if (sp.id == 'xm-dt-4' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'xm-dt-4' && vitri == 1) {
    return 'ANH/Xiaomi/xiaomi-14t-pro-mautrang.png';
  }
  if (sp.id == 'xm-dt-4' && vitri == 2) {
    return 'ANH/Xiaomi/xiaomi-14t-pro-mauxanhduong.png';
  }
  if (sp.id == 'xm-dt-3' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'xm-dt-3' && vitri == 1) {
    return 'ANH/Xiaomi/xiaomi-14-ultra-mautrang.png';
  }
  if (sp.id == 'xm-dt-3' && vitri == 2) {
    return 'ANH/Xiaomi/xiaomi-14-ultra-mauxanhduong.png';
  }
  if (sp.id == 'xm-dt-2' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'xm-dt-2' && vitri == 1) {
    return 'ANH/Xiaomi/xiaomi-15-mautrang.png';
  }
  if (sp.id == 'xm-dt-2' && vitri == 2) {
    return 'ANH/Xiaomi/xiaomi-15-mauxanhduong.png';
  }
  if (sp.id == 'gp-dt-1' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'gp-dt-1' && vitri == 1) {
    return 'ANH/GooglePixel/google-pixel-10pro-fold-mautranggom.png';
  }
  if (sp.id == 'gp-dt-1' && vitri == 2) {
    return 'ANH/GooglePixel/google-pixel-10pro-fold-mamxam.png';
  }
  if (sp.id == 'gp-dt-2' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'gp-dt-2' && vitri == 1) {
    return 'ANH/GooglePixel/google-pixel-10proXL-mautrang.png';
  }
  if (sp.id == 'gp-dt-2' && vitri == 2) {
    return 'ANH/GooglePixel/google-pixel-10proXL-mauxam.png';
  }
  if (sp.id == 'gp-dt-3' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'gp-dt-3' && vitri == 1) {
    return 'ANH/GooglePixel/google-pixel-10pro-mautrang.png';
  }
  if (sp.id == 'gp-dt-3' && vitri == 2) {
    return 'ANH/GooglePixel/google-pixel-10pro-mauxam.png';
  }
  if (sp.id == 'gp-dt-4' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'gp-dt-4' && vitri == 1) {
    return 'ANH/GooglePixel/google-pixel-9proXL-mautrang.png';
  }
  if (sp.id == 'gp-dt-4' && vitri == 2) {
    return 'ANH/GooglePixel/google-pixel-9proXL-mauxam.png';
  }
  if (sp.id == 'xm-mtb-1' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'xm-mtb-1' && vitri == 1) {
    return 'ANH/MayTinhBang/xiaomi-pad-6max-14-maubac.png';
  }
  if (sp.id == 'xm-mtb-1' && vitri == 2) {
    return 'ANH/MayTinhBang/xiaomi-pad-6max-14-mauxanhduong.png';
  }
  if (sp.id == 'xm-dt-1' && vitri == 0) {
    return layAnhSanPham(sp);
  }
  if (sp.id == 'xm-dt-1' && vitri == 1) {
    return 'ANH/Xiaomi/xiaomi-15-ultra-mau-trang.jpg';
  }
  if (sp.id == 'xm-dt-1' && vitri == 2) {
    return 'ANH/Xiaomi/xiaomi-15-ultra-mauxanhduong.jpg';
  }
  return sp.mau[vitri].anh;
}

// Khi bấm vào một màu: đổi ảnh, đổi tên màu, đổi nút đang chọn
function chonMau(vitri) {
  mauDangChon = vitri;
  document.getElementById('anh-chinh').src = duongDanAnh(anhTheoMau(vitri));
  document.getElementById('ten-mau').textContent = sp.mau[vitri].ten;

  const cacNutMau = document.querySelectorAll('.o-mau');
  const cacAnhNho = document.querySelectorAll('.thu-nho button');
  for (let i = 0; i < cacNutMau.length; i++) {
    cacNutMau[i].classList.remove('on');
    cacAnhNho[i].classList.remove('on');
  }
  cacNutMau[vitri].classList.add('on');
  cacAnhNho[vitri].classList.add('on');
}

// Số lượng người dùng nhập (ít nhất là 1)
function laySoLuong() {
  let so = Number(document.getElementById('sl').value);
  if (so < 1 || isNaN(so)) {
    so = 1;
  }
  return so;
}

function themTuTrang() {
  themVaoGio(sp.id, laySoLuong(), sp.mau[mauDangChon].ten);
}

function muaNgayTuTrang() {
  muaNgay(sp.id, laySoLuong(), sp.mau[mauDangChon].ten);
}
