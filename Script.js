
// SMARTTOOLS HUB - JAVASCRIPT

// SEARCH FUNCTIONALITY

const searchInput = document.getElementById("searchInput");

const toolCards = document.querySelectorAll(".tool-card");

// Create no results message
const noResults = document.createElement("p");

noResults.textContent = "No tools found. Try another search.";

noResults.style.display = "none";
noResults.style.textAlign = "center";
noResults.style.padding = "20px";
noResults.style.color = "#666";

const toolsGrid = document.querySelector(".tools");

if (toolsGrid) {
  toolsGrid.after(noResults);
}

// Search tools
if (searchInput) {

  searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    toolCards.forEach(function (card) {

      const toolName = card.textContent.toLowerCase();

      if (toolName.includes(searchText)) {

        card.style.display = "";
        visibleCount++;

      } else {

        card.style.display = "none";

      }

    });

    // Show no results message
    if (visibleCount === 0) {

      noResults.style.display = "block";

    } else {

      noResults.style.display = "none";

    }

  });

}

console.log("SmartTools Hub JavaScript Loaded!");

// PERCENTAGE CALCULATOR

const calculateBtn = document.getElementById("calculateBtn");

if (calculateBtn) {

  calculateBtn.addEventListener("click", function() {

    const total = parseFloat(
      document.getElementById("totalValue").value
    );

    const percentage = parseFloat(
      document.getElementById("percentageValue").value
    );

    const result = document.getElementById("percentageResult");

    if (
      document.getElementById("totalValue").value.trim() === "" ||
      document.getElementById("percentageValue").value.trim() === "" ||
      !Number.isFinite(total) ||
      !Number.isFinite(percentage)
    ) {
      result.textContent = "Please enter valid numbers!";
      return;
    }

    const answer = (total * percentage) / 100;

    result.textContent = "Result: " + answer;

  });

}

// Word Counter Function

function countWords() {

    let text = document.getElementById("wordInput").value;

    // Count words
    let words = text.trim().length === 0
        ? 0
        : text.trim().split(/\s+/).length;

    // Count characters
    let characters = text.length;

    // Count characters without spaces
    let noSpaces = text.replace(/\s/g, "").length;

    // Count sentences
    let sentences = text.trim().length === 0
        ? 0
        : (text.match(/[.!?]+(?=\s|$)/g) || []).length;

    document.getElementById("wordCount").innerText = words;

    document.getElementById("charCount").innerText = characters;

    document.getElementById("charNoSpace").innerText = noSpaces;

    document.getElementById("sentenceCount").innerText = sentences;
}


// Clear Text Function

function clearWordText() {

    document.getElementById("wordInput").value = "";

    countWords();
}

// Age Calculator Function

