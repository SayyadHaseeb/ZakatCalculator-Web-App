let calculationList = document.getElementById("calculation-list");
let totalZakatDisplay = document.getElementById("total-zakat");
// ASSET ELEMENTS
let assetType = document.getElementById("asset-type");
let assetInputs = document.getElementById("asset-inputs");

// ADD ASSET ELEMENTS
let assetName = document.getElementById("asset-name");
let addAsset = document.getElementById("add-asset");
let assetList = document.getElementById("asset-list");
let assets = [];

function displayZakatCalculation() {
    calculationList.innerHTML = "";
    let totalZakat = 0;
    assets.forEach((item, index) => {
        totalZakat += item.zakat;
        let div = document.createElement("div");

        div.classList.add("calculation-card");
        div.innerHTML = `
            <h3>${item.name}</h3>
            
            <p>Asset Type: ${item.type}</p>
            <p>Asset Value: ₹${(item.propertyValue ?? item.total).toFixed(2)}</p>
            <h4>Zakat (2.5%): ₹${item.zakat.toFixed(2)}</h4>
            <button class="delete-btn" data-index="${index}">
                Delete Asset
            </button>
        `;
        calculationList.appendChild(div);
    });
    totalZakatDisplay.innerText = "₹" + totalZakat.toFixed(2);
    displayZakatSummary();
}
// ZAKAT SUMMARY FUNCTION
function displayZakatSummary() {
    let summaryContent = document.getElementById("zakat-summary-content");
    let totalAssets = assets.length;
    let totalAssetValue = 0;
    let totalZakat = 0;
    let goldCount = 0;
    let silverCount = 0;
    let cashCount = 0;
    let propertyCount = 0;
    assets.forEach((item) => {

        totalAssetValue += item.total;
        totalZakat += item.zakat;

        if (item.type === "gold") {
            goldCount++;
        }

        else if (item.type === "silver") {
            silverCount++;
        }

        else if (item.type === "cash") {
            cashCount++;
        }

        else if (item.type === "property") {
            propertyCount++;
        }

    });

    summaryContent.innerHTML = `

        <div class="summary-grid">

            <div class="summary-card">
                <h3>Total Assets</h3>
                <p>${totalAssets}</p>
            </div>

            <div class="summary-card">
                <h3>Eligible Asset Value</h3>
                <p>₹${totalAssetValue.toFixed(2)}</p>
            </div>

            <div class="summary-card">
                <h3>Total Zakat</h3>
                <p>₹${totalZakat.toFixed(2)}</p>
            </div>

        </div>

        <div class="summary-breakdown">

            <h3>Asset Breakdown</h3>

            <p>Gold Assets: ${goldCount}</p>

            <p>Silver Assets: ${silverCount}</p>

            <p>Cash Assets: ${cashCount}</p>

            <p>Property Assets: ${propertyCount}</p>

        </div>

    `;
}

// DELETE ASSET EVENT
calculationList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        let index = Number(event.target.dataset.index);
        let confirmDelete = confirm("Are you sure you want to delete this asset?");
        if (confirmDelete) {
            assets.splice(index, 1);
            displayZakatCalculation();
            console.log(assets);
        }

    }

});

// COMMON INPUT VALIDATION FUNCTION
function getPositiveNumber(inputId, fieldName) {
    let input = document.getElementById(inputId);

    if (input.value.trim() === "") {
        alert(`Please enter ${fieldName}!`);
        return null;
    }

    let value = Number(input.value);

    if (!Number.isFinite(value) || value <= 0) {
        alert(`${fieldName} must be greater than zero!`);
        return null;
    }

    return value;
}
// ADD ASSET BUTTON EVENT

