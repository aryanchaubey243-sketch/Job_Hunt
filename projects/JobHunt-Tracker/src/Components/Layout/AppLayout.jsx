import React from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import MainSection from './MainSection'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
<div className="flex h-screen overflow-hidden">

  <Sidebar />

  <div className="flex flex-col flex-1 min-w-0">

    <div className="shrink-0">
      <Topbar />
    </div>

    <main className="flex-1 overflow-y-auto">
      <Outlet />
    </main>

  </div>

</div>
  )
}

export default AppLayout
