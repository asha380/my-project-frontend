import React from 'react'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Outlet } from 'react-router-dom'

function UserLayout() {
  return (
    <div>
    {/* Navbar */}
    <Navbar/>

  {/* home allblog detialblog profile */}
  <div className=''>
    <Outlet/>  
  </div>

    
    {/* Footer */}
    <Footer/>
    </div>
  )
}

export default UserLayout