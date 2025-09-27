let sales = JSON.parse(localStorage.getItem("sales")) || [];
let tbody = document.getElementById("sales-body");




function renderSales() {
    tbody.innerHTML = ""; // ລ້າງ table ກ່ອນທຳຄໍາສະແດງໃໝ່
    let total = 0;
    sales.forEach((s, index) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${s.date}</td>
        <td>${s.item}</td>
        <td>${s.qty}</td>
        <td>${s.price}</td>
        <td>${s.total}</td>
        <td>
            <button class="edit" onclick="editSale(${index})">ແກ້ໄຂ</button>
            <button class="delete" onclick="deleteSale(${index})">ລົບ</button>
        </td>
    `;
        tbody.appendChild(tr);
        total += s.total;
    });

    document.getElementById("total-sales").innerText = "ຍອດຂາຍລວມ: " + total + " kip";
}





function editSale(index) {
    let s = sales[index];
    let newItem = prompt("ແກ້ໄຂລາຍການ:", s.item);
    let newQty = parseInt(prompt("ແກ້ໄຂຈໍານວນ:", s.qty));
    let newPrice = parseFloat(prompt("ແກ້ໄຂລາຄາ:", s.price));

    if (newItem && !isNaN(newQty) && !isNaN(newPrice)) {
        s.item = newItem;
        s.qty = newQty;
        s.price = newPrice;
        s.total = newQty * newPrice;
        localStorage.setItem("sales", JSON.stringify(sales));
        renderSales();
    }
}

function deleteSale(index) {
    if (confirm("ທ່ານຕ້ອງການລົບລາຍການນີ້ບໍ?")) {
        sales.splice(index, 1);
        localStorage.setItem("sales", JSON.stringify(sales));
        renderSales();
    }
}





function filterSalesByDate() {
    let date = document.getElementById("filter-date").value;
    if (!date) return alert("ເລືອກວັນທີກ່ອນ");
    let filtered = sales.filter(s => s.date === date);
    renderFilteredSales(filtered);
}


function filterSalesByMonth() {
    let month = parseInt(document.getElementById("filter-month").value);
    if (!month) return alert("ເລືອກເດືອນກ່ອນ");

    // ກວດເດືອນເລີຍ
    let filtered = sales.filter(s => {
        let date = new Date(s.date);
        return (date.getMonth() + 1) === month; // ກວດເດືອນ
    });

    renderFilteredSales(filtered);
}





function renderFilteredSales(list) {
    tbody.innerHTML = "";
    let totalQty = 0;
    let totalAmount = 0;

    list.forEach((s, index) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.date}</td>
            <td>${s.item}</td>
            <td>${s.qty}</td>
            <td>${s.price}</td>
            <td>${s.total}</td>
            <td>
                <button class="edit" onclick="editSale(${index})">ແກ້ໄຂ</button>
                <button class="delete" onclick="deleteSale(${index})">ລົບ</button>
            </td>
        `;

        // เลือก row
        tr.onclick = () => selectRow(tr, s);

        tbody.appendChild(tr);

        totalQty += s.qty;
        totalAmount += s.total;
    });

    // row สรุปด้านท้าย
    let trTotal = document.createElement("tr");
    trTotal.className = "summary-row";
    trTotal.innerHTML = `
        <td colspan="2">ຈໍານວນລວມ</td>
        <td>${totalQty}</td>
        <td>-</td>
        <td>${totalAmount}</td>
        <td>-</td>
    `;
    tbody.appendChild(trTotal);

    // อัปเดต h3 ด้านบน
    document.getElementById("total-sales").innerText =
        `ຍອດຂາຍລວມ: ${totalAmount} kip | ຈໍານວນລວມ: ${totalQty}`;
}












// ເພີ່ມ dropdown ວັນທີຈາກ data
const dateSelect = document.getElementById("filter-date");
const uniqueDates = [...new Set(sales.map(s => s.date))];
uniqueDates.forEach(d => {
    let option = document.createElement("option");
    option.value = d;
    option.text = d;
    dateSelect.appendChild(option);
});

// ສ້າງ dropdown ເດືອນ 1-12 ຈາກ data sales
const monthSelect = document.getElementById("filter-month");
const monthsSet = new Set();

// ດຶງເດືອນຈາກ sales
sales.forEach(s => {
    let date = new Date(s.date); // ເປັນ Date object
    let month = date.getMonth() + 1; // getMonth() ເນື່ອງຈາກ 0-11
    monthsSet.add(month);
});

// ສະແດງເດືອນຕາມລຳດັບ 1-12
Array.from(monthsSet).sort((a, b) => a - b).forEach(m => {
    let option = document.createElement("option");
    option.value = m; // ບັນທຶກເປັນ 1-12
    option.text = "ເດືອນ " + m;
    monthSelect.appendChild(option);
});












// ສະແດງລາຍການທັນທີ
function searchByDateMonth() {
    const selectedDate = dateSelect.value;
    const selectedMonth = monthSelect.value;

    if (!selectedDate && !selectedMonth) {
        alert("ເລືອກວັນທີ ຫຼື ເດືອນກ່ອນ");
        return;
    }

    let filtered = sales;

    // filter ตามวัน
    if (selectedDate) {
        filtered = filtered.filter(s => s.date === selectedDate);
    }

    // filter ตามเดือน
    if (selectedMonth) {
        filtered = filtered.filter(s => {
            let dateObj = new Date(s.date);
            return (dateObj.getMonth() + 1) == selectedMonth;
        });
    }

    if (filtered.length === 0) {
        alert("ບໍ່ພົບລາຍການຕາມວັນທີ/ເດືອນນີ້");
        return;
    }

    renderFilteredSales(filtered);
}

function renderFilteredSales(list) {
    tbody.innerHTML = "";
    let totalQty = 0;
    let totalAmount = 0;

    list.forEach((s, index) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.date}</td>
            <td>${s.item}</td>
            <td>${s.qty}</td>
            <td>${s.price}</td>
            <td>${s.total}</td>
            <td>
                <button class="edit" onclick="editSale(${index})">ແກ້ໄຂ</button>
                <button class="delete" onclick="deleteSale(${index})">ລົບ</button>
            </td>
        `;

        // คลิก row เพื่อเลือก
        tr.onclick = () => selectRow(tr, s);

        tbody.appendChild(tr);

        totalQty += s.qty;
        totalAmount += s.total;
    });

    document.getElementById("total-sales").innerText =
        `ຍອດຂາຍລວມ: ${totalAmount} kip | ຈໍານວນລວມ: ${totalQty}`;
}
let selectedRowData = null;

function selectRow(row, sale) {
    // ล้าง highlight ของ row อื่น
    Array.from(tbody.getElementsByTagName("tr")).forEach(tr => tr.style.backgroundColor = "");

    // ไฮไลท์ row ที่เลือก
    row.style.backgroundColor = "#d3f4ff";

    // เก็บข้อมูล row ที่เลือก
    selectedRowData = sale;
}









renderSales();