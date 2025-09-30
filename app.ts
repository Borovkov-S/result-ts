interface Data {
    price: number
    discount: number
    isInstallment: Boolean
    months: number
}

const totalPrice = ({ price, discount, isInstallment, months }: Data): number | void => {
    const priceWithDiscount = price - price / 100 * discount
    if (isInstallment) {
        return priceWithDiscount / months
    }
};

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price); 