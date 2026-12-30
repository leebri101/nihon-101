// Frankfurter publishes daily reference rates, not live trading rates.
export async function toYen(amount: number, from = 'GBP') {
  const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=JPY`)
  if (!res.ok) throw new Error('Could not load the exchange rate')
  const data: { date: string; rates: { JPY: number } } = await res.json()
  return { yen: amount * data.rates.JPY, date: data.date }
}
