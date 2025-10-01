"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabaseClient'

export default function ProtectedPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/login') // Redirige si no está autenticado
      } else {
        setUser(user)
      }
      setLoading(false)
    })
  }, [router])

  if (loading) return <p>Cargando...</p>
  if (!user) return null

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Bienvenido, {user.email}</h1>
      <p>Esta es una página protegida. Solo usuarios autenticados pueden verla.</p>
      <button
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
        onClick={async () => {
          await supabase.auth.signOut()
          router.push('/login')
        }}
      >
        Cerrar sesión
      </button>
    </div>
  )
}
