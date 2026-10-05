import { useState, useEffect } from 'react'

function App() {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetch('https://lista-gk.onrender.com/tarefas')
      .then(res => res.json())
      .then(dados => setTotal(dados.length))
      .catch(err => console.error(err))
  }, [])

  return (
    <div style={{ padding: '10px', border: '2px solid #3498db', borderRadius: '8px', textAlign: 'center' }}>
      <h3>Resumo do Projeto Integrador</h3>
      <p>Total de tarefas no PostgreSQL: <strong>{total}</strong></p>
    </div>
  )
}

export default App