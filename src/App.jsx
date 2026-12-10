import { useEffect, useMemo, useState } from 'react'
import AdUnit from './AdUnit'

const TYPES = [
  { id: 'leve', label: 'Leve', points: 3 },
  { id: 'media', label: 'Média', points: 4 },
  { id: 'grave', label: 'Grave', points: 5 },
  { id: 'gravissima', label: 'Gravíssima', points: 7 },
]

const STORAGE_KEY = 'cnh-pontos-infracoes'

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export default function App() {
  const [items, setItems] = useState(loadSaved)
  const [type, setType] = useState('leve')
  const [description, setDescription] = useState('')
  const [isEar, setIsEar] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.points, 0),
    [items],
  )
  const gravissimas = useMemo(
    () => items.filter((item) => item.type === 'gravissima').length,
    [items],
  )

  // Limite de suspensão em 12 meses (CTB, Lei 14.071/2020)
  const limit = isEar ? 40 : gravissimas >= 2 ? 20 : gravissimas === 1 ? 30 : 40
  const remaining = Math.max(limit - total, 0)
  const suspended = total >= limit && items.length > 0
  const nearLimit = !suspended && total >= limit - 7 && items.length > 0

  function addItem(event) {
    event.preventDefault()
    const selected = TYPES.find((t) => t.id === type)
    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: selected.id,
        label: selected.label,
        points: selected.points,
        description: description.trim(),
        date: new Date().toISOString().slice(0, 10),
      },
    ])
    setDescription('')
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <main className="page">
      <h1>Calculadora de Pontos na CNH</h1>
      <p className="subtitle">
        Some os pontos das infrações e veja o limite de suspensão da sua CNH.
      </p>

      <section className="card summary">
        <div className="total">
          <span>Total de pontos</span>
          <strong>{total}</strong>
        </div>
        <div className="numbers">
          <p>
            Gravíssimas: <strong>{gravissimas}</strong>
          </p>
          <p>
            Limite de suspensão: <strong>{limit} pontos</strong>
          </p>
          <p>
            Faltam: <strong>{remaining} pontos</strong>
          </p>
        </div>
        <label className="ear">
          <input
            type="checkbox"
            checked={isEar}
            onChange={(e) => setIsEar(e.target.checked)}
          />
          Exerço atividade remunerada com a CNH (EAR)
        </label>
        {suspended && (
          <p className="alert danger">
            Atenção: você atingiu o limite de {limit} pontos. CNH sujeita à
            suspensão.
          </p>
        )}
        {!suspended && nearLimit && (
          <p className="alert warn">
            Atenção: você está perto do limite de suspensão ({limit} pontos).
          </p>
        )}
      </section>

      <AdUnit />

      <section className="card">
        <h2>Adicionar infração</h2>
        <form onSubmit={addItem} className="form">
          <label>
            Tipo
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label} — {t.points} pontos
                </option>
              ))}
            </select>
          </label>
          <label>
            Descrição (opcional)
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex.: avanço de semáforo"
            />
          </label>
          <button type="submit">Adicionar</button>
        </form>
      </section>

      <section className="card">
        <h2>Infrações adicionadas ({items.length})</h2>
        {items.length === 0 ? (
          <p className="empty">Nenhuma infração adicionada ainda.</p>
        ) : (
          <ul className="list">
            {items.map((item) => (
              <li key={item.id}>
                <div>
                  <strong>{item.label}</strong> — {item.points} pontos
                  {item.description && <span> · {item.description}</span>}
                  <small> · {item.date}</small>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remover infração"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        {items.length > 0 && (
          <button
            type="button"
            className="clear"
            onClick={() => setItems([])}
          >
            Limpar tudo
          </button>
        )}
      </section>

      <footer>
        <p>
          Pontos por infração: leve 3, média 4, grave 5, gravíssima 7. Limite
          de suspensão em 12 meses: 20 pontos com 2 ou mais gravíssimas, 30
          com 1 gravíssima, 40 sem gravíssima ou com EAR. Valores conforme o
          CTB (Lei 14.071/2020). Consulte o DETRAN do seu estado para a
          situação oficial.
        </p>
      </footer>
    </main>
  )
}
