export function getPlanPrice(price, annual) {
  if (price === 'По запросу' || !annual) return price
  return price.replace('49', '39').replace('129', '103')
}

export function getPlanPeriod(price) {
  return price === 'По запросу' ? 'индивидуальные условия' : 'в месяц'
}
