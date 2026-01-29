function muonSach() {
let tenSach = prompt("Nhập tên sách:");
let tenNguoiMuon = prompt("Nhập tên người mượn:");
let tinhTrangSach = prompt("Nhập tình trạng sách (co san / da muon / khong co san):");
let soNgayMuon = Number(prompt("Nhập số ngày mượn:"));
let coTheThuVien = prompt("Bạn có thẻ thư viện không? (co / khong):");
tinhTrangSach = tinhTrangSach.toLowerCase();
coTheThuVien = coTheThuVien.toLowerCase();
if ((tinhTrangSach !== "co san" &&tinhTrangSach !== "da muon" &&tinhTrangSach !== "khong co san") ||(coTheThuVien !== "co" && coTheThuVien !== "khong") ||isNaN(soNgayMuon)) {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
        return;
      }

      // Xử lý điều kiện
      if (tinhTrangSach === "co san" && coTheThuVien === "co") {
        console.log("Chúc mừng, bạn có thể mượn sách này");
      } 
      else if (tinhTrangSach === "da muon" && soNgayMuon < 30) {
        if (coTheThuVien === "co") {
          console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        } else {
          console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
        }
      } 
      else if (tinhTrangSach === "khong co san") {
        console.log(
          "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau"
        );
      } 
      else {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
      }
    }
