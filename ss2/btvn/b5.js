// Khai báo biến
    let tenSach = prompt("Nhập tên sách:");
    let trangThai = prompt("Nhập trạng thái sách (có sẵn / đã mượn):");
    let namXuatBan = Number(prompt("Nhập năm xuất bản:"));

    // Lấy năm hiện tại
    let namHienTai = new Date().getFullYear();
    let soNam = namHienTai - namXuatBan;

    // Chuẩn hóa trạng thái
    trangThai = trangThai.toLowerCase();

    // Kiểm tra điều kiện
    if (trangThai === "có sẵn" && soNam <= 5) {
      console.log("Sách này mới và có sẵn để mượn");
    } 
    else if (trangThai === "đã mượn" && soNam <= 10) {
      console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    } 
    else if (trangThai === "đã mượn" && soNam > 10) {
      console.log("Sách này đã mượn và khá cũ");
    } 
    else if (trangThai === "có sẵn" && soNam > 5) {
      console.log("Sách này có sẵn nhưng đã lâu năm");
    } 
    else {
      console.log("Thông tin trạng thái sách không hợp lệ");
    }
