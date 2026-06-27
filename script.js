// ==========================================
// Rocket Cargo Calculator V2
// ==========================================

window.onload = function () {

    loadLocalStorage();
    calculate();

};

// ==========================================

function getValue(id) {

    const value = parseFloat(document.getElementById(id).value);

    return isNaN(value) ? 0 : value;

}

// ==========================================

function money(number) {

    return number.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

// ==========================================

function saveLocalStorage() {

    const ids = [

        "shoppingPrice",
        "cargoPrice",
        "shoppingKgPrice",
        "cargoKgPrice"

    ];

    ids.forEach(id => {

        localStorage.setItem(id, document.getElementById(id).value);

    });

}

// ==========================================

function loadLocalStorage() {

    const ids = [

        "shoppingPrice",
        "cargoPrice",
        "shoppingKgPrice",
        "cargoKgPrice"

    ];

    ids.forEach(id => {

        const value = localStorage.getItem(id);

        if (value !== null) {

            document.getElementById(id).value = value;

        }

    });

}

// ==========================================

function calculate() {

    saveLocalStorage();

    const width = getValue("width");
    const length = getValue("length");
    const height = getValue("height");
    const weight = getValue("weight");
    const qty = getValue("qty");

    const shoppingPrice = getValue("shoppingPrice");
    const cargoPrice = getValue("cargoPrice");

    const shoppingKgPrice = getValue("shoppingKgPrice");
    const cargoKgPrice = getValue("cargoKgPrice");

    // --------------------------
    // คำนวณ CBM
    // --------------------------

    const cbm = (width * length * height / 1000000) * qty;

    // --------------------------
    // คิดตาม CBM
    // --------------------------

    const shoppingCBM = cbm * shoppingPrice;
    const cargoCBM = cbm * cargoPrice;

    // --------------------------
    // คิดตามน้ำหนัก
    // --------------------------

    const shoppingKG = weight * shoppingKgPrice;
    const cargoKG = weight * cargoKgPrice;

    // --------------------------
    // แสดงผล
    // --------------------------

    document.getElementById("cbm").textContent =
        cbm.toFixed(4);

    document.getElementById("weightTotal").textContent =
        weight.toFixed(2) + " KG";

    document.getElementById("shoppingTotal").textContent =
        money(shoppingCBM) + " บาท";

    document.getElementById("cargoTotal").textContent =
        money(cargoCBM) + " บาท";

    document.getElementById("shoppingKgTotal").textContent =
        money(shoppingKG) + " บาท";

    document.getElementById("cargoKgTotal").textContent =
        money(cargoKG) + " บาท";

    // --------------------------
    // ราคาที่ควรเก็บ
    // --------------------------

    const finalShopping = Math.max(shoppingCBM, shoppingKG);
    const finalCargo = Math.max(cargoCBM, cargoKG);
    const shoppingMethod =
    shoppingCBM >= shoppingKG
    ? "🟠 คิดตามขนาด (CBM)"
    : "🟢 คิดตามน้ำหนัก";

    const cargoMethod =
    cargoCBM >= cargoKG
    ? "🟠 คิดตามขนาด (CBM)"
    : "🟢 คิดตามน้ำหนัก";

    document.getElementById("finalShopping").textContent =
        money(finalShopping) + " บาท";

    document.getElementById("finalCargo").textContent =
        money(finalCargo) + " บาท";

    const shoppingMethodElement =
    document.getElementById("shoppingMethod");

shoppingMethodElement.textContent = shoppingMethod;

shoppingMethodElement.className =
    shoppingCBM >= shoppingKG
    ? "method method-cbm"
    : "method method-weight";

// ----------------------------

    const cargoMethodElement =
    document.getElementById("cargoMethod");

cargoMethodElement.textContent = cargoMethod;

cargoMethodElement.className =
    cargoCBM >= cargoKG
    ? "method method-cbm"
    : "method method-weight";

}

// ==========================================
// ล้างข้อมูล
// ==========================================

function resetForm() {

    document.getElementById("width").value = "";
    document.getElementById("length").value = "";
    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("qty").value = 1;

    calculate();

}

// ==========================================
// คำนวณใหม่เมื่อกด Enter
// ==========================================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("keyup", function(e){

        if(e.key === "Enter"){

            calculate();

        }

    });

});

// ==========================================
// คำนวณอัตโนมัติเมื่อเปลี่ยนข้อมูล
// ==========================================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("input", calculate);

});