import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Template() {
  return (
    <>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Service">Service</Link>
      <Link to="/Contuct">Contuct</Link>
    </nav>

    <Outlet/>
    </>
  )
}

export default Template
