"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabaseClient'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // Login con password
  const handleSignIn = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setMessage(error.message)
    } else {
      setMessage('¡Bienvenido!')
      router.push('/protected-page')
    }
  }

  // Login con magic link
  const handleMagicLink = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithOtp({ email })
    setLoading(false)
    setMessage(error ? error.message : 'Revisa tu correo para el enlace de acceso.')
  }

  return (
    <div className="max-w-sm mx-auto p-4 bg-white rounded shadow mt-10">
      <h2 className="text-xl font-bold mb-4">Iniciar sesión</h2>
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
        <button onClick={handleSignIn} className="w-full bg-blue-600 text-white p-2 rounded mb-2" disabled={loading}>
          Iniciar sesión
        </button>
        <button onClick={handleMagicLink} className="w-full bg-gray-600 text-white p-2 rounded" disabled={loading}>
          Acceso con enlace mágico
        </button>
      </form>
      {message && <p className="mt-2 text-center text-sm">{message}</p>}
    </div>
  )
}
