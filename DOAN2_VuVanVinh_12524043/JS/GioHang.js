/* ==========================================================
   GIOHANG.JS - Trang giỏ hàng
   ========================================================== */

function hienThiGio() {
  const gio = layGio();
  const oGio = document.getElementById('gio');

  // Giỏ trống
  if (gio.length == 0) {
    oGio.innerHTML = '<p>Giỏ hàng đang trống. <a href="SanPham.html"><b>Chọn sản phẩm</b></a></p>';
    return;
  }

  let html = '';
  let tongTien = 0;

  // Mỗi dòng trong giỏ là một khối .hang-gio
  for (let i = 0; i < gio.length; i++) {
    const sp = timSanPham(gio[i].id);
    if (sp == null) {
      continue; // sản phẩm đã bị xóa khỏi cửa hàng thì bỏ qua
    }

    // Tìm ảnh theo màu đã chọn
    let anh = sp.mau[0].anh;
    for (let j = 0; j < sp.mau.length; j++) {
      if (sp.mau[j].ten == gio[i].mau) {
        anh = sp.mau[j].anh;
      }
    }
    if (sp.id == 'xm-dt-1' && gio[i].mau == 'Đen') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'xm-dt-1' && gio[i].mau == 'Xanh dương') {
      anh = 'ANH/Xiaomi/xiaomi-15-ultra-mauxanhduong.jpg';
    }
    if (sp.id == 'xm-dt-1' && gio[i].mau == 'Trắng') {
      anh = 'ANH/Xiaomi/xiaomi-15-ultra-mau-trang.jpg';
    }
    if (sp.id == 'xm-dt-2' && gio[i].mau == 'Đen') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'xm-dt-2' && gio[i].mau == 'Trắng') {
      anh = 'ANH/Xiaomi/xiaomi-15-mautrang.png';
    }
    if (sp.id == 'xm-dt-2' && gio[i].mau == 'Xanh dương') {
      anh = 'ANH/Xiaomi/xiaomi-15-mauxanhduong.png';
    }
    if (sp.id == 'xm-dt-3' && gio[i].mau == 'Đen') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'xm-dt-3' && gio[i].mau == 'Trắng') {
      anh = 'ANH/Xiaomi/xiaomi-14-ultra-mautrang.png';
    }
    if (sp.id == 'xm-dt-3' && gio[i].mau == 'Xanh dương') {
      anh = 'ANH/Xiaomi/xiaomi-14-ultra-mauxanhduong.png';
    }
    if (sp.id == 'xm-dt-4' && gio[i].mau == 'Đen') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'xm-dt-4' && gio[i].mau == 'Trắng') {
      anh = 'ANH/Xiaomi/xiaomi-14t-pro-mautrang.png';
    }
    if (sp.id == 'xm-dt-4' && gio[i].mau == 'Xanh dương') {
      anh = 'ANH/Xiaomi/xiaomi-14t-pro-mauxanhduong.png';
    }
    if (sp.id == 'gp-dt-1' && gio[i].mau == 'Obsidian') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'gp-dt-1' && gio[i].mau == 'Porcelain') {
      anh = 'ANH/GooglePixel/google-pixel-10pro-fold-mautranggom.png';
    }
    if (sp.id == 'gp-dt-1' && gio[i].mau == 'Moonstone') {
      anh = 'ANH/GooglePixel/google-pixel-10pro-fold-mamxam.png';
    }
    if (sp.id == 'gp-dt-2' && gio[i].mau == 'Obsidian') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'gp-dt-2' && gio[i].mau == 'Porcelain') {
      anh = 'ANH/GooglePixel/google-pixel-10proXL-mautrang.png';
    }
    if (sp.id == 'gp-dt-2' && gio[i].mau == 'Moonstone') {
      anh = 'ANH/GooglePixel/google-pixel-10proXL-mauxam.png';
    }
    if (sp.id == 'gp-dt-3' && gio[i].mau == 'Obsidian') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'gp-dt-3' && gio[i].mau == 'Porcelain') {
      anh = 'ANH/GooglePixel/google-pixel-10pro-mautrang.png';
    }
    if (sp.id == 'gp-dt-3' && gio[i].mau == 'Moonstone') {
      anh = 'ANH/GooglePixel/google-pixel-10pro-mauxam.png';
    }
    if (sp.id == 'gp-dt-4' && gio[i].mau == 'Obsidian') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'gp-dt-4' && gio[i].mau == 'Porcelain') {
      anh = 'ANH/GooglePixel/google-pixel-9proXL-mautrang.png';
    }
    if (sp.id == 'gp-dt-4' && gio[i].mau == 'Moonstone') {
      anh = 'ANH/GooglePixel/google-pixel-9proXL-mauxam.png';
    }
    if (sp.id == 'xm-mtb-1' && gio[i].mau == 'Xám') {
      anh = layAnhSanPham(sp);
    }
    if (sp.id == 'xm-mtb-1' && gio[i].mau == 'Bạc') {
      anh = 'ANH/MayTinhBang/xiaomi-pad-6max-14-maubac.png';
    }
    if (sp.id == 'xm-mtb-1' && gio[i].mau == 'Xanh dương') {
      anh = 'ANH/MayTinhBang/xiaomi-pad-6max-14-mauxanhduong.png';
    }

    const thanhTien = sp.gia * gio[i].sl;
    tongTien = tongTien + thanhTien;

    html += `
      <div class="hang-gio">
        <img src="${duongDanAnh(anh)}" alt="${sp.ten}">
        <div>
          <b>${sp.ten}</b><br>
          <small>${sp.hang} - Màu ${gio[i].mau}<br>Còn trong kho: ${sp.tonKho}</small>
        </div>
        <input type="number" min="1" max="${Math.max(1, sp.tonKho)}" value="${gio[i].sl}" onchange="doiSoLuong(${i}, this.value)">
        <b>${dinhDangTien(thanhTien)}</b>
        <button class="xoa" onclick="xoaDong(${i})">Xóa</button>
      </div>`;
  }

  html += `
    <div class="tong">
      Tạm tính: <strong>${dinhDangTien(tongTien)}</strong><br><br>
      <a class="nut" href="ThanhToan.html">Thanh toán</a>
    </div>`;

  oGio.innerHTML = html;
}

