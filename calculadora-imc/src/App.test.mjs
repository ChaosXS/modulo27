import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calcular } from './calcular.js'

test('calcula um exemplo matemático', () => {
  assert.deepEqual(calcular(200, 80), { valor: '20.00', faixaAdulta: 'Faixa de referência' })
})
test('rejeita valores inválidos', () => {
  for (const [a,p] of [[0,80], [200,0], [-1,80], ['',80], [200,''], [Infinity,80], [200,Infinity], ['abc',80]]) {
    assert.equal(calcular(a,p), null)
  }
})