addAsset.addEventListener("click", () => {

    let selectedAsset = assetType.value;
    let name = assetName.value.trim();

    // ASSET NAME VALIDATION

    if (!name) {
        alert("Please enter asset name!");
        return;
    }
    let asset;

    // GOLD CALCULATION

    if (selectedAsset === "gold") {

        let weight = getPositiveNumber("gold-weight", "Gold weight");

        if (weight === null) return;

        let price = getPositiveNumber("gold-price", "Gold price");

        if (price === null) return;

        let total = weight * price;

        let zakat = total * 0.025;

        asset = {
            name: name,
            type: selectedAsset,
            weight: weight,
            price: price,
            total: total,
            zakat: zakat
        };

    }

    // SILVER CALCULATION

    else if (selectedAsset === "silver") {

        let weight = getPositiveNumber("silver-weight", "Silver weight");

        if (weight === null) return;

        let price = getPositiveNumber("silver-price", "Silver price");

        if (price === null) return;
        let total = weight * price;
        let zakat = total * 0.025;
        asset = {
            name: name,
            type: selectedAsset,
            weight: weight,
            price: price,
            total: total,
            zakat: zakat
        };

    }
    // CASH CALCULATION

    else if (selectedAsset === "cash") {

        let amount = getPositiveNumber("cash-amount", "Cash amount");

        if (amount === null) return;

        let total = amount;

        let zakat = total * 0.025;
        asset = {
            name: name,
            type: selectedAsset,
            amount: amount,
            total: total,
            zakat: zakat
        };

    }

    // PROPERTY CALCULATION

    else if (selectedAsset === "property") {
        let purpose = document.getElementById("property-purpose").value;

        let propertyValue = getPositiveNumber(
            "property-value",
            "Property value"
        );

        if (propertyValue === null) return;
        let total = 0;
        let zakat = 0;
        // PROPERTY BOUGHT FOR RESALE

        if (purpose === "resale") {

            total = propertyValue;

            zakat = total * 0.025;

        }

        // PROPERTY FOR PERSONAL USE

        else {

            total = 0;

            zakat = 0;

        }
        asset = {
            name: name,
            type: selectedAsset,
            purpose: purpose,
            propertyValue: propertyValue,
            total: total,
            zakat: zakat
        };

    }
    // ADD OBJECT TO ARRAY

   if (asset) {

    assets.push(asset);

    displayZakatCalculation();

    console.log(assets);

    alert("Asset added successfully!");

    assetName.value = "";
}

});

// DROPDOWN EVENT

assetType.addEventListener("change", () => {

    let selectedAsset = assetType.value;

    assetInputs.innerHTML = "";


    // GOLD INPUTS

    if (selectedAsset === "gold") {

        assetInputs.innerHTML = `
            <div class="field">
                <label>Gold Weight (grams)</label>
                <input
                    type="number"
                    id="gold-weight"
                    placeholder="Enter weight"
                    min="0"
                >
            </div>

            <div class="field">
                <label>Gold Price (₹ per gram)</label>
                <input
                    type="number"
                    id="gold-price"
                    placeholder="Enter price"
                    min="0"
                >
            </div>
        `;

    }
    // SILVER INPUTS
    else if (selectedAsset === "silver") {

        assetInputs.innerHTML = `
            <div class="field">
                <label>Silver Weight (grams)</label>
                <input
                    type="number"
                    id="silver-weight"
                    placeholder="Enter weight"
                    min="0"
                >
            </div>

            <div class="field">
                <label>Silver Price (₹ per gram)</label>
                <input
                    type="number"
                    id="silver-price"
                    placeholder="Enter price"
                    min="0"
                >
            </div>
        `;
    }
    // CASH INPUTS

    else if (selectedAsset === "cash") {
        assetInputs.innerHTML = `
            <div class="field">
                <label>Cash Amount (₹)</label>
                <input
                    type="number"
                    id="cash-amount"
                    placeholder="Enter cash amount"
                    min="0"
                >
            </div>
        `;
    }
    // PROPERTY INPUTS

    else if (selectedAsset === "property") {
        assetInputs.innerHTML = `
            <div class="field">
                <label>Property Purpose</label>
                <select id="property-purpose">
                    <option value="personal">
                        Personal Use
                    </option>
                    <option value="resale">
                        Bought for Resale
                    </option>
                </select>
            </div>
            <div class="field">
                <label>Property Value (₹)</label>
                <input
                    type="number"
                    id="property-value"
                    placeholder="Enter property value"
                    min="0"
                >

            </div>
        `;

    }

});
// AUTOMATICALLY SHOW DEFAULT ASSET INPUTS
assetType.dispatchEvent(new Event("change"));