import React from 'react'
import { Link } from 'react-router-dom'

function Button(props) {
  return (
    <Link to={props.to}  className={`font-normal font-white  px-4 py-1 mx-4 my-2 hover:opacity-80 font-body ${props.color === "blue" ? "bg-primary" : "bg-black"} rounded text-white`}>{props.text}</Link>
  )
}

export default Button