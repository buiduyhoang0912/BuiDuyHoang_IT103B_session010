let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];
let choice;
do {
    choice = +prompt(`--- FOOTBALL MANAGER PRO ---
    1. Xem đội hình
    2. Thêm cầu thủ
    3. Tìm kiếm (theo ID)
    4. Cập nhật bàn thắng
    5. Xóa cầu thủ (Chuyển nhượng)
    0. Thoát`);
    switch (choice) {
        case 1: 
            let display = "--- DANH SÁCH ĐỘI HÌNH ---\n";
            squad.forEach(player => {
                display += `ID: ${player.id} - ${player.name} (${player.position}) - Bàn thắng: ${player.goals}\n`;
            });
            alert(display);
            break;

        case 2: 
            let newName = prompt("Nhập tên cầu thủ mới:");
            let newPos = prompt("Nhập vị trí (FW, MF, DF, GK):");
            let newGoals = +prompt("Số bàn thắng hiện tại:");
            let newId = squad.length > 0 ? squad[squad.length - 1].id + 1 : 1;
            squad.push({ id: newId, name: newName, goals: newGoals, position: newPos });
            alert("Đã thêm cầu thủ thành công!");
            break;

        case 3: 
            let searchId = +prompt("Nhập ID cầu thủ cần tìm:");
            let foundPlayer = squad.find(p => p.id === searchId);
            if (foundPlayer) {
                alert(`Tìm thấy: ${foundPlayer.name} - Vị trí: ${foundPlayer.position}`);
            } else {
                alert("Không tìm thấy cầu thủ này.");
            }
            break;

        case 4:
            let updateId = +prompt("Nhập ID cầu thủ muốn cập nhật bàn thắng:");
            let updatePlayer = squad.find(p => p.id === updateId);
            if (updatePlayer) {
                let extraGoals = +prompt(`Cầu thủ ${updatePlayer.name} hiện có ${updatePlayer.goals} bàn. Nhập số bàn thắng mới ghi được:`);
                updatePlayer.goals += extraGoals;
                alert("Cập nhật thành công!");
            } else {
                alert("Không tìm thấy cầu thủ.");
            }
            break;

        case 5: 
            let deleteId = +prompt("Nhập ID cầu thủ cần chuyển nhượng (xóa):");
            let index = squad.findIndex(p => p.id === deleteId);
            if (index !== -1) {
                let confirmDel = confirm(`Bạn có chắc muốn xóa cầu thủ ${squad[index].name}?`);
                if (confirmDel) {
                    squad.splice(index, 1);
                    alert("Đã xóa cầu thủ khỏi đội hình.");
                }
            } else {
                alert("ID không tồn tại.");
            }
            break;

        case 0:
            alert("Đã thoát chương trình !!!");
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại.");
            break;
    }
} while (choice !== 0);