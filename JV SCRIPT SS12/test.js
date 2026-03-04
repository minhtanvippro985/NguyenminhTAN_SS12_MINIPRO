let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-100XM5", price: 350, category: "Phụ kiện", inStock: true },
];



products.sort((a, b) => b.inStock - a.inStock); // để sort 

products.sort((a, b) => b.price - a.price); // giá giảm

products.sort((a, b) => A.price - B.price); // giá tăng


let totalAll = products.reduce((sum, item) => sum + item.price, 0); // tổng giá trị

let item = products.find(p => p.id === "P99"); // tìm kiếm , hoặc để xóa

if (item) {
    console.log("Tìm thấy:", item.name); 
    item.inStock = false
} else {
    console.log("Không tìm thấy sản phẩm này!");
} 


if (products.length === 0) { // đọc object
        alert("Danh sách trống.");
      } else {
        let output = "ID | Họ Tên | Tuổi | GPA | Trạng thái\n";
        output += "------------------------------------------\n";
        students.forEach(s => {
          output += `${s.id} | ${s.name} | ${s.age} | ${s.gpa} | ${s.status}\n`;
        });
        console.log(output);
        alert("Danh sách đã được in ra Console (F12).");
      }
     