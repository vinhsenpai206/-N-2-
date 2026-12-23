/* ==========================================================
   TRANGCHU.JS - Trang chủ: ảnh banner và các nhóm sản phẩm
   ========================================================== */

// 1. Ảnh sản phẩm tự chuyển trong banner
const maBanner = ['xm-dt-1', 'gp-dt-1', 'xm-mtb-1'];
const cacAnhBanner = [];
for (let i = 0; i < maBanner.length; i++) {
  const sp = timSanPham(maBanner[i]);
  if (sp != null) {
    cacAnhBanner.push(sp);
  }
}

const khungBanner = document.getElementById('hero-anh');
let htmlBanner = '';
for (let i = 0; i < cacAnhBanner.length; i++) {
  const sp = cacAnhBanner[i];
  const lopHoatDong = i == 0 ? ' active' : '';
  htmlBanner += '<a class="hero-slide' + lopHoatDong + '" href="ChiTietSanPham.html?id=' + sp.id + '" aria-label="Xem ' + sp.ten + '" aria-hidden="' + (i != 0) + '"><img src="' + duongDanAnh(layAnhSanPham(sp)) + '" alt="' + sp.ten + '"></a>';
}
if (cacAnhBanner.length > 1) {
  htmlBanner += '<div class="hero-dots" role="group" aria-label="Chọn ảnh giới thiệu">';
  for (let i = 0; i < cacAnhBanner.length; i++) {
    htmlBanner += '<button class="hero-dot' + (i == 0 ? ' active' : '') + '" type="button" aria-label="Hiện ảnh ' + (i + 1) + '" aria-current="' + (i == 0) + '"></button>';
  }
  htmlBanner += '</div>';
}
khungBanner.innerHTML = htmlBanner;

const cacSlideBanner = khungBanner.querySelectorAll('.hero-slide');
const cacNutBanner = khungBanner.querySelectorAll('.hero-dot');
let slideBannerHienTai = 0;

function hienThiSlideBanner(viTri) {
  slideBannerHienTai = viTri;
  for (let i = 0; i < cacSlideBanner.length; i++) {
    const dangHien = i == viTri;
    cacSlideBanner[i].classList.toggle('active', dangHien);
    cacSlideBanner[i].setAttribute('aria-hidden', String(!dangHien));
    cacNutBanner[i].classList.toggle('active', dangHien);
    cacNutBanner[i].setAttribute('aria-current', String(dangHien));
  }
}

for (let i = 0; i < cacNutBanner.length; i++) {
  cacNutBanner[i].addEventListener('click', function () {
    hienThiSlideBanner(i);
  });
}

if (cacSlideBanner.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(function () {
    hienThiSlideBanner((slideBannerHienTai + 1) % cacSlideBanner.length);
  }, 3000);
}

// 2. Bốn nhóm sản phẩm: điện thoại (dt), máy tính bảng (mtb), tai nghe (tn), đồng hồ (dh)
const cacNhom = ['dt', 'mtb', 'tn', 'dh'];
const danhSach = layDanhSachSanPham();

for (let n = 0; n < cacNhom.length; n++) {
  let html = '';
  // Duyệt tất cả sản phẩm, lấy những cái thuộc nhóm này
  for (let i = 0; i < danhSach.length; i++) {
    if (danhSach[i].danhMuc == cacNhom[n]) {
      html = html + taoTheSanPham(danhSach[i]);
    }
  }
  // Đưa vào ô có id "luoi-dt", "luoi-mtb", ... trong file HTML
  document.getElementById('luoi-' + cacNhom[n]).innerHTML = html;
}
