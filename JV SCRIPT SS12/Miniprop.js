
let students = [
    { id: "S001", name: "Nguyen Van A", age: 20, gpa: 8.5, status: "active", createdAt: Date.now(), updatedAt: Date.now(), deletedAt: null },
    { id: "S002", name: "Tran Thi B", age: 22, gpa: 3.5, status: "active", createdAt: Date.now(), updatedAt: Date.now(), deletedAt: null },
    { id: "S003", name: "Le Van C", age: 19, gpa: 9.2, status: "inactive", createdAt: Date.now(), updatedAt: Date.now(), deletedAt: null }
];


const CONFIG = { PAGE_SIZE: 5 };


const validateStudent = (name, age, gpa) => {
    if (!name || name.trim().length < 2) return "Tên không hợp lệ.";
    if (isNaN(age) || age < 16 || age > 60) return "Tuổi phải từ 16 - 60.";
    if (isNaN(gpa) || gpa < 0 || gpa > 10) return "GPA phải từ 0.0 - 10.0.";
    return null;
};

const createStudent = () => {
    const id = "S" + Date.now();
    const name = prompt("Nhập tên sinh viên:");
    const age = parseInt(prompt("Nhập tuổi:"));
    const gpa = parseFloat(prompt("Nhập GPA:"));
    const status = confirm("Trạng thái Active? (OK: Active / Cancel: Inactive)") ? "active" : "inactive";

    const error = validateStudent(name, age, gpa);
    if (error) return alert(error);

    const newStudent = {
        id, name, age, gpa, status,
        createdAt: Date.now(), updatedAt: Date.now(), deletedAt: null
    };
    students.push(newStudent);
    alert("Thêm sinh viên thành công!");
};

const updateStudent = () => {
    const id = prompt("Nhập ID sinh viên cần sửa:");
    const index = students.findIndex(s => s.id === id && !s.deletedAt);
    if (index === -1) return alert("Không tìm thấy sinh viên!");

    const name = prompt(`Tên mới (Hiện tại: ${students[index].name}) - Để trống nếu không sửa:`);
    const ageStr = prompt(`Tuổi mới (Hiện tại: ${students[index].age}):`);
    const gpaStr = prompt(`GPA mới (Hiện tại: ${students[index].gpa}):`);

   
    if (name) students[index].name = name;
    if (ageStr) students[index].age = parseInt(ageStr);
    if (gpaStr) students[index].gpa = parseFloat(gpaStr);
    
    students[index].updatedAt = Date.now();
    alert("Cập nhật thành công!");
};

const softDeleteStudent = () => {
    const id = prompt("Nhập ID cần xóa tạm thời:");
    const student = students.find(s => s.id === id && !s.deletedAt);
    if (!student) return alert("Không tìm thấy!");

    if (confirm(`Bạn có chắc muốn xóa sinh viên ${student.name}?`)) {
        student.status = "inactive";
        student.deletedAt = Date.now();
        alert("Đã xóa tạm thời!");
    }
};

const restoreStudent = () => {
    const deletedOnes = students.filter(s => s.deletedAt !== null);
    if (deletedOnes.length === 0) return alert("Không có sinh viên nào cần khôi phục.");

    console.table(deletedOnes.map(s => ({ id: s.id, name: s.name })));
    const id = prompt("Nhập ID sinh viên muốn khôi phục:");
    const student = students.find(s => s.id === id && s.deletedAt);

    if (student) {
        student.status = "active";
        student.deletedAt = null;
        student.updatedAt = Date.now();
        alert("Khôi phục thành công!");
    } else {
        alert("ID không hợp lệ!");
    }
};

