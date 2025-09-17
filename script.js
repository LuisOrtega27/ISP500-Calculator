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

let inversion = 32;
let returnRate = 0.06;
let perYears = 11;
let perMonths = 12;
let sum = 0;

for (let i = 0; i < perYears; i++) {
  for (let e = 1; e <= perMonths; e++) {
    const per = sum * returnRate;
    console.log(
      `info Month ${e}: 
            | 8%: ${per.toFixed(2)} 
            | +${sum.toFixed(2)} 
            | $${inversion.toFixed(2)}`
    );
    sum = per + sum + inversion;
    console.log(sum.toFixed(2) + `\n\n`);
  }
}
