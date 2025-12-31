import { useState } from 'react'
import './App.css'
import Box from "./Box.jsx"
import currencyInfo from './currencyinfo.js'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("INR")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const currencies=currencyInfo(from)
  const options=Object.keys(currencies)
  const convert=()=>{
    const rate=currencies[to]
    setConvertedAmount(rate * amount)
  }
  
  return (
    <>
      <div className='h-lvh flex justify-center items-center relative' style={{backgroundImage:`url('https://th.bing.com/th/id/OIP.qS9tdeyn4wJZHhcGjEa_LAHaDt?w=330&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')`,backgroundSize:'cover',backgroundPosition:'center'}}>
        <div className='bg-white/40 p-8 rounded-lg'>
         <form onSubmit={(e)=>{
          e.preventDefault()
          convert()
          
          }}>
           <div className='w-full mb-1'>
            <Box label="From"
            currencyOptions={options}
            amount={amount}
            selectCurrency={from}
            onAmountChange={(amount)=>setAmount(amount)}
            onCurrencyChange={(currency)=>setFrom(currency)}
            />
          </div>
          {/* <div className='relative w-full h-0.5 '>
            <input type="button" value="Swap" className='bg-blue-500 text-white px-4 py-2 rounded-lg translate-x-1/2 translate-y-1/2 absolute top-1/2 left-1/2' />
          </div> */}
          
          <div className='w-full mt-1 mb-4'>
            <Box 
            label="To"
            currencyOptions={options}
            amount={convertedAmount}
            selectCurrency={to}
            onAmountChange={(amount)=>setConvertedAmount(amount)}
            onCurrencyChange={(currency)=>setTo(currency)}
            amountDisable="true"
            />
          </div>
          <div>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full">Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
          </div>
         </form>
          </div>
      </div>
    </>
  )
}

export default App
