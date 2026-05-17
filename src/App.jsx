import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  // Store the current date/time in state
  const [currentTime, setCurrentTime] = useState(new Date())

  // Set up an interval to update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Clean up the interval when the component unmounts
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="clock-container">
      <header>
        <h1>Digital Clock</h1>
      </header>
      <main>
        {/* format() takes the date object and a format string pattern */}
        <p className="clock-display">
          {format(currentTime, 'PPpp')}
        </p>
      </main>
    </div>
  )
}

export default App

