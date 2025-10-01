"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabaseClient'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Revisa tu correo para confirmar el registro.')
      // Puedes redirigir automáticamente si quieres:
      // router.push('/login')
    }
  }

  return (
    <div className="max-w-sm mx-auto p-4 bg-white rounded shadow mt-10">
      <h2 className="text-xl font-bold mb-4">Registro</h2>
      <form>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <button onClick={handleSignUp} className="w-full bg-green-600 text-white p-2 rounded" disabled={loading}>
          Registrarse
        </button>
      </form>
      {message && <p className="mt-2 text-center text-sm">{message}</p>}
    </div>
  )
}
