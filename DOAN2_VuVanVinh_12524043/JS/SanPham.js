/* ==========================================================
   SANPHAM.JS - Trang danh sách: tìm kiếm, lọc, sắp xếp
   ========================================================== */

// Tên (id) của các ô nhập trong bộ lọc
const cacO = ['q', 'dm', 'hang', 'gia', 'sx'];

// Nếu địa chỉ có sẵn điều kiện (vd ?dm=tn&hang=Xiaomi) thì điền vào các ô
for (let i = 0; i < cacO.length; i++) {
  const giaTri = layThamSo(cacO[i]);
  if (giaTri != null) {
    document.getElementById(cacO[i]).value = giaTri;
  }
}

// Hàm chính: lọc sản phẩm theo các ô rồi hiển thị
function locSanPham() {
  // Bước 1: đọc giá trị người dùng đã chọn
  const tuKhoa = document.getElementById('q').value.trim().toLowerCase();
  const danhMuc = document.getElementById('dm').value;
  const hang = document.getElementById('hang').value;
  const khoangGia = document.getElementById('gia').value;
  const sapXep = document.getElementById('sx').value;

  // Bước 2: tách khoảng giá "5000000-10000000" thành giá thấp nhất và cao nhất
  let giaTu = 0;
  let giaDen = 999999999;
  if (khoangGia != '') {
    const phan = khoangGia.split('-');
    giaTu = Number(phan[0]);
    giaDen = Number(phan[1]);
  }

  // Bước 3: duyệt từng sản phẩm, đúng hết điều kiện thì cho vào ketQua
  const tatCa = layDanhSachSanPham();
  const ketQua = [];
  for (let i = 0; i < tatCa.length; i++) {
    const sp = tatCa[i];
    const tenVaHang = (sp.ten + ' ' + sp.hang).toLowerCase();

    let dung = true;
    if (tuKhoa != '' && tenVaHang.indexOf(tuKhoa) == -1) dung = false; // không chứa từ khóa
    if (danhMuc != '' && sp.danhMuc != danhMuc) dung = false;
    if (hang != '' && sp.hang != hang) dung = false;
    if (sp.gia < giaTu || sp.gia >= giaDen) dung = false;

    if (dung) {
      ketQua.push(sp);
    }
  }

  // Bước 4: sắp xếp theo giá nếu được chọn
  if (sapXep == 'tang') {
    ketQua.sort(function (a, b) {
      return a.gia - b.gia;
    });
  }
  if (sapXep == 'giam') {
    ketQua.sort(function (a, b) {
      return b.gia - a.gia;
    });
  }

  // Bước 5: hiển thị
  document.getElementById('kq').textContent = ketQua.length + ' sản phẩm';
  let html = '';
  for (let i = 0; i < ketQua.length; i++) {
    html = html + taoTheSanPham(ketQua[i]);
  }
  if (ketQua.length == 0) {
    html = '<p>Không có sản phẩm phù hợp. Hãy thử bỏ bớt bộ lọc.</p>';
  }
  document.getElementById('luoi').innerHTML = html;
}

// Mỗi khi người dùng thay đổi một ô thì lọc lại
for (let i = 0; i < cacO.length; i++) {
  document.getElementById(cacO[i]).addEventListener('input', locSanPham);
}

// Nút "Xóa bộ lọc": xóa trắng các ô rồi lọc lại
document.getElementById('xoa').onclick = function () {
  for (let i = 0; i < cacO.length; i++) {
    document.getElementById(cacO[i]).value = '';
  }
  locSanPham();
};

locSanPham(); // chạy lần đầu khi mở trang
