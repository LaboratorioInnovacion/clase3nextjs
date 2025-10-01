'use client'

import { deleteUser } from '../lib/actions.js'
import { useState } from 'react'

export default function DeleteButton({ userId, userName, onUserDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)
    
    try {
      await deleteUser(userId)
      setShowConfirm(false)
      // Recargar la lista de usuarios
      if (onUserDeleted) {
        onUserDeleted()
      }
    } catch (error) {
      console.error('Error eliminando usuario:', error)
      alert(error.message)
    } finally {
      setIsDeleting(false)
    }
  }

  if (showConfirm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
            Confirmar Eliminación
          </h3>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            ¿Estás seguro de que deseas eliminar al usuario <strong>{userName}</strong>? 
            Esta acción no se puede deshacer.
          </p>
          
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              {isDeleting ? 'Eliminando...' : 'Sí, Eliminar'}
            </button>
            
            <button
              onClick={() => setShowConfirm(false)}
              disabled={isDeleting}
              className="flex-1 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className="bg-red-600 hover:bg-red-700 text-white font-medium py-1 px-3 rounded text-sm transition-colors duration-200"
    >
      Eliminar
    </button>
  )
}