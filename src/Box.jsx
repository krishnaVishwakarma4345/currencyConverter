import React from 'react'

const Box = ({
  label,
  onAmountChange,
  onCurrencyChange,
  currencyOptions=[],
  amount,
  amountDisable=false,
  currencyDisable=false,
  selectCurrency='usd',
  className=""
  }) => {
  const id = React.useId()
  return (
    <div className='w-full flex space-between bg-white p-3 rounded-lg text-sm'>
      <div className='w-1/2 m-3 '>
        <label htmlFor={id} className='inline-block text-black'>{label}</label>
        <input 
        type="number"
        value={amount}  
        onChange={(e)=>onAmountChange && onAmountChange(Number(e.target.value))}      
        disabled={amountDisable}
        className='outline-none w-full bg-transparent py-1.5'
        id={id} />
      </div>
      <div className='w-1/2 '>
        <p>Select Currency</p>
        <select
        currencyDisable={currencyDisable}
        className='rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none'
        onChange={(e)=>onCurrencyChange && onCurrencyChange(e.target.value)}
        value={selectCurrency}
        disabled={amountDisable}
        >
         { currencyOptions.map((currency)=>(
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Box