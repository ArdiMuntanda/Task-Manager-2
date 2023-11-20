import React from 'react'

function CompleteButton(props) {
return <div className={`w-8 h-8 rounded  border-solid border-2 border-black grid place-items-center font-medium mx-3 cursor-pointer p-1  ${props.state.is_completed ? "opacity-100" : "opacity-50 hover:opacity-80"}`} onClick={() => {
    if(props.state.is_completed) {
        return 
    } else {
        props.callback(props.state.id);
    }
  }}>
    {props.state.is_completed ? <div className='bg-blue-700 h-full w-full m-0' ></ div> : null}
  </div>
  
}

export default CompleteButton