const viewStudentsPipeline = () => {
    let currentPage = 1;
    let keyword = prompt("Nhập tên tìm kiếm (Để trống để bỏ qua):") || "";
    let filterStatus = prompt("Lọc theo trạng thái (active/inactive/all):") || "all";
    let sortDir = prompt("Sắp xếp GPA (asc/desc):") || "desc";

    while (true) {
       
        let result = students.filter(s => !s.deletedAt && s.name.toLowerCase().includes(keyword.toLowerCase()));

        // 2. Filter
        if (filterStatus !== "all") {
            result = result.filter(s => s.status === filterStatus);
        }

        // 3. Sort
        result.sort((a, b) => sortDir === "asc" ? a.gpa - b.gpa : b.gpa - a.gpa);

        // 4. Pagination logic
        const totalItems = result.length;
        const totalPages = Math.ceil(totalItems / CONFIG.PAGE_SIZE) || 1;
        const startIndex = (currentPage - 1) * CONFIG.PAGE_SIZE;
        const pagedData = result.slice(startIndex, startIndex + CONFIG.PAGE_SIZE);

        // View
        console.clear();
        console.log(`--- DANH SÁCH SINH VIÊN (Trang ${currentPage}/${totalPages}) ---`);
        console.table(pagedData.map(s => ({
            ID: s.id, Name: s.name, GPA: s.gpa, Status: s.status
        })));
        console.log(`Tổng số bản ghi: ${totalItems}`);

        const action = prompt("Điều hướng: (N)ext, (P)rev, (F)irst, (L)ast, (Q)uit").toUpperCase();
        if (action === "N" && currentPage < totalPages) currentPage++;
        else if (action === "P" && currentPage > 1) currentPage--;
        else if (action === "F") currentPage = 1;
        else if (action === "L") currentPage = totalPages;
        else if (action === "Q") break;
    }
};


const showAnalytics = () => {
    const activeOnes = students.filter(s => !s.deletedAt);
    if (activeOnes.length === 0) return alert("Không có dữ liệu!");

    const stats = activeOnes.reduce((acc, s) => {
        acc[s.status]++;
        acc.totalGPA += s.gpa;
        return acc;
    }, { active: 0, inactive: 0, totalGPA: 0 });


    const topGPA = [...activeOnes].sort((a, b) => b.gpa - a.gpa).slice(0, 5);
    const youngest = [...activeOnes].sort((a, b) => a.age - b.age).slice(0, 5);


    const distribution = activeOnes.reduce((acc, s) => {
        if (s.gpa >= 8.0) acc.Gioi++;
        else if (s.gpa >= 6.5) acc.Kha++;
        else if (s.gpa >= 5.0) acc.TrungBinh++;
        else acc.Yeu++;
        return acc;
    }, { Gioi: 0, Kha: 0, TrungBinh: 0, Yeu: 0 });

    console.log("==== ANALYTICS DASHBOARD ====");
    console.log(`- Tổng sinh viên: ${activeOnes.length}`);
    console.log(`- Active: ${stats.active} (${((stats.active/activeOnes.length)*100).toFixed(1)}%)`);
    console.log(`- GPA Trung bình: ${(stats.totalGPA / activeOnes.length).toFixed(2)}`);
    console.log("- Phân loại học lực:", distribution);
    console.log("- Top 5 GPA:");
    console.table(topGPA.map(s => ({ Name: s.name, GPA: s.gpa })));
    console.log("- Nguy cơ (GPA < 3.0):", activeOnes.filter(s => s.gpa < 3.0).length);
    
    prompt("Nhấn Enter để quay lại menu...");
};


const mainApp = () => {
    let choice;
    do {
        choice = prompt(`
==== STUDENT MANAGER ADVANCED ====
1. Create Student
2. Update Student
3. Soft Delete Student
4. Restore Student
5. View Students (Pipeline)
6. Analytics Dashboard
0. Exit
Lựa chọn của bạn:`);

        switch (choice) {
            case "1": createStudent(); break;
            case "2": updateStudent(); break;
            case "3": softDeleteStudent(); break;
            case "4": restoreStudent(); break;
            case "5": viewStudentsPipeline(); break;
            case "6": showAnalytics(); break;
            case "0": alert("Goodbye!"); break;
            default: alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "0");
};

// Khởi chạy ứng dụng
mainApp();