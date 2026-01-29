// Khai báo biến lưu số lượng sách
let soLuongSach;

// Lấy dữ liệu từ người dùng
soLuongSach = prompt("Nhập số lượng sách trong thư viện:");

// Chuyển dữ liệu sang kiểu số
soLuongSach = Number(soLuongSach);

// Kiểm tra số lượng sách và in thông báo
if (soLuongSach < 10) {
    console.log("Thư viện có ít sách");
} else if (soLuongSach >= 10 && soLuongSach <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else if (soLuongSach > 20) {
    console.log("Thư viện có nhiều sách");
} else {
    console.log("Vui lòng nhập số hợp lệ");
}
