'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Dashboard() {

  const [user, setUser] = useState(null)

  useEffect(() => {

    const getUser = async () => {

      const {
        data: { user }
      } = await supabase.auth.getUser()

      setUser(user)
    }

    getUser()

  }, [])

  const logout = async () => {

    await supabase.auth.signOut()

    window.location.href = '/login'
  }

  return (
    <div className="flex justify-center items-center h-screen">

      <div className="border p-6 rounded shadow-lg">

        <h1 className="text-2xl font-bold mb-3">
          Dashboard
        </h1>

        <p className="mb-3">
          Welcome {user?.email}
        </p>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

    </div>
  )
}