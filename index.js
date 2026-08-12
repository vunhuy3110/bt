// mảng là ngoặc vuông, object là ngoặc nhọn
// kiểu boolean là kiểu true false
// Hàm để code sạch tái sd code
//dom dùng js để thao tác trực tiếp với website

// cách xây dựng hàm 

  // Cách 1 dùng từ khoá function function declaration
function name(){
    console.log("Xin chào tôi là function");    
}// Định nghĩa bộ quy trình
name();//gọi hàm

   // cach 2 biểu thức hàm Function expression
const name2 = function(){
    console.log("Xin chao");   
};
name2();

   // cach 3 Arow function Hàm mũi tên
const name3 = () => {
    console.log(" Xin chào tôi là arrow function");
};
name3();

// tham số và đối số
// tham số là các biến được khai báo trong ngoặc tròn khi định nghĩa hàm

// tạo 1 hàm để tính tổng 2 số bất kỳ
//input 2 số, output giá trị tổng
const total = (so_1, so_2) => {
    sum = so_1 + so_2;
    console.log(sum);
};
total(10, 20)
total(40, 60)
// Đối số là các giá trị cụ thể mà mình truyền vào hàm, khi mình gọi hàm thì phải truyề vào

const total2 = (so_1, so_2) => {
    return so_1/so_2;
};
const result = total2(10, 2)
console.log(result);
// hàm trả về kq có return

//B1: Viết 1 hàm tính s hình chữ nhật in ra mà hình
const hcn = (chieudai, chieurong) => {
    
      return chieudai*chieurong;
};
console.log(hcn(30, 5));

//B2: Tạo 1 hàm in ra học lực của sv dựa vào điểm tb
// diem 8-10 gioi, hoc luc gioi
// 5-7 : hoc luc kha
// con lai: hoc luc yeu

const hocluc = (i) =>{
    if (i >= 8 && i<= 10){
        console.log("Học lực Giỏi");
    } else if (i >= 5 && i<= 7){
        console.log("Học lực Khá");
    } else {
        console.log("Học lực Yếu");
    }

};
console.log(hocluc(7));
console.log(hocluc(8));
console.log(hocluc(2));

//HOF hight order function
// những hàm có tham số truyền vào là 1 hàm khác hoặc giá trị trả về là 1 hàm thì được gọi chung là HOF
const handle_demo = ( functTotal, so_1, so_2) => {
consle.log(functTotal(so_1, so_2));
};
handle_demo(total, 10, 2);

//hof: foreach();
// tạo 1 hàm để in ra các điểm như sau
// điểm 1 : 10 ....
let arr_score = [10, 9.8, 8, 7, 1, 0];
const display_arr = (arr) => {
    for (let i=0; i < arr.length; i++){
        console.log(`Điểm ${i + 1} : ${arr[i]}`);
        
    }
};
display_arr(arr_score);
// forEach ko làm biến đổi mảng
const display_arr2 = (arr) => {
    arr_score.forEach((elemet, index) => {
        console.log(`Điểm ${i + 1} : ${value}`);
        
    });
};
display_arr2(arr_score);

// map cũng là 1 HOF để biến đổi và tạo ra mảng mới

let arr_score2 = [10, 9.8, 8, 7, 1, 0];
// tạo ra 1 mảng mới mà các phần tử trong mảng sẽ gấp đôi giá trị hiện tại
 
const ha_new_arr = (arr) => {
    let new_arr = [];
     for (let i=0; i < arr.length; i++){
        new_arr.push(arr[i]*2);
     }
     return new_arr

};

// cách 2 dùng map
const ha_new_arr2 = (arr) => {
    let new_arr =  arr.map((element, index) => {
       return element * 2;
    });
    return new_arr;
};
console.log(ha_new_arr(arr_score2));
     // reduce, filter
// DOM : JS nó có thể đọc và thay đổi cây DOM



let titleElement = document.getElementById("title");
console.log(titleElement);
// Cách 2
let titleElementByClass

titleElement.innerText = "Xin";


titleElement.style.color = "red";


//tạo phần tử mới trong jss
//b1: tạo thẻ




