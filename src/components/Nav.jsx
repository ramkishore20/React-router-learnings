import React from 'react'
import { Link } from 'react-router-dom'
function Nav() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Service">Service</Link>
      <Link to="/Contuct">Contuct</Link>
    </nav>
  )
}

export default Nav
