const availabletables = [
    { number: 1, reserved: false },
    { number: 2, reserved: false },
    { number: 3, reserved: false },
    { number: 4, reserved: false },
    { number: 5, reserved: false },
    { number: 6, reserved: false },
    { number: 7, reserved: false },
    { number: 8, reserved: false },
    { number: 9, reserved: false },
    { number: 10, reserved: false },
    { number: 11, reserved: false },
    { number: 12, reserved: false },
];

const ocupiedtables = [];

document.addEventListener("DOMContentLoaded", () => {
    rendertables();
    document.getElementById("reservebutton").addEventListener("click", reservedtable);
    document.getElementById("reportbutton").addEventListener("click", generatereport);
});

function rendertables() {
    const availabletablesDiv = document.getElementById("availabletables");
    const ocupiedtablesDiv = document.getElementById("ocupiedtables");

    availabletablesDiv.innerHTML = "";
    ocupiedtablesDiv.innerHTML = "";

    availabletables.forEach(table => {
        const tableDiv = document.createElement("div");
        tableDiv.className = "table";
        tableDiv.innerHTML = `
            <img src="img/msa.jpg" alt="Table ${table.number}">
            <div class="table-name">Mesa ${table.number}${table.customer ? " - " + table.customer : ""}</div>
        `;

        if (!table.reserved) {
            const reserveButton = document.createElement("button");
            reserveButton.className = "button";
            reserveButton.textContent = "Reservar";
            reserveButton.onclick = () => reservedtableByNumber(table.number);
            tableDiv.appendChild(reserveButton);
            availabletablesDiv.appendChild(tableDiv);
        } else {
            const ocupiedDiv = document.createElement("div");
            ocupiedDiv.className = "table";
            ocupiedDiv.innerHTML = `
                <img src="img/msa.jpg" alt="Table ${table.number}">
                <div class="table-name">Mesa ${table.number} - ${table.customer}</div>
            `;
            const releaseButton = document.createElement("button");
            releaseButton.className = "button";
            releaseButton.textContent = "Liberar";
            releaseButton.onclick = () => releaseTable(table.number);
            ocupiedDiv.appendChild(releaseButton);
            ocupiedtablesDiv.appendChild(ocupiedDiv);
        }
    });
}


function reservedtableByNumber(tableNumber) {
    const table = availabletables.find(t => t.number === tableNumber);
    if (table && !table.reserved) {
        table.reserved = true;
        table.customer = "Cliente Anónimo"; 
        ocupiedtables.push(table);
        rendertables();
        alert(`Mesa ${tableNumber} reservada exitosamente para Cliente Anónimo.`);
    }
}


function reservedtable() {
    const customerName = document.getElementById('customerName').value.trim();
    const tableNumber = parseInt(document.getElementById('tableNumber').value);

    if (!customerName || isNaN(tableNumber) || tableNumber < 1 || tableNumber > availabletables.length) {
        alert('Por favor, ingrese un nombre y número de mesa válido.');
        return;
    }

    const table = availabletables.find(t => t.number === tableNumber);
    if (table && !table.reserved) {
        table.reserved = true;
        table.customer = customerName;
        ocupiedtables.push(table);
        rendertables();
        document.getElementById('customerName').value = '';
        document.getElementById('tableNumber').value = '';
        alert(`Mesa ${tableNumber} reservada exitosamente para ${customerName}.`);
    } else {
        alert('La mesa ya se reservó o no existe.');
    }
}

function releaseTable(tableNumber) {
    const table = availabletables.find(t => t.number === tableNumber);
    if (table && table.reserved) {
        table.reserved = false;
        delete table.customer;
        const index = ocupiedtables.findIndex(t => t.number === tableNumber);
        if (index !== -1) {
            ocupiedtables.splice(index, 1);
        }
        rendertables();
    }
}

function generatereport() {
    let report = "Mesas Ocupadas:\n";
    if (ocupiedtables.length === 0) {
        report += "Ninguna mesa está ocupada actualmente.";
    } else {
        ocupiedtables.forEach(table => {
            report += `Mesa ${table.number} - ${table.customer}\n`;
        });
    }
    alert(report);
}


               