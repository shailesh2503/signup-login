'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const router = useRouter()

  const handleLogin = async () => {

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim()
      })

    console.log('Login Data:', data)
    console.log('Login Error:', error)

    if (error) {
      alert(error.message)
      return
    }

    alert('Login Successful')

    router.push('/dashboard')
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="border p-6 rounded-lg shadow-lg w-96 bg-white">

        <h1 className="text-2xl font-bold mb-4 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-green-500 text-white px-4 py-2 w-full rounded"
        >
          Login
        </button>

      </div>

    </div>
  )
}