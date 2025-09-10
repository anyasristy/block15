const input = prompt("enter froyo flavors: ");
const flavor_array = input.split(',');
function count(flavors) {
    const flavorcount = {};
    for (let flavor of flavors) {
        flavor = flavor.trim().lower();
        if (count[flavor]) {
            count[flavor] +=1;
        } else {
            count[flavor] =1;
        }
    }
    return count;
}
const orderSummary = count(flavor_array)
console.log('your order summary:', orderSummary);