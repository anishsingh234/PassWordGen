import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const passwordRef = useRef(null)

  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+"

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
    setCopied(false)
  }, [length, charAllowed, numberAllowed])

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current.select()
    setCopied(true)
    setTimeout(() => setCopied(false), 1000)
  }

  useEffect(() => {
    generatePassword()
  }, [length, numberAllowed, charAllowed])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-gray-900 via-black to-gray-800 text-orange-400 px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          🔐 Password Generator
        </h1>

        <div className="flex items-center mb-4">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="flex-grow p-2 rounded-l-md outline-none text-black bg-white text-lg"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-md transition duration-200"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="flex flex-col gap-4 text-sm text-white">
          <div className="flex items-center justify-between">
            <label htmlFor="length" className="font-medium">
              Password Length: <span className="text-orange-400">{length}</span>
            </label>
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-1/2 accent-orange-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="number" className="font-medium">
              Include Numbers
            </label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="accent-orange-500 w-4 h-4"
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="char" className="font-medium">
              Include Symbols
            </label>
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="accent-orange-500 w-4 h-4"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
