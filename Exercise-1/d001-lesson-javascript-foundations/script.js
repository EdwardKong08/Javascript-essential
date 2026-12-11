function calculateMemberTotal (unitprice, quantity ,isMember) {
    if (isMember =True) {
        return unitprice * quantity ; 
    }   if (quantity > item) {
        return unitprice * quantity - quantity;
    }   else if (quantity < item) {
        return unitprice * quantity;
    }   if (subtotal > FreeDelivery) {
        return unitprice * quantity;
    }   else if (subtotal < FreeDelivery) {
        return (unitprice * quantity) + DeliveryFee;
    }   else if (isMember =False) {
        return (unitprice * quantity) + DeliveryFee;
       }   if (quantity <=0) 
        return null
    }



const True= "unitprice * quantity";
const False= "unitprice * quantity + DeliveryFee";
const DeliveryFee=5;

let item=10;
let subtotal=calculateMemberTotal;
let FreeDelivery=50;

console.log(calculateMemberTotal(12, 3, False));
// console.log(calculateMemberTotal(12, 3, True));
// console.log(calculateMemberTotal(12, 0, True));
// console.log(calculateMemberTotal(6, 9, False));
// console.log(calculateMemberTotal(6, 10, False));
// console.log(calculateMemberTotal(5, 10, False));
// console.log(calculateMemberTotal(5, 10, True));