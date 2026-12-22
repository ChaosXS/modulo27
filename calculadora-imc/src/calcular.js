export function calcular(altura, peso) {
  const h = Number(altura)
  const p = Number(peso)
  if (!Number.isFinite(h) || !Number.isFinite(p) || h <= 0 || p <= 0) return null
  const valor = p / (h / 100) ** 2
  if (!Number.isFinite(valor)) return null
  const faixaAdulta = valor < 18.5 ? 'Abaixo da faixa de referência'
    : valor < 25 ? 'Faixa de referência'
      : valor < 30 ? 'Acima da faixa de referência'
        : 'Faixa elevada'
  return { valor: valor.toFixed(2), faixaAdulta }
}