function calculateAge() {

    let birthValue = document.getElementById("birthDate").value;

    let resultBox = document.getElementById("ageResult");

    if (!birthValue) {
        resultBox.innerText = "Please select your date of birth.";
        return;
    }

    let birthDate = new Date(birthValue + "T00:00:00");

    let today = new Date();

    today.setHours(0, 0, 0, 0);

    if (birthDate > today) {
        resultBox.innerText = "Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();

    let months = today.getMonth() - birthDate.getMonth();

    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {

        months--;

        let previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultBox.innerHTML =
        "Your Age:<br>" +
        years + " Years<br>" +
        months + " Months<br>" +
        days + " Days";
}

// GST Calculator Function

function calculateGST() {

    let amount = parseFloat(
        document.getElementById("gstAmount").value
    );

    let rate = parseFloat(
        document.getElementById("gstRate").value
    );

    let gstValue = document.getElementById("gstValue");

    let gstTotal = document.getElementById("gstTotal");

    if (
        !Number.isFinite(amount) ||
        amount < 0
    ) {
        gstValue.innerText = "Please enter valid amount";
        gstTotal.innerText = "₹0.00";
        return;
    }

    let gst = (amount * rate) / 100;

    let total = amount + gst;

    gstValue.innerText = "₹" + gst.toFixed(2);

    gstTotal.innerText = "₹" + total.toFixed(2);

}

// Case Converter Function

function convertCase(type) {

    let input = document.getElementById("caseInput").value;

    let output = "";

    if (type === "upper") {

        output = input.toUpperCase();

    } else if (type === "lower") {

        output = input.toLowerCase();

    } else if (type === "title") {

        output = input.toLowerCase().replace(
            /\b\p{L}/gu,
            letter => letter.toUpperCase()
        );

    } else if (type === "sentence") {

        output = input.toLowerCase().replace(
            /(^\s*\p{L}|[.!?]\s*\p{L})/gu,
            letter => letter.toUpperCase()
        );

    }

    document.getElementById("caseOutput").value = output;

}


// Copy Converted Text

function copyCaseText() {

    let output = document.getElementById("caseOutput");

    if (!output.value) {
        alert("Please convert some text first.");
        return;
    }

    output.select();

    if (navigator.clipboard && window.isSecureContext) {

        navigator.clipboard.writeText(output.value)
            .then(() => alert("Text copied successfully!"))
            .catch(() => alert("Please copy the selected text manually."));

    } else {

        let copied = document.execCommand("copy");

        alert(copied ? "Text copied successfully!" : "Please copy manually.");

    }

}


// Clear Text

function clearCaseText() {

    document.getElementById("caseInput").value = "";

    document.getElementById("caseOutput").value = "";

}

// Unit Converter

const unitOptions = {

    length: {
        km: 1000,
        m: 1,
        cm: 0.01
    },

    weight: {
        kg: 1000,
        g: 1
    },

    volume: {
        L: 1000,
        mL: 1
    },

    temperature: {
        C: "C",
        F: "F"
    }

};


// Update Unit Options

function updateUnits() {

    let category = document.getElementById("unitCategory").value;

    let from = document.getElementById("fromUnit");

    let to = document.getElementById("toUnit");

    from.innerHTML = "";

    to.innerHTML = "";

    let units = Object.keys(unitOptions[category]);

    units.forEach(unit => {

        from.add(new Option(unit, unit));

        to.add(new Option(unit, unit));

    });

    if (category === "length") {
        from.value = "km";
        to.value = "m";
    }

    if (category === "weight") {
        from.value = "kg";
        to.value = "g";
    }

    if (category === "volume") {
        from.value = "L";
        to.value = "mL";
    }

    if (category === "temperature") {
        from.value = "C";
        to.value = "F";
    }

    document.getElementById("unitResult").innerText =
        "Your result will appear here.";

}


// Convert Units

function convertUnit() {

    let category = document.getElementById("unitCategory").value;

    let value = parseFloat(document.getElementById("unitValue").value);

    let from = document.getElementById("fromUnit").value;

    let to = document.getElementById("toUnit").value;

    let result;

    let resultBox = document.getElementById("unitResult");

    if (!Number.isFinite(value)) {

        resultBox.innerText = "Please enter a valid number.";

        return;

    }

    if (category === "temperature") {

        if (from === to) {

            result = value;

        } else if (from === "C" && to === "F") {

            result = (value * 9 / 5) + 32;

        } else {

            result = (value - 32) * 5 / 9;

        }

    } else {

        let baseValue = value * unitOptions[category][from];

        result = baseValue / unitOptions[category][to];

    }

    resultBox.innerText =
        value + " " + from + " = " +
        Number(result.toFixed(6)) + " " + to;

}


// Initialize Unit Converter

updateUnits();

// SmartTools Hub - Tool Selection

function showTool(toolId) {

    const toolIds = [
        "percentage-calculator",
        "word-counter",
        "age-calculator",
        "gst-calculator",
        "case-converter",
        "unit-converter"
    ];

    // Hide all tools
    toolIds.forEach(function(id) {
        const tool = document.getElementById(id);

        if (tool) {
            tool.style.display = "none";
        }
    });

    // Hide homepage
    const home = document.getElementById("tools-home");
    if (home) {
        home.style.display = "none";
    }

    // Show selected tool
    const selectedTool = document.getElementById(toolId);

    if (selectedTool) {
        selectedTool.style.display = "block";
        selectedTool.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function showHome() {

    const toolIds = [
        "percentage-calculator",
        "word-counter",
        "age-calculator",
        "gst-calculator",
        "case-converter",
        "unit-converter"
    ];

    toolIds.forEach(function(id) {
        const tool = document.getElementById(id);

        if (tool) {
            tool.style.display = "none";
        }
    });

    const home = document.getElementById("tools-home");

    if (home) {
        home.style.display = "block";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Hide all tools when website opens

document.addEventListener("DOMContentLoaded", function() {

    const toolIds = [
        "percentage-calculator",
        "word-counter",
        "age-calculator",
        "gst-calculator",
        "case-converter",
        "unit-converter"
    ];

    toolIds.forEach(function(id) {
        const tool = document.getElementById(id);

        if (tool) {
            tool.style.display = "none";
        }
    });

});

