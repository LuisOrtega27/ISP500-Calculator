const calculator__submitBtn = document.querySelector("#calculator__submitBtn");
const calculator__showcase = document.querySelector("#calculator__showcase");

const monthNames = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "jun",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const generateYear = (yearNumber) => {
  const yearHTML = document.createElement("DETAILS");
  yearHTML.className = "calculator__year";
  yearHTML.open = true;

  yearHTML.innerHTML = `<summary class="year__title">Year ${
    yearNumber + 1
  }</summary>`;

  return yearHTML;
};

const generateMonth = (monthName, percentage, sum, inversion, total) => {
  const monthHTML = document.createElement("ARTICLE");
  monthHTML.className = "year__month";

  monthHTML.innerHTML = `
        <h3 class="month__title">Month: ${monthName}</h3>

            <p>
              Return:
              <span class="info__item info__percentage">${percentage.toFixed(
                2
              )}</span>
            </p>

            <p>
              acumulated:
              <span class="info__item info__sum">${sum.toFixed(2)}</span>
            </p>

            <p>
              inversion:
              <span class="info__item info__inversion">${inversion.toFixed(
                2
              )}</span>
            </p>

            <p class="info__total">
              total: <span class="info__total__amount">${total.toFixed(
                2
              )}</span>
            </p>
    `;

  return monthHTML;
};

const calculateISP500 = (inversion, returnRate, perYears, perMonths) => {
  //
  calculator__showcase.innerHTML = null;
  let sum = 0;

  for (let i = 0; i < perYears; i++) {
    const yearContainer = generateYear(i);

    for (let e = 1; e <= perMonths; e++) {
      const currentPercentage = sum * returnRate;
      const currentSum = sum;
      sum = currentPercentage + sum + inversion;

      const monthContainer = generateMonth(
        e,
        currentPercentage,
        currentSum,
        inversion,
        sum
      );
      yearContainer.appendChild(monthContainer);
    }

    calculator__showcase.appendChild(yearContainer);
  }
};

calculator__submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let perYears = parseInt(document.querySelector("#perYears").value);
  let perMonths = parseInt(document.querySelector("#perMonths").value);
  let inversion = parseInt(document.querySelector("#inversion").value);
  let returnRate = parseFloat(document.querySelector("#returnRate").value);

  calculateISP500(inversion, returnRate, perYears, perMonths);
});
