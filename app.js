"use strict";
const totalPrice = ({ price, discount, isInstallment, months }) => {
    const priceWithDiscount = price - price / 100 * discount;
    if (isInstallment) {
        return priceWithDiscount / months;
    }
};
const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price);
