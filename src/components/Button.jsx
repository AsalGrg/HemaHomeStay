import React from 'react'

const Button = ({text, color}) => {
  return (
    <button className={`~px-[24px]/[40px] ~py-[8px]/[16px] para ${color==="primary"? 'bg-accent_yellow': 'bg-accent_pink'} text-primary_white font-semibold inline w-fit`}>{text}</button>
  )
}

export default Button