const input = prompt("Please enter list of froyo flavors.","vanilla,mint,chocolate",);
const flavor_array = input.split(",");
const orderSummary = countFlavors(flavor_array);
console.table(orderSummary);
/**
 * 
 * @param {T[]} arr  
 * @returns {{[Element: T]: number}}
 */
function countFlavors(flavors) {
  const counts = {};
  for (let flavor of flavors) {
    flavor = flavor.trim().toLowerCase();
    if (flavor in counts) {
      counts[flavor] += 1;
    } else {
      counts[flavor] = 1;
    }
  }
  return counts;
}
