let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },

    { id: 3, name: "Le Van C", goals: 0, position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }

];

let choose;
do {
    choose = +prompt(`
        --- FOOTBALL MANAGER PRO ---

1. Xem đội hình

2. Thêm cầu thủ

3. Tìm kiếm (theo ID)

4. Cập nhật bàn thắng

5. Xóa cầu thủ (Chuyển nhượng)

0. Thoát`);

    switch (choose) {
        case 1:
            show();
            break;
        case 2:
            addPlayer();
            break;
        case 3:
            seachPlayer();
            break;
        case 4:
            updateGoals();
            break;
        case 5:
            deletePlayer();
            break;
        case 0:
            console.log("Thoát chương trình");

            break;
        default:
            console.log("Lựa chọn không hợp lệ.");
            break;
    }

} while (choose != 0);
// case 1: Hiển thị danh sách
function show() {
    console.log("\n DANH SÁCH:");
    squad.forEach(player => {
        console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
    });
}
// case 2: Thêm cầu thủ mới
function addPlayer() {
    let name = prompt("Nhập tên cầu thủ:");
    let goals = +prompt("Nhập số bàn thắng:");
    let position = prompt("Nhập vị trí (FW/MF/DF/GK):");

    let newId = squad.length > 0 ? squad[squad.length - 1].id + 1 : 1;

    let newPlayer = {
        id: newId,
        name: name,
        goals: goals,
        position: position,
    };

    squad.push(newPlayer);
    console.log(" Đã thêm cầu thủ thành công!");
};
// case 3: Tìm cầu thủ theo id
function seachPlayer() {
    let id = +prompt("Nhập ID cầu thủ cần tìm:");
    let player = squad.find(p => p.id === id);

    if (player) {
        console.log("THÔNG TIN CẦU THỦ:");
        console.log(player);
    } else {
        console.log("=> Không tìm thấy cầu thủ.");
    }
};
// case 4: Cập nhật thành tích
function updateGoals() {
    let id = +prompt("Nhập ID cầu thủ vừa ghi bàn:");
    let player = squad.find(p => p.id === id);

    if (player) {
        player.goals += 1;
        console.log(` Đã cập nhật: ${player.name} hiện có ${player.goals} bàn thắng.`);
    } else {
        console.log(" Không tìm thấy cầu thủ.");
    }
};
// case 5: Chuyển nhượng cầu thủ
function deletePlayer() {
    let id = +prompt("Nhập ID cầu thủ cần chuyển nhượng:");
    let index = squad.findIndex(p => p.id === id);

    if (index !== -1) {
        let removed = squad.splice(index, 1);
        console.log(` Đã xóa cầu thủ ${removed[0].name} khỏi đội.`);
    } else {
        console.log("Không tìm thấy cầu thủ.");
    }
}



