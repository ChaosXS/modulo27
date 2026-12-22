import { useState } from 'react'
import { calcular } from './calcular.js'

export default function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')
  const [referenciaAdulta, setReferenciaAdulta] = useState(false)

  function enviar(e) {
    e.preventDefault()
    const calculo = calcular(altura, peso)
    setResultado(calculo)
    setErro(calculo ? '' : 'Informe uma altura e um peso maiores que zero.')
  }

  return (
    <main style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h1>Calculadora de IMC</h1>
      <p>Exercício de programação com a fórmula matemática do IMC. O resultado não é um diagnóstico de saúde.</p>
      <form onSubmit={enviar} noValidate>
        <div>
          <label htmlFor="altura">Altura (cm): </label>
          <input id="altura" type="number" min="0.01" step="any" value={altura} onChange={e => setAltura(e.target.value)} required />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label htmlFor="peso">Peso (kg): </label>
          <input id="peso" type="number" min="0.01" step="any" value={peso} onChange={e => setPeso(e.target.value)} required />
        </div>
        <label style={{ display: 'block', marginTop: '10px' }}>
          <input type="checkbox" checked={referenciaAdulta} onChange={e => setReferenciaAdulta(e.target.checked)} />
          Exibir referência técnica para adultos (18+)
        </label>
        <button type="submit" style={{ marginTop: '10px' }}>Calcular IMC</button>
      </form>
      <div role="status" aria-live="polite">
        {erro && <p>{erro}</p>}
        {resultado && <p>Seu IMC: <strong>{resultado.valor}</strong></p>}
        {resultado && referenciaAdulta && <p>Classificação adulta: <strong>{resultado.faixaAdulta}</strong>. Não se aplica a crianças e adolescentes.</p>}
      </div>
    </main>
  )
}
