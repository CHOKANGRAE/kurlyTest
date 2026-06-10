import React from 'react'

const SelectTitle = ({ children, text }) => {


  return(
    <div>
    <b>{text}</b>
    {children}
    </div>
  )
}

export default SelectTitle