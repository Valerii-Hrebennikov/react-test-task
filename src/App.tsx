
import './App.css'
import { useState } from 'react'
import { Input } from './components/Input/Input'

function App() {
  const [inputValue, setInputValue] = useState('')

  return (
    <>
      <Input value={inputValue} onChange={setInputValue} />
    </>
  )
}

export default App