// Đổi số lượng của dòng thứ viTri (ít nhất là 1)
function doiSoLuong(viTri, soMoi) {
  const gio = layGio();
  soMoi = Number(soMoi);
  const dong = gio[viTri];
  if (dong == undefined || !Number.isInteger(soMoi) || soMoi < 1) {
    hienThongBao('Số lượng phải là số nguyên lớn hơn 0.');
    hienThiGio();
    return;
  }
  const sp = timSanPham(dong.id);
  if (sp == null) {
    hienThongBao('Không tìm thấy sản phẩm trong kho.');
    hienThiGio();
    return;
  }
  let soLuongCacDongKhac = 0;
  for (let i = 0; i < gio.length; i++) {
    if (i != viTri && gio[i].id == dong.id) {
      soLuongCacDongKhac += Number(gio[i].sl) || 0;
    }
  }
  if (soMoi + soLuongCacDongKhac > sp.tonKho) {
    hienThongBao('Chỉ còn ' + Math.max(0, sp.tonKho - soLuongCacDongKhac) + ' sản phẩm trong kho.');
    hienThiGio();
    return;
  }
  dong.sl = soMoi;
  luuDuLieu('vp_gio', gio);
  capNhatSoGio();
  hienThiGio();
}

// Xóa dòng thứ viTri khỏi giỏ
function xoaDong(viTri) {
  const gio = layGio();
  gio.splice(viTri, 1); // xóa 1 phần tử tại vị trí viTri
  luuDuLieu('vp_gio', gio);
  capNhatSoGio();
  hienThiGio();
}

hienThiGio();
