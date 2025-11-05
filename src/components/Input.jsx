import React from 'react'

const Input = ({
  type,placeholder,
  width,height,checkBox,
  bordered,className,onChange
  ,value,checked,keyDown}) => {
  return (
    <input onKeyDown={keyDown} checked={checked} 
    value={value} onChange={onChange} className={className}
     type={type} placeholder={placeholder} 
     style={{width: width, height: height , borderRadius:bordered}} 
     >{checkBox}</input>
  )
}

export default Input