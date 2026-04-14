export default function App() {
  const fetchData = async () => {
    const res = await fetch(import.meta.env.VITE_API_URL + "/api/data")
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