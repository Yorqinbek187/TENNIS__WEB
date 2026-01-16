import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Header from './peyjlar/Header/Header'
import Main from './peyjlar/Main/Main'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header></Header>
    <Main></Main>
    </>
  )
}

export default App
