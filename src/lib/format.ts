/** Single place to change currency / locale for the whole store. */
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatPrice = (amount: number) => currency.format(amount)
export const formatCount = (n: number) => new Intl.NumberFormat('en-IN').format(n)
