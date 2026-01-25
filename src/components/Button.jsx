import React from 'react'

const Button = ({ text, color, size }) => {
  return (
    <button className={`${size === "small" ? "~p-[4px]/[16px] para-small" : "~px-[24px]/[40px] ~py-[8px]/[16px] para"} ${color === "primary" ? 'bg-accent_yellow' 
      : color === "white" ? 'bg-primary_white !text-primary_black bg-blend-difference' 
      : color === "black" ? 'bg-primary_black' 
      : 'bg-accent_pink'} text-primary_white font-normal inline w-fit`}
      >{text}</button>
  )
}

export default Button