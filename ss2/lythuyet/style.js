let isActive = "true";// string
let is_Active = true;// boolean

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == 5;// true
let check_v2 = 5 === 5;// fale
let check_v3 = 5 != 5;// khac

console.log(check);
console.log(check_v2);
console.log(check_v3);

// cau dieu kien if else

// tao bien tuoi, den tuoi thi du tuoi di lam. khong den tuoi thi khong du tuoi di lam

let name = 20;
if(name > 25) {
    console.log("du tuoi di lam");
}
else{
    console.log("toi khong du tuoi di lam");
}

let age = 20;
if(age<25) {
    console.log("du tuoi di lam");
} else if (age<45){
    console.log("du tuoi di choi");
} else {
    console.log("du tuoi");
}
// toan tu ba ngoi

let city = age > 25 ? "hanoi" : "hamna";

let day = 1;

switch (day) {
    case 1:
        console.log("hom nay la ngay 1");
        break;
    
    case 2:
        console.log("hom nay la ngay 2");
        break;
    
    default:
        break;
}
// falsy
// null, 0, "", fale, NaN
let checked = 0;
if (checked) {
    console.log("Tra ve hki gia tri la true");
} else {
    console.log("Tra ve hki gia tri la fale");
}