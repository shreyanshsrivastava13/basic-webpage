import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='bg-green-600 pd-4 text-black text-center' > React Router</h1>
     

    </>
  )
}

export default App
