import RouteApp from "./router"
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <div className="app">
      <ToastContainer autoClose={1500} />
      <RouteApp />
    </div>
  )
}

export default App