import React from 'react'

const Image = ({img_url , alt , width , height}) => {
  return (
        <img src={img_url} alt={alt} width={width} height={height}/>
  )
}

export default Image