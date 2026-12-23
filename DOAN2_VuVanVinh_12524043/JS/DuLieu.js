/* ==========================================================
   DULIEU.JS - Dữ liệu mẫu của cửa hàng (32 sản phẩm flagship)
   Mỗi sản phẩm gồm:
     id, ten, hang (Xiaomi / Google Pixel), danhMuc, gia, anh, moTa
     mau      : danh sách màu (tên, mã màu, ảnh theo màu)
     thongSo  : 5 thông số cơ bản (hiện khi rê chuột vào sản phẩm)
     chiTiet  : thông số kỹ thuật chi tiết chia theo nhóm
   Danh mục: dt = Điện thoại, mtb = Máy tính bảng, tn = Tai nghe, dh = Đồng hồ
   ========================================================== */
const DANH_MUC = {
  dt: "Điện thoại",
  mtb: "Máy tính bảng",
  tn: "Tai nghe",
  dh: "Đồng hồ thông minh",
};

const SANPHAM = [
  {
    id: "xm-dt-1",
    ten: "Xiaomi 15 Ultra",
    hang: "Xiaomi",
    danhMuc: "dt",
    gia: 32990000,
    anh: "ANH/Xiaomi/xiaomi-15-ultra-mauden.jpg",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/Xiaomi/xiaomi-15-ultra-mauden.jpg",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/Xiaomi/xiaomi-15-ultra-mau-trang.jpg",
      },
      {
        ten: "Xanh dương",
        ma: "#3b6ea8",
        anh: "ANH/Xiaomi/xiaomi-15-ultra-mauxanhduong.jpg",
      },
    ],
    thongSo: [
      ["Màn hình", '6.73" LTPO AMOLED 120Hz, 3200 nits'],
      ["Chip", "Snapdragon 8 Elite"],
      ["RAM / ROM", "16GB / 512GB"],
      ["Camera sau", "Leica 50MP + 50MP + 200MP + 50MP"],
      ["Pin & sạc", "5410mAh, sạc có dây 90W, không dây 80W"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.73" LTPO AMOLED 120Hz, 3200 nits']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8 Elite"],
          ["RAM / ROM", "16GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "Leica 50MP + 50MP + 200MP + 50MP"],
          ["Camera trước", "32MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5410mAh, sạc có dây 90W, không dây 80W"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "226 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth 5.4, NFC, 2 SIM"],
        ],
      },
    ],
    moTa: "Xiaomi 15 Ultra là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dt-2",
    ten: "Xiaomi 15",
    hang: "Xiaomi",
    danhMuc: "dt",
    gia: 22990000,
    anh: "ANH/Xiaomi/xiaomi-15-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/Xiaomi/xiaomi-15-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/Xiaomi/xiaomi-15-mautrang.png",
      },
      {
        ten: "Xanh dương",
        ma: "#3b6ea8",
        anh: "ANH/Xiaomi/xiaomi-15-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.36" LTPO AMOLED 120Hz'],
      ["Chip", "Snapdragon 8 Elite"],
      ["RAM / ROM", "12GB / 512GB"],
      ["Camera sau", "Leica 50MP + 50MP + 50MP"],
      ["Pin & sạc", "5240mAh, sạc 90W"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.36" LTPO AMOLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8 Elite"],
          ["RAM / ROM", "12GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "Leica 50MP + 50MP + 50MP"],
          ["Camera trước", "32MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5240mAh, sạc 90W"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "191 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth 5.4, NFC, 2 SIM"],
        ],
      },
    ],
    moTa: "Xiaomi 15 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dt-3",
    ten: "Xiaomi 14 Ultra",
    hang: "Xiaomi",
    danhMuc: "dt",
    gia: 27990000,
    anh: "ANH/Xiaomi/xiaomi-14-ultra-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/Xiaomi/xiaomi-14-ultra-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/Xiaomi/xiaomi-14-ultra-mautrang.png",
      },
      {
        ten: "Xanh dương",
        ma: "#3b6ea8",
        anh: "ANH/Xiaomi/xiaomi-14-ultra-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.73" LTPO AMOLED 120Hz'],
      ["Chip", "Snapdragon 8 Gen 3"],
      ["RAM / ROM", "16GB / 512GB"],
      ["Camera sau", "Leica 4 camera 50MP"],
      ["Pin & sạc", "5000mAh, sạc 90W"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.73" LTPO AMOLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8 Gen 3"],
          ["RAM / ROM", "16GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "Leica 4 camera 50MP"],
          ["Camera trước", "32MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5000mAh, sạc 90W"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "219,8 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth 5.4, NFC, 2 SIM"],
        ],
      },
    ],
    moTa: "Xiaomi 14 Ultra là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dt-4",
    ten: "Xiaomi 14T Pro",
    hang: "Xiaomi",
    danhMuc: "dt",
    gia: 17990000,
    anh: "ANH/Xiaomi/xiaomi-14t-pro-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/Xiaomi/xiaomi-14t-pro-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/Xiaomi/xiaomi-14t-pro-mautrang.png",
      },
      {
        ten: "Xanh dương",
        ma: "#3b6ea8",
        anh: "ANH/Xiaomi/xiaomi-14t-pro-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.67" AMOLED 144Hz'],
      ["Chip", "Dimensity 9300+"],
      ["RAM / ROM", "12GB / 512GB"],
      ["Camera sau", "Leica 50MP + 50MP + 12MP"],
      ["Pin & sạc", "5000mAh, sạc 120W"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.67" AMOLED 144Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Dimensity 9300+"],
          ["RAM / ROM", "12GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "Leica 50MP + 50MP + 12MP"],
          ["Camera trước", "32MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5000mAh, sạc 120W"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "209 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth 5.4, NFC, 2 SIM"],
        ],
      },
    ],
    moTa: "Xiaomi 14T Pro là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dt-1",
    ten: "Google Pixel 10 Pro Fold",
    hang: "Google Pixel",
    danhMuc: "dt",
    gia: 46990000,
    anh: "ANH/GooglePixel/google-pixel-10pro-fold-mauden.png",
    mau: [
      {
        ten: "Obsidian",
        ma: "#202327",
        anh: "ANH/GooglePixel/google-pixel-10pro-fold-mauden.png",
      },
      {
        ten: "Porcelain",
        ma: "#e9e4da",
        anh: "ANH/GooglePixel/google-pixel-10pro-fold-mautranggom.png",
      },
      {
        ten: "Moonstone",
        ma: "#7f93a1",
        anh: "ANH/GooglePixel/google-pixel-10pro-fold-mamxam.png",
      },
    ],
    thongSo: [
      ["Màn hình", 'Màn trong 8" LTPO OLED 120Hz'],
      ["Chip", "Tensor G5"],
      ["RAM / ROM", "16GB / 256GB"],
      ["Camera sau", "48MP + 10.5MP + 10.8MP"],
      ["Pin & sạc", "5015mAh, sạc 30W, Qi2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", 'Màn trong 8" LTPO OLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G5"],
          ["RAM / ROM", "16GB / 256GB"],
          ["Hệ điều hành", "Android, cập nhật hệ điều hành và bảo mật 7 năm"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "48MP + 10.5MP + 10.8MP"],
          ["Camera trước", "10MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5015mAh, sạc 30W, Qi2"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "258 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth, NFC, eSIM + nano SIM"],
        ],
      },
    ],
    moTa: "Google Pixel 10 Pro Fold là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dt-2",
    ten: "Google Pixel 10 Pro XL",
    hang: "Google Pixel",
    danhMuc: "dt",
    gia: 34990000,
    anh: "ANH/GooglePixel/google-pixel-10proXL-mauden.png",
    mau: [
      {
        ten: "Obsidian",
        ma: "#202327",
        anh: "ANH/GooglePixel/google-pixel-10proXL-mauden.png",
      },
      {
        ten: "Porcelain",
        ma: "#e9e4da",
        anh: "ANH/GooglePixel/google-pixel-10proXL-mautrang.png",
      },
      {
        ten: "Moonstone",
        ma: "#7f93a1",
        anh: "ANH/GooglePixel/google-pixel-10proXL-mauxam.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.8" LTPO OLED 120Hz'],
      ["Chip", "Tensor G5"],
      ["RAM / ROM", "16GB / 256GB"],
      ["Camera sau", "50MP + 48MP + 48MP"],
      ["Pin & sạc", "5200mAh, sạc 45W, Qi2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.8" LTPO OLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G5"],
          ["RAM / ROM", "16GB / 256GB"],
          ["Hệ điều hành", "Android, cập nhật hệ điều hành và bảo mật 7 năm"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "50MP + 48MP + 48MP"],
          ["Camera trước", "42MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5200mAh, sạc 45W, Qi2"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "232 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth, NFC, eSIM + nano SIM"],
        ],
      },
    ],
    moTa: "Google Pixel 10 Pro XL là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dt-3",
    ten: "Google Pixel 10 Pro",
    hang: "Google Pixel",
    danhMuc: "dt",
    gia: 29990000,
    anh: "ANH/GooglePixel/google-pixel-10pro-mauden.png",
    mau: [
      {
        ten: "Obsidian",
        ma: "#202327",
        anh: "ANH/GooglePixel/google-pixel-10pro-mauden.png",
      },
      {
        ten: "Porcelain",
        ma: "#e9e4da",
        anh: "ANH/GooglePixel/google-pixel-10pro-mautrang.png",
      },
      {
        ten: "Moonstone",
        ma: "#7f93a1",
        anh: "ANH/GooglePixel/google-pixel-10pro-mauxam.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.3" LTPO OLED 120Hz'],
      ["Chip", "Tensor G5"],
      ["RAM / ROM", "16GB / 256GB"],
      ["Camera sau", "50MP + 48MP + 48MP"],
      ["Pin & sạc", "4870mAh, sạc 30W, Qi2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.3" LTPO OLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G5"],
          ["RAM / ROM", "16GB / 256GB"],
          ["Hệ điều hành", "Android, cập nhật hệ điều hành và bảo mật 7 năm"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "50MP + 48MP + 48MP"],
          ["Camera trước", "42MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "4870mAh, sạc 30W, Qi2"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "207 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth, NFC, eSIM + nano SIM"],
        ],
      },
    ],
    moTa: "Google Pixel 10 Pro là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dt-4",
    ten: "Google Pixel 9 Pro XL",
    hang: "Google Pixel",
    danhMuc: "dt",
    gia: 26990000,
    anh: "ANH/GooglePixel/google-pixel-9proXL-mauden.png",
    mau: [
      {
        ten: "Obsidian",
        ma: "#202327",
        anh: "ANH/GooglePixel/google-pixel-9proXL-mauden.png",
      },
      {
        ten: "Porcelain",
        ma: "#e9e4da",
        anh: "ANH/GooglePixel/google-pixel-9proXL-mautrang.png",
      },
      {
        ten: "Moonstone",
        ma: "#7f93a1",
        anh: "ANH/GooglePixel/google-pixel-9proXL-mauxam.png",
      },
    ],
    thongSo: [
      ["Màn hình", '6.8" LTPO OLED 120Hz'],
      ["Chip", "Tensor G4"],
      ["RAM / ROM", "16GB / 256GB"],
      ["Camera sau", "50MP + 48MP + 48MP"],
      ["Pin & sạc", "5060mAh, sạc 37W"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '6.8" LTPO OLED 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G4"],
          ["RAM / ROM", "16GB / 256GB"],
          ["Hệ điều hành", "Android, cập nhật hệ điều hành và bảo mật 7 năm"],
        ],
      },
      {
        nhom: "Camera",
        muc: [
          ["Camera sau", "50MP + 48MP + 48MP"],
          ["Camera trước", "42MP"],
        ],
      },
      {
        nhom: "Pin và sạc",
        muc: [["Pin & sạc", "5060mAh, sạc 37W"]],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Kháng nước, bụi", "IP68"],
          ["Trọng lượng", "221 g"],
          ["Kết nối", "5G, Wi-Fi 7, Bluetooth, NFC, eSIM + nano SIM"],
        ],
      },
    ],
    moTa: "Google Pixel 9 Pro XL là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-mtb-1",
    ten: "Xiaomi Pad 6 Max 14",
    hang: "Xiaomi",
    danhMuc: "mtb",
    gia: 18990000,
    anh: "ANH/MayTinhBang/xiaomi-pad-6max-14-mauxam.png",
    mau: [
      {
        ten: "Xám",
        ma: "#50545c",
        anh: "ANH/MayTinhBang/xiaomi-pad-6max-14-mauxam.png",
      },
      {
        ten: "Bạc",
        ma: "#cfd3da",
        anh: "ANH/MayTinhBang/xiaomi-pad-6max-14-maubac.png",
      },
      {
        ten: "Xanh dương",
        ma: "#4b78b0",
        anh: "ANH/MayTinhBang/xiaomi-pad-6max-14-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '14" 2.8K 120Hz'],
      ["Chip", "Snapdragon 8+ Gen 1"],
      ["RAM / ROM", "12GB / 512GB"],
      ["Pin", "10000mAh, sạc 67W"],
      ["Phụ kiện", "Bút Xiaomi Smart Pen"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '14" 2.8K 120Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8+ Gen 1"],
          ["RAM / ROM", "12GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "10000mAh, sạc 67W"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "50MP + 8MP"],
          ["Loa", "Loa 4 kênh Dolby Atmos"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "750 g"],
          ["Phụ kiện", "Bút Xiaomi Smart Pen"],
          ["Kết nối", "Wi-Fi, Bluetooth, USB-C"],
        ],
      },
    ],
    moTa: "Xiaomi Pad 6 Max 14 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-mtb-2",
    ten: "Xiaomi Pad 6S Pro 12.4",
    hang: "Xiaomi",
    danhMuc: "mtb",
    gia: 16990000,
    anh: "ANH/MayTinhBang/xiaomi-pad-6s-12.4-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#222222",
        anh: "ANH/MayTinhBang/xiaomi-pad-6s-12.4-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/MayTinhBang/xiaomi-pad-6s-12.4-mautrang.png",
      },
      {
        ten: "Xanh dương",
        ma: "#4b78b0",
        anh: "ANH/MayTinhBang/xiaomi-pad-6s-12.4-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '12.4" 3K 144Hz'],
      ["Chip", "Snapdragon 8 Gen 2"],
      ["RAM / ROM", "12GB / 512GB"],
      ["Pin", "10000mAh, sạc 120W"],
      ["Phụ kiện", "Bút Xiaomi Focus Pen"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '12.4" 3K 144Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8 Gen 2"],
          ["RAM / ROM", "12GB / 512GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "10000mAh, sạc 120W"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "50MP + 32MP"],
          ["Loa", "Loa kép Dolby Atmos"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "590 g"],
          ["Phụ kiện", "Bút Xiaomi Focus Pen"],
          ["Kết nối", "Wi-Fi, Bluetooth, USB-C"],
        ],
      },
    ],
    moTa: "Xiaomi Pad 6S Pro 12.4 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-mtb-3",
    ten: "Xiaomi Pad 7 Pro",
    hang: "Xiaomi",
    danhMuc: "mtb",
    gia: 13990000,
    anh: "ANH/MayTinhBang/xiaomi-pad-7-pro.png",
    mau: [
      {
        ten: "Xám",
        ma: "#50545c",
        anh: "ANH/MayTinhBang/xiaomi-pad-7-pro.png",
      },
      {
        ten: "Bạc",
        ma: "#cfd3da",
        anh: "ANH/MayTinhBang/xiaomi-pad-7-pro-maubac.png",
      },
      {
        ten: "Xanh dương",
        ma: "#4b78b0",
        anh: "ANH/MayTinhBang/xiaomi-pad-7-pro-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '11.2" 3.2K 144Hz'],
      ["Chip", "Snapdragon 8s Gen 3"],
      ["RAM / ROM", "8GB / 256GB"],
      ["Pin", "6000mAh, sạc 67W"],
      ["Phụ kiện", "Bút Xiaomi Focus Pen 2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '11.2" 3.2K 144Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 8s Gen 3"],
          ["RAM / ROM", "8GB / 256GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "6000mAh, sạc 67W"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "50MP + 32MP"],
          ["Loa", "Loa 4 kênh Dolby Atmos"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "500 g"],
          ["Phụ kiện", "Bút Xiaomi Focus Pen 2"],
          ["Kết nối", "Wi-Fi, Bluetooth, USB-C"],
        ],
      },
    ],
    moTa: "Xiaomi Pad 7 Pro là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-mtb-4",
    ten: "Xiaomi Pad 7",
    hang: "Xiaomi",
    danhMuc: "mtb",
    gia: 9990000,
    anh: "ANH/MayTinhBang/xiaomi-pad-7.webp",
    mau: [
      {
        ten: "Xám",
        ma: "#50545c",
        anh: "ANH/MayTinhBang/xiaomi-pad-7.webp",
      },
      {
        ten: "Bạc",
        ma: "#cfd3da",
        anh: "ANH/MayTinhBang/xiaomi-pad-7-maubac.png",
      },
      {
        ten: "Xanh dương",
        ma: "#4b78b0",
        anh: "ANH/MayTinhBang/xiaomi-pad-7-mauxanhduong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '11.2" 3.2K 144Hz'],
      ["Chip", "Snapdragon 7+ Gen 3"],
      ["RAM / ROM", "8GB / 256GB"],
      ["Pin", "8850mAh, sạc 45W"],
      ["Phụ kiện", "Bút Xiaomi Focus Pen"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '11.2" 3.2K 144Hz']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Snapdragon 7+ Gen 3"],
          ["RAM / ROM", "8GB / 256GB"],
          ["Hệ điều hành", "Xiaomi HyperOS (Android)"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "8850mAh, sạc 45W"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "13MP + 8MP"],
          ["Loa", "Loa 4 kênh Dolby Atmos"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "500 g"],
          ["Phụ kiện", "Bút Xiaomi Focus Pen"],
          ["Kết nối", "Wi-Fi, Bluetooth, USB-C"],
        ],
      },
    ],
    moTa: "Xiaomi Pad 7 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-mtb-1",
    ten: "Google Pixel Tablet 256GB",
    hang: "Google Pixel",
    danhMuc: "mtb",
    gia: 17990000,
    anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
    mau: [
      {
        ten: "Bạc",
        ma: "#e8e3da",
        anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
      },
      {
        ten: "Xanh lục",
        ma: "#8c9a87",
        anh: "ANH/MayTinhBang/google-tablet-mauxanhluc.png",
      },
      {
        ten: "Hồng",
        ma: "#d9b8b3",
        anh: "ANH/MayTinhBang/google-tablet-mauhong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '10.95" LCD 2560 x 1600'],
      ["Chip", "Tensor G2"],
      ["RAM / ROM", "8GB / 256GB"],
      ["Pin", "27Wh, khoảng 12 giờ"],
      ["Phụ kiện", "Đế sạc kiêm loa"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '10.95" LCD 2560 x 1600']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G2"],
          ["RAM / ROM", "8GB / 256GB"],
          ["Hệ điều hành", "Android"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "27Wh, khoảng 12 giờ"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "8MP + 8MP"],
          ["Loa", "Loa kép, đế Dock có loa lớn"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "493 g"],
          ["Phụ kiện", "Đế sạc kiêm loa"],
          ["Kết nối", "Wi-Fi 6, Bluetooth 5.1, USB-C"],
        ],
      },
    ],
    moTa: "Google Pixel Tablet 256GB là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-mtb-2",
    ten: "Google Pixel Tablet 128GB",
    hang: "Google Pixel",
    danhMuc: "mtb",
    gia: 14990000,
    anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
    mau: [
      {
        ten: "Bạc",
        ma: "#e8e3da",
        anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
      },
      {
        ten: "Xanh lục",
        ma: "#8c9a87",
        anh: "ANH/MayTinhBang/google-tablet-mauxanhluc.png",
      },
      {
        ten: "Hồng",
        ma: "#d9b8b3",
        anh: "ANH/MayTinhBang/google-tablet-mauhong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '10.95" LCD 2560 x 1600'],
      ["Chip", "Tensor G2"],
      ["RAM / ROM", "8GB / 128GB"],
      ["Pin", "27Wh, khoảng 12 giờ"],
      ["Phụ kiện", "Đế sạc kiêm loa"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '10.95" LCD 2560 x 1600']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G2"],
          ["RAM / ROM", "8GB / 128GB"],
          ["Hệ điều hành", "Android"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "27Wh, khoảng 12 giờ"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "8MP + 8MP"],
          ["Loa", "Loa kép, đế Dock có loa lớn"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "493 g"],
          ["Phụ kiện", "Đế sạc kiêm loa"],
          ["Kết nối", "Wi-Fi 6, Bluetooth 5.1, USB-C"],
        ],
      },
    ],
    moTa: "Google Pixel Tablet 128GB là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-mtb-3",
    ten: "Pixel Tablet 256GB kèm ốp lưng",
    hang: "Google Pixel",
    danhMuc: "mtb",
    gia: 18990000,
    anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
    mau: [
      {
        ten: "Bạc",
        ma: "#e8e3da",
        anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
      },
      {
        ten: "Xanh lục",
        ma: "#8c9a87",
        anh: "ANH/MayTinhBang/google-tablet-mauxanhluc.png",
      },
      {
        ten: "Hồng",
        ma: "#d9b8b3",
        anh: "ANH/MayTinhBang/google-tablet-mauhong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '10.95" LCD 2560 x 1600'],
      ["Chip", "Tensor G2"],
      ["RAM / ROM", "8GB / 256GB"],
      ["Pin", "27Wh, khoảng 12 giờ"],
      ["Phụ kiện", "Đế sạc + ốp lưng có chân đế"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '10.95" LCD 2560 x 1600']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G2"],
          ["RAM / ROM", "8GB / 256GB"],
          ["Hệ điều hành", "Android"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "27Wh, khoảng 12 giờ"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "8MP + 8MP"],
          ["Loa", "Loa kép, đế Dock có loa lớn"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "493 g"],
          ["Phụ kiện", "Đế sạc + ốp lưng có chân đế"],
          ["Kết nối", "Wi-Fi 6, Bluetooth 5.1, USB-C"],
        ],
      },
    ],
    moTa: "Pixel Tablet 256GB kèm ốp lưng là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-mtb-4",
    ten: "Pixel Tablet 128GB kèm ốp lưng",
    hang: "Google Pixel",
    danhMuc: "mtb",
    gia: 16490000,
    anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
    mau: [
      {
        ten: "Bạc",
        ma: "#e8e3da",
        anh: "ANH/MayTinhBang/google-pixel-tablet-maubac.png",
      },
      {
        ten: "Xanh lục",
        ma: "#8c9a87",
        anh: "ANH/MayTinhBang/google-tablet-mauxanhluc.png",
      },
      {
        ten: "Hồng",
        ma: "#d9b8b3",
        anh: "ANH/MayTinhBang/google-tablet-mauhong.png",
      },
    ],
    thongSo: [
      ["Màn hình", '10.95" LCD 2560 x 1600'],
      ["Chip", "Tensor G2"],
      ["RAM / ROM", "8GB / 128GB"],
      ["Pin", "27Wh, khoảng 12 giờ"],
      ["Phụ kiện", "Đế sạc + ốp lưng có chân đế"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '10.95" LCD 2560 x 1600']],
      },
      {
        nhom: "Hiệu năng",
        muc: [
          ["Chip", "Tensor G2"],
          ["RAM / ROM", "8GB / 128GB"],
          ["Hệ điều hành", "Android"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Pin", "27Wh, khoảng 12 giờ"]],
      },
      {
        nhom: "Camera và âm thanh",
        muc: [
          ["Camera", "8MP + 8MP"],
          ["Loa", "Loa kép, đế Dock có loa lớn"],
        ],
      },
      {
        nhom: "Thiết kế và kết nối",
        muc: [
          ["Trọng lượng", "493 g"],
          ["Phụ kiện", "Đế sạc + ốp lưng có chân đế"],
          ["Kết nối", "Wi-Fi 6, Bluetooth 5.1, USB-C"],
        ],
      },
    ],
    moTa: "Pixel Tablet 128GB kèm ốp lưng là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-tn-1",
    ten: "Xiaomi Buds 5 Pro Wi-Fi",
    hang: "Xiaomi",
    danhMuc: "tn",
    gia: 4990000,
    anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/TaiNghe/xiaomi-buds-mautrang.png",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/TaiNghe/xiaomi-buds-mauvangchampagne.png",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.4, Wi-Fi"],
      ["Chống ồn", "ANC 55dB"],
      ["Thời lượng pin", "10 giờ (40 giờ cùng hộp)"],
      ["Chống nước", "IP54"],
      ["Driver", "Driver kép"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.4, Wi-Fi"],
          ["Codec", "LHDC 5.0, AAC, SBC"],
          ["Ứng dụng", "Xiaomi Earbuds"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC 55dB"],
          ["Driver", "Driver kép"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "10 giờ (40 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP54"],
          ["Trọng lượng", "Khoảng 5,5 g mỗi tai"],
        ],
      },
    ],
    moTa: "Xiaomi Buds 5 Pro Wi-Fi là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-tn-2",
    ten: "Xiaomi Buds 5 Pro Bluetooth",
    hang: "Xiaomi",
    danhMuc: "tn",
    gia: 3990000,
    anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/TaiNghe/xiaomi-buds-mautrang.png",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/TaiNghe/xiaomi-buds-mauvangchampagne.png",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.4"],
      ["Chống ồn", "ANC 55dB"],
      ["Thời lượng pin", "10 giờ (40 giờ cùng hộp)"],
      ["Chống nước", "IP54"],
      ["Driver", "Driver kép"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.4"],
          ["Codec", "LHDC 5.0, AAC, SBC"],
          ["Ứng dụng", "Xiaomi Earbuds"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC 55dB"],
          ["Driver", "Driver kép"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "10 giờ (40 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP54"],
          ["Trọng lượng", "Khoảng 5,4 g mỗi tai"],
        ],
      },
    ],
    moTa: "Xiaomi Buds 5 Pro Bluetooth là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-tn-3",
    ten: "Xiaomi Buds 4 Pro",
    hang: "Xiaomi",
    danhMuc: "tn",
    gia: 3490000,
    anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/TaiNghe/xiaomi-buds-mautrang.png",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/TaiNghe/xiaomi-buds-mauvangchampagne.png",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.3"],
      ["Chống ồn", "ANC 48dB"],
      ["Thời lượng pin", "9 giờ (36 giờ cùng hộp)"],
      ["Chống nước", "IP54"],
      ["Driver", "Driver 11mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.3"],
          ["Codec", "LC3, AAC, SBC"],
          ["Ứng dụng", "Xiaomi Earbuds"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC 48dB"],
          ["Driver", "Driver 11mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "9 giờ (36 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP54"],
          ["Trọng lượng", "Khoảng 5,2 g mỗi tai"],
        ],
      },
    ],
    moTa: "Xiaomi Buds 4 Pro là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-tn-4",
    ten: "Xiaomi Buds 3T Pro",
    hang: "Xiaomi",
    danhMuc: "tn",
    gia: 2990000,
    anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
    mau: [
      {
        ten: "Đen",
        ma: "#16181c",
        anh: "ANH/TaiNghe/xiaomi-buds-mauden.png",
      },
      {
        ten: "Trắng",
        ma: "#f2f2f2",
        anh: "ANH/TaiNghe/xiaomi-buds-mautrang.png",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/TaiNghe/xiaomi-buds-mauvangchampagne.png",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.3"],
      ["Chống ồn", "ANC 40dB"],
      ["Thời lượng pin", "9 giờ (36 giờ cùng hộp)"],
      ["Chống nước", "IP55"],
      ["Driver", "Driver kép 11mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.3"],
          ["Codec", "LDAC, AAC, SBC"],
          ["Ứng dụng", "Xiaomi Earbuds"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC 40dB"],
          ["Driver", "Driver kép 11mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "9 giờ (36 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP55"],
          ["Trọng lượng", "Khoảng 5 g mỗi tai"],
        ],
      },
    ],
    moTa: "Xiaomi Buds 3T Pro là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-tn-1",
    ten: "Google Pixel Buds Pro 2",
    hang: "Google Pixel",
    danhMuc: "tn",
    gia: 5290000,
    anh: "ANH/TaiNghe/gp-tn-1-1.svg",
    mau: [
      {
        ten: "Porcelain",
        ma: "#e8e3da",
        anh: "ANH/TaiNghe/gp-tn-1-1.svg",
      },
      {
        ten: "Hazel",
        ma: "#8c9a87",
        anh: "ANH/TaiNghe/gp-tn-1-2.svg",
      },
      {
        ten: "Peony",
        ma: "#f0c4cf",
        anh: "ANH/TaiNghe/gp-tn-1-3.svg",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.4"],
      ["Chống ồn", "ANC Silent Seal"],
      ["Thời lượng pin", "8 giờ (30 giờ cùng hộp)"],
      ["Chống nước", "IP54"],
      ["Driver", "Driver 11mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.4"],
          ["Codec", "AAC, SBC"],
          ["Ứng dụng", "Pixel Buds, hỗ trợ Gemini"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC Silent Seal"],
          ["Driver", "Driver 11mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "8 giờ (30 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP54"],
          ["Trọng lượng", "Khoảng 5,1 g mỗi tai"],
        ],
      },
    ],
    moTa: "Google Pixel Buds Pro 2 là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-tn-2",
    ten: "Google Pixel Buds Pro",
    hang: "Google Pixel",
    danhMuc: "tn",
    gia: 4490000,
    anh: "ANH/TaiNghe/gp-tn-2-1.svg",
    mau: [
      {
        ten: "Porcelain",
        ma: "#e8e3da",
        anh: "ANH/TaiNghe/gp-tn-2-1.svg",
      },
      {
        ten: "Hazel",
        ma: "#8c9a87",
        anh: "ANH/TaiNghe/gp-tn-2-2.svg",
      },
      {
        ten: "Peony",
        ma: "#f0c4cf",
        anh: "ANH/TaiNghe/gp-tn-2-3.svg",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.0"],
      ["Chống ồn", "ANC chủ động"],
      ["Thời lượng pin", "11 giờ (31 giờ cùng hộp)"],
      ["Chống nước", "IPX4"],
      ["Driver", "Driver 11mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.0"],
          ["Codec", "AAC, SBC"],
          ["Ứng dụng", "Pixel Buds, hỗ trợ Gemini"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC chủ động"],
          ["Driver", "Driver 11mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "11 giờ (31 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IPX4"],
          ["Trọng lượng", "Khoảng 6,2 g mỗi tai"],
        ],
      },
    ],
    moTa: "Google Pixel Buds Pro là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-tn-3",
    ten: "Google Pixel Buds 2a",
    hang: "Google Pixel",
    danhMuc: "tn",
    gia: 3290000,
    anh: "ANH/TaiNghe/gp-tn-3-1.svg",
    mau: [
      {
        ten: "Porcelain",
        ma: "#e8e3da",
        anh: "ANH/TaiNghe/gp-tn-3-1.svg",
      },
      {
        ten: "Hazel",
        ma: "#8c9a87",
        anh: "ANH/TaiNghe/gp-tn-3-2.svg",
      },
      {
        ten: "Peony",
        ma: "#f0c4cf",
        anh: "ANH/TaiNghe/gp-tn-3-3.svg",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.4"],
      ["Chống ồn", "ANC chủ động"],
      ["Thời lượng pin", "7,5 giờ (20 giờ cùng hộp)"],
      ["Chống nước", "IP54"],
      ["Driver", "Driver 11mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.4"],
          ["Codec", "AAC, SBC"],
          ["Ứng dụng", "Pixel Buds, hỗ trợ Gemini"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "ANC chủ động"],
          ["Driver", "Driver 11mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "7,5 giờ (20 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IP54"],
          ["Trọng lượng", "Khoảng 4,7 g mỗi tai"],
        ],
      },
    ],
    moTa: "Google Pixel Buds 2a là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-tn-4",
    ten: "Google Pixel Buds A-Series",
    hang: "Google Pixel",
    danhMuc: "tn",
    gia: 2490000,
    anh: "ANH/TaiNghe/gp-tn-4-1.svg",
    mau: [
      {
        ten: "Porcelain",
        ma: "#e8e3da",
        anh: "ANH/TaiNghe/gp-tn-4-1.svg",
      },
      {
        ten: "Hazel",
        ma: "#8c9a87",
        anh: "ANH/TaiNghe/gp-tn-4-2.svg",
      },
      {
        ten: "Peony",
        ma: "#f0c4cf",
        anh: "ANH/TaiNghe/gp-tn-4-3.svg",
      },
    ],
    thongSo: [
      ["Kết nối", "Bluetooth 5.0"],
      ["Chống ồn", "Không"],
      ["Thời lượng pin", "5 giờ (24 giờ cùng hộp)"],
      ["Chống nước", "IPX4"],
      ["Driver", "Driver 12mm"],
    ],
    chiTiet: [
      {
        nhom: "Kết nối",
        muc: [
          ["Kết nối", "Bluetooth 5.0"],
          ["Codec", "AAC, SBC"],
          ["Ứng dụng", "Pixel Buds, hỗ trợ Gemini"],
        ],
      },
      {
        nhom: "Âm thanh",
        muc: [
          ["Chống ồn", "Không"],
          ["Driver", "Driver 12mm"],
        ],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "5 giờ (24 giờ cùng hộp)"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chống nước", "IPX4"],
          ["Trọng lượng", "Khoảng 5 g mỗi tai"],
        ],
      },
    ],
    moTa: "Google Pixel Buds A-Series là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dh-1",
    ten: "Xiaomi Watch S4",
    hang: "Xiaomi",
    danhMuc: "dh",
    gia: 4990000,
    anh: "ANH/DongHo/xm-dh-1-1.svg",
    mau: [
      {
        ten: "Đen",
        ma: "#23262b",
        anh: "ANH/DongHo/xm-dh-1-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/xm-dh-1-2.svg",
      },
      {
        ten: "Vàng",
        ma: "#d4b36a",
        anh: "ANH/DongHo/xm-dh-1-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.43" AMOLED 466 x 466'],
      ["Thời lượng pin", "Khoảng 15 ngày"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "Nhịp tim, SpO2, GPS"],
      ["Kết nối", "Bluetooth 5.2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.43" AMOLED 466 x 466']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 15 ngày"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, SpO2, GPS"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung thép không gỉ"],
          ["Kích thước", "46,5 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Bluetooth 5.2"],
          ["Hệ điều hành", "Xiaomi HyperOS (Watch)"],
        ],
      },
    ],
    moTa: "Xiaomi Watch S4 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dh-2",
    ten: "Xiaomi Watch S4 41mm",
    hang: "Xiaomi",
    danhMuc: "dh",
    gia: 4490000,
    anh: "ANH/DongHo/xm-dh-2-1.svg",
    mau: [
      {
        ten: "Đen",
        ma: "#23262b",
        anh: "ANH/DongHo/xm-dh-2-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/xm-dh-2-2.svg",
      },
      {
        ten: "Vàng",
        ma: "#d4b36a",
        anh: "ANH/DongHo/xm-dh-2-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.32" AMOLED'],
      ["Thời lượng pin", "Khoảng 7 ngày"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "Nhịp tim, SpO2, GPS"],
      ["Kết nối", "Bluetooth 5.2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.32" AMOLED']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 7 ngày"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, SpO2, GPS"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung thép không gỉ"],
          ["Kích thước", "41 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Bluetooth 5.2"],
          ["Hệ điều hành", "Xiaomi HyperOS (Watch)"],
        ],
      },
    ],
    moTa: "Xiaomi Watch S4 41mm là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dh-3",
    ten: "Xiaomi Watch 2 Pro",
    hang: "Xiaomi",
    danhMuc: "dh",
    gia: 6990000,
    anh: "ANH/DongHo/xm-dh-3-1.svg",
    mau: [
      {
        ten: "Đen",
        ma: "#23262b",
        anh: "ANH/DongHo/xm-dh-3-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/xm-dh-3-2.svg",
      },
      {
        ten: "Vàng",
        ma: "#d4b36a",
        anh: "ANH/DongHo/xm-dh-3-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.43" AMOLED'],
      ["Thời lượng pin", "Khoảng 65 giờ"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "GPS 5 hệ, nhịp tim, SpO2"],
      ["Kết nối", "Bluetooth, eSIM"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.43" AMOLED']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 65 giờ"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "GPS 5 hệ, nhịp tim, SpO2"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung thép không gỉ"],
          ["Kích thước", "46 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Bluetooth, eSIM"],
          ["Hệ điều hành", "Xiaomi HyperOS (Watch)"],
        ],
      },
    ],
    moTa: "Xiaomi Watch 2 Pro là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "xm-dh-4",
    ten: "Xiaomi Watch S3",
    hang: "Xiaomi",
    danhMuc: "dh",
    gia: 3990000,
    anh: "ANH/DongHo/xm-dh-4-1.svg",
    mau: [
      {
        ten: "Đen",
        ma: "#23262b",
        anh: "ANH/DongHo/xm-dh-4-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/xm-dh-4-2.svg",
      },
      {
        ten: "Vàng",
        ma: "#d4b36a",
        anh: "ANH/DongHo/xm-dh-4-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.43" AMOLED'],
      ["Thời lượng pin", "Khoảng 15 ngày"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "Nhịp tim, SpO2, GPS"],
      ["Kết nối", "Bluetooth 5.2"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.43" AMOLED']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 15 ngày"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, SpO2, GPS"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung thép không gỉ"],
          ["Kích thước", "47 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Bluetooth 5.2"],
          ["Hệ điều hành", "Xiaomi HyperOS (Watch)"],
        ],
      },
    ],
    moTa: "Xiaomi Watch S3 là dòng flagship cao cấp của Xiaomi, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dh-1",
    ten: "Google Pixel Watch 4 45mm",
    hang: "Google Pixel",
    danhMuc: "dh",
    gia: 12990000,
    anh: "ANH/DongHo/gp-dh-1-1.svg",
    mau: [
      {
        ten: "Đen nhám",
        ma: "#23262b",
        anh: "ANH/DongHo/gp-dh-1-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/gp-dh-1-2.svg",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/DongHo/gp-dh-1-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.4" LTPO OLED 3000 nits'],
      ["Thời lượng pin", "Khoảng 40 giờ"],
      ["Chống nước", "5ATM, IP68"],
      ["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"],
      ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE tùy chọn"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.4" LTPO OLED 3000 nits']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 40 giờ"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung nhôm"],
          ["Kích thước", "45 mm"],
          ["Chống nước", "5ATM, IP68"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE tùy chọn"],
          ["Hệ điều hành", "Wear OS by Google"],
        ],
      },
    ],
    moTa: "Google Pixel Watch 4 45mm là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dh-2",
    ten: "Google Pixel Watch 4 41mm",
    hang: "Google Pixel",
    danhMuc: "dh",
    gia: 11990000,
    anh: "ANH/DongHo/gp-dh-2-1.svg",
    mau: [
      {
        ten: "Đen nhám",
        ma: "#23262b",
        anh: "ANH/DongHo/gp-dh-2-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/gp-dh-2-2.svg",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/DongHo/gp-dh-2-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.2" LTPO OLED 3000 nits'],
      ["Thời lượng pin", "Khoảng 30 giờ"],
      ["Chống nước", "5ATM, IP68"],
      ["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"],
      ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE tùy chọn"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.2" LTPO OLED 3000 nits']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "Khoảng 30 giờ"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung nhôm"],
          ["Kích thước", "41 mm"],
          ["Chống nước", "5ATM, IP68"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE tùy chọn"],
          ["Hệ điều hành", "Wear OS by Google"],
        ],
      },
    ],
    moTa: "Google Pixel Watch 4 41mm là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dh-3",
    ten: "Google Pixel Watch 3 45mm LTE",
    hang: "Google Pixel",
    danhMuc: "dh",
    gia: 12490000,
    anh: "ANH/DongHo/gp-dh-3-1.svg",
    mau: [
      {
        ten: "Đen nhám",
        ma: "#23262b",
        anh: "ANH/DongHo/gp-dh-3-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/gp-dh-3-2.svg",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/DongHo/gp-dh-3-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.4" LTPO OLED'],
      ["Thời lượng pin", "24 giờ"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"],
      ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.4" LTPO OLED']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "24 giờ"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung nhôm"],
          ["Kích thước", "45 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Wi-Fi, Bluetooth, NFC, LTE"],
          ["Hệ điều hành", "Wear OS by Google"],
        ],
      },
    ],
    moTa: "Google Pixel Watch 3 45mm LTE là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
  {
    id: "gp-dh-4",
    ten: "Google Pixel Watch 3 45mm",
    hang: "Google Pixel",
    danhMuc: "dh",
    gia: 10990000,
    anh: "ANH/DongHo/gp-dh-4-1.svg",
    mau: [
      {
        ten: "Đen nhám",
        ma: "#23262b",
        anh: "ANH/DongHo/gp-dh-4-1.svg",
      },
      {
        ten: "Bạc",
        ma: "#cfd2d8",
        anh: "ANH/DongHo/gp-dh-4-2.svg",
      },
      {
        ten: "Vàng champagne",
        ma: "#d9c39a",
        anh: "ANH/DongHo/gp-dh-4-3.svg",
      },
    ],
    thongSo: [
      ["Màn hình", '1.4" LTPO OLED'],
      ["Thời lượng pin", "24 giờ"],
      ["Chống nước", "5ATM"],
      ["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"],
      ["Kết nối", "Wi-Fi, Bluetooth, NFC"],
    ],
    chiTiet: [
      {
        nhom: "Màn hình",
        muc: [["Màn hình", '1.4" LTPO OLED']],
      },
      {
        nhom: "Pin",
        muc: [["Thời lượng pin", "24 giờ"]],
      },
      {
        nhom: "Cảm biến",
        muc: [["Cảm biến", "Nhịp tim, ECG, Loss of Pulse"]],
      },
      {
        nhom: "Thiết kế",
        muc: [
          ["Chất liệu", "Khung nhôm"],
          ["Kích thước", "45 mm"],
          ["Chống nước", "5ATM"],
        ],
      },
      {
        nhom: "Kết nối và hệ điều hành",
        muc: [
          ["Kết nối", "Wi-Fi, Bluetooth, NFC"],
          ["Hệ điều hành", "Wear OS by Google"],
        ],
      },
    ],
    moTa: "Google Pixel Watch 3 45mm là dòng flagship cao cấp của Google Pixel, chính hãng nguyên seal, bảo hành 12 tháng tại VEX PIXEL. Giao nhanh toàn quốc, đổi trả trong 7 ngày nếu lỗi nhà sản xuất.",
  },
];
