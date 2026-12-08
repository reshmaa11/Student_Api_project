import React, { useContext } from 'react'
import { MobileContext } from '../Hooks/mobileContext'

function Mobile() {
    const mobile=useContext(MobileContext)
    console.log(mobile);
  return (
    <div><h2>Mobile Page</h2>
    <h2>Mobile={mobile}</h2>
    </div>
  )
}

export default Mobile