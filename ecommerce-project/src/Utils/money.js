
export function formatMoney(amountCentes) {
    return `$${(amountCentes / 100).toFixed(2)}`
}