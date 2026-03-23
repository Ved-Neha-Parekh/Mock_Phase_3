let subtotal = 0;

const printBtn = document.getElementById("printBtn");

printBtn.addEventListener("click", () => {
    window.print();
})

// Add Item Function
function addItem() {
    const name = document.getElementById("name").value.trim();
    const qty = Number(document.getElementById("qty").value);
    const price = Number(document.getElementById("price").value);

    // Empty fields (VALIDATION)
    if (!name || !qty || !price) {
        alert("Please fill out all fields correctly.");
        return;
    }

    // Check Price Format (VALIDATION)
    if (qty < 0 || price < 0) {
        alert("Invalid Price...");
    }

    // Net Total 
    const total = qty * price;
    subtotal += total;

    // Dynamic Row creation
    const row = document.createElement("tr");
    row.innerHTML = `<td class="text-start">${name}</td><td class="fw-semibold">${total.toFixed(2)}</td>`;
    document.getElementById("items").appendChild(row);

    name.value = "";
    qty.value = "";
    price.value = "";

    updateTotals();
}

// Update Totals for calculation
function updateTotals() {
    const gst = subtotal * 0.18;
    const grand = subtotal + gst;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("grand").innerText = grand.toFixed(2);
}

// Event Listener for Print Button



