let nameUser = prompt("Nhập tên người dùng");
let role = prompt ("Nhập vai trò (admin/student/guest)").toLowerCase();
let accountBalance = prompt("Nhập số dư tài khoản");
let status = prompt ("Nhập trạng thái thẻ thư viện");
let day = prompt ("Nhập số ngày quá hạn");

let flag = false;
switch (role){
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        flag = true;
        break;
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        flag = true;
        break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        break;
}

if (flag == true && Boolean(nameUser) == true) {
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
}else {
    console.log("YÊU CẦU BỊ TỪ CHỐI");
}

let price;
if(day<=0) {
    console.log("Cảm ơn bạn đã trả đúng hạn");
}else if (1 < day && day < 5) {
    price = day * 5000;
    console.log(`Bạn phải nộp ${price}`);
}else if (6 < day && day < 10) {
    price = day * 10000;
    console.log(`Bạn phải nộp ${price}`);
}else if (day > 10) {
    price = day * 200000;
    console.log(`Bạn phải nộp ${price}`);
}

console.log(`--- Hệ thống mượn trả ---`);
console.log(`Người dùng:: ${nameUser}`);
console.log(`Quyền hạn: ${role}`);
console.log("Kết quả mượn:" , flag ? "ĐƯỢC PHÉP MƯỢN SÁCH" : "YÊU CẦU BỊ TỪ CHỐI");
console.log(`Tình trạng trả sách: quá hạn ${day}`);
console.log(`Tiền phạt: ${price}`);




