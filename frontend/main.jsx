import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'


function App() {
  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/data")
    const data = await res.json()
    alert(data.message)
  }

  return (
    <div className="container">
      <h1 className="title">🚀 Fullstack App</h1>
      <button className="btn" onClick={fetchData}>
        Get Data
      </button>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)