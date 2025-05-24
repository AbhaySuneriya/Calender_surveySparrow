import React from 'react'
import CalenderApp from './CalenderApp'

const App = () => {
  return (
    <div>
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Event Calendar
          </h1>
          <p className="text-md md:text-lg text-gray-600">
            Manage your schedule with ease
          </p>
        </div>
      <CalenderApp/>
    </div>
  )
}

export default App
