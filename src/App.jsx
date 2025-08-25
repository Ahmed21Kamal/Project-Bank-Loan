import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoanForm from './LoanForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <LoanForm />
      </div>
    </>
  )
}

export default App
