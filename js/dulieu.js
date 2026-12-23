/* ===== DỮ LIỆU MẪU CỦA WEBSITE =====
   Muốn thêm/sửa món ăn, khuyến mãi thì sửa ngay trong file này.
   (Tin tức, cửa hàng, banner, đầu trang, chân trang được viết thẳng trong các file html.) */
var DU_LIEU = {
 danhMuc: [
  {"ma":"combo","ten":"Combo Bán Chạy","anh":"https://jollibee.com.vn//media/catalog/category/web-12_1_1.png"},
  {"ma":"ga-gion","ten":"Gà Giòn Vui Vẻ","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-15.2_1.png"},
  {"ma":"mi-y","ten":"Mì Ý Jolly","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-13.2.png"},
  {"ma":"ga-sot-cay","ten":"Gà Sốt Cay","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-14.2.png"},
  {"ma":"burger-com","ten":"Burger/Cơm","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-16.2.png"},
  {"ma":"phan-an-phu","ten":"Phần Ăn Phụ","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-17.png"},
  {"ma":"trang-mieng","ten":"Món Tráng Miệng","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-19.png"},
  {"ma":"thuc-uong","ten":"Thức Uống","anh":"https://jollibee.com.vn//media/catalog/category/web_2026-18.png"}
 ],

 monAn: [
  {"id":1,"danhMuc":"combo","ten":"Một Mình Hít Hà","moTa":"1 Mì ý sốt cay vừa + 1 Gà Sốt cay + 1 Nước ngọt","gia":80000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/587a88463e7f7db34b08e43646e795a0/c/o/combo_1_pax.jpg","banChay":true,"dangBan":true},
  {"id":2,"danhMuc":"combo","ten":"Càng Cay Càng Mê","moTa":"2 Mì ý sốt cay vừa + 1 Gà Sốt cay + 1 Gà Giòn Vui Vẻ + 2 Nước ngọt + 1 Khoai tây chiên vừa","gia":157000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/587a88463e7f7db34b08e43646e795a0/c/o/combo_2_pax.jpg","banChay":true,"dangBan":true},
  {"id":3,"danhMuc":"combo","ten":"Một Mình Ăn Ngon","moTa":"1 Gà Giòn Vui Vẻ + 1 Mì Ý Jolly + 1 Nước ngọt + 1 Tương Chua Ngọt","gia":73000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/587a88463e7f7db34b08e43646e795a0/7/3/73k_1_m_jolly_v_a_1_mi_ng_g_gi_n_vui_v_1_n_c_ng_t_v_a.jpg","banChay":true,"dangBan":true},
  {"id":4,"danhMuc":"combo","ten":"Cặp Đôi Ăn Ý","moTa":"2 Gà Giòn Vui Vẻ + 2 Mì Ý Jolly vừa + 1 Khoai tây chiên vừa + 2 Nước ngọt vừa + 2 Tương Chua Ngọt + 1 Tương Cà","gia":145000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/1/4/145k_c_p_i_n__1.jpg","banChay":false,"dangBan":true},
  {"id":5,"danhMuc":"combo","ten":"Cả Nhà No Nê","moTa":"3 Gà giòn vui vẻ + 2 Mì Ý Jolly vừa + 1 Khoai tây chiên vừa + 3 Nước ngọt vừa + 3 Tương Chua Ngọt + 1 Tương Cà","gia":185000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/1/8/185k_3_mi_ng_g_gi_n_vui_v_2_m_jolly_1_khoai_t_y_chi_n_v_a_3_n_c_ng_t_v_a.jpg","banChay":false,"dangBan":true},
  {"id":6,"danhMuc":"ga-gion","ten":"2 Gà Giòn Vui Vẻ + 1 Khoai tây chiên vừa + 1 Nước ngọt","moTa":"2 Gà Giòn Vui Vẻ + 1 Khoai tây chiên vừa + 1 Nước ngọt + 2 Tương Chua Ngọt + 1 Tương Cà","gia":91000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/g/_/g_gi_n_vui_v_-_1_1.png","banChay":true,"dangBan":true},
  {"id":7,"danhMuc":"ga-gion","ten":"2 Miếng Gà Giòn Vui Vẻ","moTa":"2 miếng gà giòn tan, thấm vị","gia":70000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/6/6/66k_-_2_cjoy.png","banChay":false,"dangBan":true},
  {"id":8,"danhMuc":"ga-gion","ten":"1 Cơm Gà Giòn Vui Vẻ + 1 Nước Ngọt + 1 Tương Chua Ngọt","moTa":"1 Cơm Gà Giòn Vui Vẻ + 1 Nước ngọt + 1 Tương Chua Ngọt","gia":58000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/g/_/g_gi_n_vui_v_-_4.png","banChay":false,"dangBan":true},
  {"id":9,"danhMuc":"ga-gion","ten":"1 Cơm Gà Giòn Vui Vẻ + 1 Súp bí đỏ + 1 Nước ngọt","moTa":"1 Cơm Gà Giòn Vui Vẻ + 1 Súp bí đỏ + 1 Nước ngọt + 1 Tương Chua Ngọt","gia":65000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/g/_/g_gi_n_vui_v_-_3.png","banChay":false,"dangBan":true},
  {"id":10,"danhMuc":"mi-y","ten":"Mì Ý Sốt Cay vừa","moTa":"Mì Ý sốt cay vừa, nhiều thịt, đậm phô mai","gia":40000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/z/6/z6987926919654_09dca7023e41b96bb4c8b88279395eca_1.jpg","banChay":true,"dangBan":true},
  {"id":11,"danhMuc":"mi-y","ten":"1 Mì Ý Jolly vừa + 1 Gà Giòn Vui Vẻ + 1 Khoai tây chiên vừa + 1 Nước ngọt","moTa":"1 Mì Ý Jolly vừa + 1 Gà Giòn Vui Vẻ + 1 Khoai tây chiên vừa + 1 Nước ngọt + 1 Tương Chua Ngọt + 1 Tương Cà","gia":93000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/m/_/m_jolly_-_1-compressed.jpg","banChay":false,"dangBan":true},
  {"id":12,"danhMuc":"mi-y","ten":"1 Mì Ý Sốt Cay Vừa + 1 Nước ngọt","moTa":"Mì Ý Sốt Cay vừa + 1 Nước ngọt","gia":50000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/j/o/jollibee_m_s_t_cay_pepsi.png","banChay":false,"dangBan":true},
  {"id":13,"danhMuc":"ga-sot-cay","ten":"1 Miếng Gà Sốt Cay","moTa":"Gà phủ sốt cay đậm vị","gia":39000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/3/5/35k_-_1_pc_chilli_chicken.png","banChay":true,"dangBan":true},
  {"id":14,"danhMuc":"ga-sot-cay","ten":"1 Cơm Gà Sốt Cay + 1 Súp bí đỏ + 1 Nước ngọt","moTa":"1 Cơm Gà Sốt Cay + 1 Súp bí đỏ + 1 Nước ngọt","gia":65000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/587a88463e7f7db34b08e43646e795a0/6/_/6.jpg","banChay":false,"dangBan":true},
  {"id":15,"danhMuc":"ga-sot-cay","ten":"2 Gà Sốt Cay + 1 Khoai tây chiên vừa + 1 Nước ngọt","moTa":"2 Gà Sốt Cay + 1 Khoai tây chiên vừa + 1 Nước ngọt + 1 Tương Cà","gia":95000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/4/_/4.jpg","banChay":false,"dangBan":true},
  {"id":16,"danhMuc":"burger-com","ten":"Burger Gà Giòn","moTa":"Burger gà giòn, rau tươi, sốt mayo","gia":35000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/3/5/35k_-_1_chicken_burger.jpg","banChay":false,"dangBan":true},
  {"id":17,"danhMuc":"burger-com","ten":"1 Burger Tôm + 1 Khoai tây chiên vừa + 1 Nước ngọt","moTa":"1 Burger Tôm + 1 Khoai tây chiên vừa + 1 Nước ngọt + 1 Tương Cà","gia":65000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/6/5/65k_-_1_shrimp_burger_1_reg_ff_1_large_pepsi.jpg","banChay":false,"dangBan":true},
  {"id":18,"danhMuc":"burger-com","ten":"Cơm Gà Mắm Tỏi","moTa":"Cơm trắng, gà giòn, nước sốt đặc biệt","gia":35000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/c/_/c_m_g_m_m_t_i.png","banChay":false,"dangBan":true},
  {"id":19,"danhMuc":"burger-com","ten":"1 Cơm gà mắm tỏi + 1 Nước ngọt","moTa":"1 Cơm gà mắm tỏi + 1 Nước ngọt","gia":55000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/11f3e6435b23ab624dc55c2d3fe9479d/4/5/45k_-_1_chicken_rice_bowl_1_reg_pepsi.jpg","banChay":false,"dangBan":true},
  {"id":20,"danhMuc":"phan-an-phu","ten":"Khoai Tây Chiên (Vừa)","moTa":"Khoai tây chiên + 1 tương cà","gia":20000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/2/0/20k_-_reg_french_fries.jpg","banChay":false,"dangBan":true},
  {"id":21,"danhMuc":"phan-an-phu","ten":"Khoai Tây Lắc Vị BBQ (Vừa)","moTa":"Phần khoai lắc vị BBQ vừa","gia":25000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/2/5/25k_-_reg_bbq_french_fries_1.jpg","banChay":false,"dangBan":true},
  {"id":22,"danhMuc":"phan-an-phu","ten":"Súp Bí Đỏ","moTa":"Súp Bí Đỏ nóng hổi, thơm ngon","gia":15000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/1/5/15k_-_soup.jpg","banChay":false,"dangBan":true},
  {"id":23,"danhMuc":"trang-mieng","ten":"Kem Sôcôla (Cúp)","moTa":"Kem Sôcôla (Cúp)","gia":7000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_tr_ng_mi_ng_-_5.png","banChay":false,"dangBan":true},
  {"id":24,"danhMuc":"trang-mieng","ten":"Tropical Sundae","moTa":"Tropical Sundae","gia":20000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_tr_ng_mi_ng_-_2.png","banChay":false,"dangBan":true},
  {"id":25,"danhMuc":"trang-mieng","ten":"Bánh Xoài Đào","moTa":"Bánh vỏ giòn nhân xoài","gia":15000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_tr_ng_mi_ng_-_1.png","banChay":false,"dangBan":true},
  {"id":26,"danhMuc":"thuc-uong","ten":"Trà Chanh Hạt Chia","moTa":"Trà Chanh Hạt Chia","gia":20000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/l/i/lime_tea_with_chia.jpg","banChay":false,"dangBan":true},
  {"id":27,"danhMuc":"thuc-uong","ten":"Pepsi vừa","moTa":"Pepsi vừa","gia":12000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/t/h/th_c_u_ng_-_5_6.png","banChay":false,"dangBan":true},
  {"id":28,"danhMuc":"thuc-uong","ten":"Nước ép xoài đào","moTa":"Nước ép xoài đào","gia":20000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/p/e/peach_mango_juice.jpg","banChay":false,"dangBan":true},
  {"id":29,"danhMuc":"thuc-uong","ten":"Cacao sữa đá vừa","moTa":"Cacao sữa đá vừa","gia":20000,"anh":"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/t/h/th_c_u_ng_-_11_12.png","banChay":false,"dangBan":true}
 ],

 khuyenMai: [
  {"id":1,"tieuDe":"Giảm 10% đơn từ 100.000đ","ma":"JOLLY10","loai":"phan_tram","giaTri":10,"toiThieu":100000,"moTa":"Áp dụng cho mọi đơn hàng đặt online từ 100.000đ.","dangBan":true},
  {"id":2,"tieuDe":"Miễn phí giao hàng","ma":"FREESHIP","loai":"mien_phi_ship","giaTri":0,"toiThieu":150000,"moTa":"Miễn phí giao hàng cho đơn từ 150.000đ.","dangBan":true},
  {"id":3,"tieuDe":"Giảm 20.000đ cho khách mới","ma":"WELCOME20","loai":"so_tien","giaTri":20000,"toiThieu":80000,"moTa":"Dành cho đơn đầu tiên từ 80.000đ.","donDau":true,"dangBan":true}
 ]
};

/* ===== THÔNG TIN CỬA HÀNG VÀ TÀI KHOẢN NHẬN TIỀN (sửa các giá trị mẫu ở đây) =====
   - Mã QR Zalo được tạo tự động từ số Zalo bên dưới.
   - Mã QR chuyển khoản theo chuẩn VietQR, số tiền mỗi đơn tự điền; bin là mã ngân hàng (MB: 970422,
     Vietcombank: 970436, Techcombank: 970407, BIDV: 970418, VietinBank: 970415, Agribank: 970405). */
var CUA_HANG = {
    ten: "Jollibee – Thông tin chủ cửa hàng",
    chu: "Vũ Tiến Phước",
    chucVu: "Chủ cửa hàng",
    sdt: "0983184190",
    zalo: "0983184190",
    email: "tienphuoc0712@gmail.com",
    diaChi: "Đại học Công nghệ Kỹ thuật Hưng Yên.",
    gioMoCua: "8:00 – 22:00 (hằng ngày)",
    nganHang: { bin: "970422", ten: "MB Bank", soTK: "0983184190", chuTK: "VU TIEN PHUOC" }
};
