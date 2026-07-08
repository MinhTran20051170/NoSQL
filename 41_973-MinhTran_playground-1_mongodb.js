// Chọn cơ sở dữ liệu làm bài
use('QuanLySinhVien');

// Xóa dữ liệu cũ để reset lại từ đầu mỗi lần bấm chạy
db.sinhvien.drop();

// ==========================================
// CÂU A: THÊM DOCUMENT
// ==========================================
// 1. Trường hợp thêm 1 document
db.sinhvien.insertOne({
  Masv: "sv003",
  Hoten: "Nguyễn Văn Cường",
  Tuoi: 21,
  Ngaynhaphoc: new Date("2020-09-05"),
  Phai: "Nam",
  Quoctich: "Việt Nam",
  Ngoaingu: ["Tiếng Anh", "Tiếng Đức"],
  Lop: { Malop: "103", Tenlop: "08DHTH3" },
  Monhoc: [{ Mamh: "m001", Tenmh: "Cơ sở dữ liệu", Sotc: 3, Diem: 5.5 }]
});

// 2. Trường hợp thêm nhiều document
db.sinhvien.insertMany([
  {
    Masv: "sv001",
    Hoten: "Trần Minh Nghĩa",
    Tuoi: 22,
    Ngaynhaphoc: new Date("2018-04-14"),
    Phai: "Nam",
    Quoctich: "Việt Nam",
    Ngoaingu: ["Tiếng Anh", "Tiếng Pháp"],
    Lop: { Malop: "101", Tenlop: "08DHTH" },
    Monhoc: [
      { Mamh: "m001", Tenmh: "Cơ sở dữ liệu", Sotc: 3, Diem: 7.5 },
      { Mamh: "m002", Tenmh: "Toán cao cấp", Sotc: 2, Diem: 9 },
      { Mamh: "m003", Tenmh: "Lập trình C", Sotc: 3, Diem: 8.5 }
    ]
  },
  {
    Masv: "sv002",
    Hoten: "Đỗ Thị Bình",
    Tuoi: 22,
    Ngaynhaphoc: new Date("2019-07-20"),
    Phai: "Nữ",
    Quoctich: "Việt Nam",
    Ngoaingu: ["Tiếng Anh", "Tiếng Nga"],
    Lop: { Malop: "101", Tenlop: "08DHTH" },
    Monhoc: [
      { Mamh: "m001", Tenmh: "Cơ sở dữ liệu", Sotc: 3, Diem: 7.8 },
      { Mamh: "m002", Tenmh: "Toán cao cấp", Sotc: 2, Diem: 8 },
      { Mamh: "m004", Tenmh: "Mạng máy tính", Sotc: 2, Diem: 6.5 }
    ]
  }
]);
print("--- KẾT QUẢ CÂU A (Có 3 SV vừa thêm) ---");
db.sinhvien.find(); 

// ==========================================
// CÂU B: XÓA DOCUMENT SV005
// ==========================================
db.sinhvien.deleteOne({ Masv: "sv005" });
print("--- KẾT QUẢ CÂU B (Không ai bị xóa vì ko có sv005) ---");
db.sinhvien.find();

// ==========================================
// CÂU D: SỬA HỌ TÊN SV001 THÀNH ĐỖ NHẬT LÂM
// ==========================================
db.sinhvien.updateOne({ Masv: "sv001" }, { $set: { Hoten: "Đỗ Nhật Lâm" } });
print("--- KẾT QUẢ CÂU D (sv001 đổi tên thành Đỗ Nhật Lâm) ---");
db.sinhvien.find({ Masv: "sv001" }); // Chỉ tìm sv001 để bạn nhìn đáp án cho rõ

// ==========================================
// CÂU E: SỬA TUỔI, PHÁI, HỌ TÊN CHO SV003
// ==========================================
db.sinhvien.updateOne({ Masv: "sv003" }, { $set: { Tuoi: 25, Phai: "Nữ", Hoten: "Trần Thị Lan" } });
print("--- KẾT QUẢ CÂU E (sv003 đổi thành Trần Thị Lan, 25 tuổi, Nữ) ---");
db.sinhvien.find({ Masv: "sv003" });

// ==========================================
// CÂU F: SỬA NGOẠI NGỮ THỨ 2 CỦA SV003 THÀNH TIẾNG HÀN
// ==========================================
db.sinhvien.updateOne({ Masv: "sv003" }, { $set: { "Ngoaingu.1": "Tiếng Hàn" } });
print("--- KẾT QUẢ CÂU F (Ngoại ngữ thứ 2 của sv003 biến thành Tiếng Hàn) ---");
db.sinhvien.find({ Masv: "sv003" });

// ==========================================
// CÂU G: SỬA ĐIỂM MÔN THỨ 1 CỦA SV003 THÀNH 9
// ==========================================
db.sinhvien.updateOne({ Masv: "sv003" }, { $set: { "Monhoc.0.Diem": 9 } });
print("--- KẾT QUẢ CÂU G (Điểm môn thứ 1 của sv003 biến thành 9) ---");
db.sinhvien.find({ Masv: "sv003" });

// câu h
db.sinhvien.deleteMany({ "Lop.Malop": "103" });
print("--- KẾT QUẢ CÂU C (sv003 thuộc lớp 103 đã bị xóa khỏi danh sách) ---");
db.sinhvien.find();


db.sinhvien.replaceOne(
  { Masv: "sv001" },
  {
    Masv: "sv006",
    Hoten: "Lê Hoàng Nam",
    Tuoi: 20,
    Ngaynhaphoc: new Date("2021-09-01"),
    Phai: "Nam",
    Quoctich: "Việt Nam",
    Ngoaingu: ["Tiếng Anh"],
    Lop: { Malop: "102", Tenlop: "08DHTH2" },
    Monhoc: []
  }
);
print("--- KẾT QUẢ CÂU H (sv001 biến mất hoàn toàn, thay thế bằng sv006) ---");
db.sinhvien.find();