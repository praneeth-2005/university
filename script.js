$(document).ready(function () {
    $("#regForm input, #regForm select, #regForm textarea").on("input change", function () {
      let filled = 0;
      $("#regForm input, #regForm select, #regForm textarea").each(function () {
        if ($(this).val() !== "") filled++;
      });
      let total = $("#regForm input, #regForm select, #regForm textarea").length;
      let percent = (filled / total) * 100;
      $("#progressBar").val(percent);
    });
  
    // jQuery keyup interaction
    $("textarea").on("keyup", function () {
      $(this).css("border", "2px solid green");
    });
  });
  
  // BMI Calculator
  function calcBMI() {
    let h = parseFloat(document.getElementById("height").value);
    let w = parseFloat(document.getElementById("weight").value);
    if (h > 0 && w > 0) {
      let bmi = (w / (h * h)).toFixed(2);
      document.getElementById("bmiResult").innerText = "Your BMI: " + bmi;
    } else {
      document.getElementById("bmiResult").innerText = "Enter valid values.";
    }
  }
  
  // Currency Converter
  function convertCurrency() {
    let inr = parseFloat(document.getElementById("inr").value);
    if (inr > 0) {
      let usd = (inr / 83).toFixed(2); // assuming 1 USD = 83 INR
      document.getElementById("currencyResult").innerText = "USD: $" + usd;
    } else {
      document.getElementById("currencyResult").innerText = "Enter valid INR.";
    }
  }
  