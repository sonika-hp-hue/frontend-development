import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <title>My personal info</title>
        <section title='My personal info'>
          <h1>My personal info</h1>
          <p><strong>Name:</strong> Sonika Manjunath</p>
          <p><strong>Qualification:</strong> btech CSE</p>
          <p><strong>College:</strong> Yenepoya school of engineering and technology</p>
          <p><strong>State:</strong> Karnataka</p>
          <p><strong>Currently Studying:</strong>Artificial Intelligence</p>
        </section>
      </div>
      
    </>
  )
}

export default App
