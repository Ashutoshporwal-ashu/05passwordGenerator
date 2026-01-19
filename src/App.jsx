import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState("");

  // useRef hook ka upyog input element ko target karne ke liye
  const passwordref = useRef(null)

  const passwordgenerator = useCallback(() =>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) str += "0123456789";
    if(charAllowed) str += "!@#$%^&*()_";

    for(let i=1; i<=length; i++){
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setpassword(pass)

  }, [length, numberAllowed, charAllowed, setpassword])

  // Copy karne ka function aur selection logic
  const copyPasswordToClipboard = useCallback(() => {
    passwordref.current?.select()
    passwordref.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordgenerator()
  }, [length, numberAllowed, charAllowed, passwordgenerator])

  return (
    <div className='w-full h-screen bg-black flex justify-center items-start pt-10'>
      
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
        
        <h1 className='text-white text-center my-3 font-semibold'>Password generator</h1>
        
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input
            type="text" 
            value={password}
            className='outline-none w-full py-1 px-3 text-gray-700'
            placeholder='Password'
            readOnly
            ref={passwordref} // Ref yahan attach hai
          />
          <button
            onClick={copyPasswordToClipboard} // 'onAbort' ko badal kar 'onClick' kiya
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-800'
          >copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
              type='range'
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => {setLength(e.target.value)}} 
            />
            <label>Length: {length}</label>
          </div>
          
          <div className='flex items-center gap-x-1'>
            <input 
              type='checkbox'
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={()=>{
                setAllowed((prev)=>!prev)
              }}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          
          <div className='flex items-center gap-x-1'>
            <input 
              type='checkbox'
              defaultChecked={charAllowed}
              id='charinput'
              onChange={()=>{
                setcharAllowed((prev)=>!prev)
              }}
            />
            <label htmlFor='charinput'>Characters</label>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App