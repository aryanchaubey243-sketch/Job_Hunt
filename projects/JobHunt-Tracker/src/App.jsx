import React from 'react'
import AppLayout from './Components/Layout/AppLayout'
import {Route,Routes} from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Applications from './Pages/Application'
import Companies from './Pages/Companies'
import JobBoard from './Pages/JobBoard'
import Resume from './Pages/Resume'
import Profile from './Pages/profile'
import Settings from './Pages/Settings'
import Notfound from './Pages/Notfound'
const App = () => {
  return (
    <div className='min-h-screen bg-gray-500 '>

    <Routes>
      <Route element={<AppLayout/>}>
          <Route path="/" element={<Dashboard />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/jobboard" element={<JobBoard />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/#" element={<Notfound />} />
      </Route>
    </Routes>
    </div>
  )
}

export default App
