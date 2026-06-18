let api = `https://v6.exchangerate-api.com/v6/e118b59049a001ab8aaf4456/latest/USD`;

const fromDropDown = document.getElementById("from-currency-select");
const toDropDown = document.getElementById("to-currency-select");

// create dropdown from the currencies object
Object.keys(currencies).forEach((currencyCode) => {
    const option = document.createElement("option");
    option.value = currencyCode;
    option.text = currencyCode; // shows "USD", "INR", etc.
    fromDropDown.add(option);
});

// repeat for to-dropdown 
// Using Object.keys() → only currency codes
Object.keys(currencies).forEach((currencyCode) => {
    const option = document.createElement("option");
    option.value = currencyCode;
    option.text = currencyCode; // shows "USD", "INR", etc.
    toDropDown.add(option);
});

// setting default values
fromDropDown.value = "USD";
toDropDown.value = "INR";
let convertCurrency = () => {
  //Create References
  const amount = document.querySelector("#amount").value;
  const fromCurrency = fromDropDown.value;
  const toCurrency = toDropDown.value;
  //If amount input field is not empty
  if (amount.length != 0) {
    fetch(api)
      .then((resp) => resp.json())
      .then((data) => {
        let fromExchangeRate = data.conversion_rates[fromCurrency];
        let toExchangeRate = data.conversion_rates[toCurrency];
        const convertedAmount = (amount / fromExchangeRate) * toExchangeRate;
        result.innerHTML = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(
          2
        )} ${toCurrency}`;
      });
  } else {
    alert("Please fill in the amount");
  }
};
document
  .querySelector("#Converte-button")
  .addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);


const swapButton = document.getElementById("swap-button");

swapButton.addEventListener("click", () => {
  // Swap values
  const temp = fromDropDown.value;
  fromDropDown.value = toDropDown.value;
  toDropDown.value = temp;

  // Trigger conversion immediately after swap
  convertCurrency();
});
