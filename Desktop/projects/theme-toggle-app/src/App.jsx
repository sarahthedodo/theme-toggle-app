import { useState } from 'react'
import './App.css'
import { useTheme } from './ThemeContext'

function App() {
  // const [count, setCount] = useState(0)
  const {theme, toggleTheme} = useTheme();

  return (
    <>

      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div> */}
      <div className={`app app-${theme}`}>
        <div className='card'>
          <h1>Theme: {theme === "light" ? " 🌞 Light" : "🌛 Dark" }</h1>
          <p>
            Click the button to toggle between light and dark theme using React Context.
          </p>
          <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "dark" : "light" } mode.
          </button>
        </div>

      </div>

    </>
  )
}

export default App
