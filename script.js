
// 1. Get HTML elements

const amount = document.getElementById("amount");
const rate = document.getElementById("rate");
const tenure = document.getElementById("tenure");

const amountRange = document.getElementById("amountRange");
const rateRange = document.getElementById("rateRange");
const tenureRange = document.getElementById("tenureRange");

const amountValue = document.getElementById("amountValue");
const rateValue = document.getElementById("rateValue");
const tenureValue = document.getElementById("tenureValue");

const emiResult = document.getElementById("emi");
const principalResult = document.getElementById("principal");
const interestResult = document.getElementById("interest");
const totalResult = document.getElementById("total");

const clearBtn = document.getElementById("clearBtn");


// 2. Indian currency formatter

const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
});


// 3. Calculate EMI function

function calculateEMI() {

    const principal = Number(amount.value);
    const annualRate = Number(rate.value);
    const years = Number(tenure.value);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    let emi;

    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);

        emi = principal * monthlyRate * factor / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Display results

    emiResult.innerText = formatter.format(emi);
    principalResult.innerText = formatter.format(principal);
    interestResult.innerText = formatter.format(totalInterest);
    totalResult.innerText = formatter.format(totalPayment);
}


// 4. Update calculator

function updateCalculator() {

    const principal = Number(amount.value);
    const annualRate = Number(rate.value);
    const years = Number(tenure.value);

    // Update displayed values

    amountValue.innerText = amount.value
        ? formatter.format(principal)
        : "₹0";

    rateValue.innerText = rate.value
        ? annualRate + "%"
        : "0%";

    tenureValue.innerText = tenure.value
        ? years + (years === 1 ? " year" : " years")
        : "0 years";

    // Validate all inputs

    const validAmount = amount.value !== "" &&
        principal >= 1000 && principal <= 100000000;

    const validRate = rate.value !== "" &&
        annualRate >= 0 && annualRate <= 40;

    const validTenure = tenure.value !== "" &&
        years >= 1 && years <= 30;

    if (validAmount && validRate && validTenure) {
        calculateEMI();
    } else {
        emiResult.innerText = "₹0";
        principalResult.innerText = "₹0";
        interestResult.innerText = "₹0";
        totalResult.innerText = "₹0";
    }
}


// 5. Manual input changes

amount.addEventListener("input", function() {

    if (amount.value !== "" && Number(amount.value) >= 1000 &&
        Number(amount.value) <= 100000000) {

        amountRange.value = amount.value;
    }

    updateCalculator();
});


rate.addEventListener("input", function() {

    if (rate.value !== "" && Number(rate.value) >= 0 &&
        Number(rate.value) <= 40) {

        rateRange.value = rate.value;
    }

    updateCalculator();
});


tenure.addEventListener("input", function() {

    if (tenure.value !== "" && Number(tenure.value) >= 1 &&
        Number(tenure.value) <= 30) {

        tenureRange.value = tenure.value;
    }

    updateCalculator();
});


// 6. Slider changes

amountRange.addEventListener("input", function() {

    amount.value = amountRange.value;

    updateCalculator();
});


rateRange.addEventListener("input", function() {

    rate.value = rateRange.value;

    updateCalculator();
});


tenureRange.addEventListener("input", function() {

    tenure.value = tenureRange.value;

    updateCalculator();
});


// 7. Clear calculator button

clearBtn.addEventListener("click", function() {

    // Clear all number inputs

    amount.value = "";
    rate.value = "";
    tenure.value = "";

    // Reset sliders to minimum values

    amountRange.value = 1000;
    rateRange.value = 0;
    tenureRange.value = 1;

    // Reset displayed values

    amountValue.innerText = "₹0";
    rateValue.innerText = "0%";
    tenureValue.innerText = "0 years";

    emiResult.innerText = "₹0";
    principalResult.innerText = "₹0";
    interestResult.innerText = "₹0";
    totalResult.innerText = "₹0";

});
