'use client'

import { updateUser } from '../lib/actions.js'
import { validateUser } from '../lib/validations.js'
import { useState } from 'react'

export default function EditUserForm({ user, onCancel, onUserUpdated }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({ 
    name: user.name || '', 
    email: user.email || '' 
  })

  // Manejar cambios en los inputs
  function handleInputChange(e) {
    const { name, value } = e.target
    const newFormData = { ...formData, [name]: value }
    setFormData(newFormData)
    
    // Limpiar errores mientras el usuario escribe
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  // Validar campo individual al perder el foco
  function handleBlur(e) {
    const { name } = e.target
    const validation = validateUser(formData)
    
    if (!validation.success && validation.errors[name]) {
      setErrors({ ...errors, [name]: validation.errors[name] })
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage('')
    setErrors({})
    
    // Validar antes de enviar
    const validation = validateUser(formData)
    if (!validation.success) {
      setErrors(validation.errors)
      setIsSubmitting(false)
      return
    }
    
    try {
      const formDataObj = new FormData()
      formDataObj.append('name', formData.name)
      formDataObj.append('email', formData.email)
      
      const result = await updateUser(user.id, formDataObj)
      setMessage(result.message)
      
      // Llamar al callback para recargar usuarios y cerrar modal
      if (onUserUpdated) {
        setTimeout(() => {
          onUserUpdated()
        }, 1500)
      } else {
        setTimeout(() => {
          onCancel() // Fallback si no hay callback
        }, 1500)
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          Editar Usuario
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Nombre *
            </label>
            <input
              type="text"
              id="edit-name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white ${
                errors.name 
                  ? 'border-red-500 dark:border-red-500' 
                  : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="Ingresa el nombre completo"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>
          
          <div>
            <label htmlFor="edit-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email *
            </label>
            <input
              type="email"
              id="edit-email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white ${
                errors.email 
                  ? 'border-red-500 dark:border-red-500' 
                  : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="ejemplo@correo.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>
          
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting || Object.keys(errors).some(key => errors[key])}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              {isSubmitting ? 'Actualizando...' : 'Actualizar'}
            </button>
            
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="flex-1 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Cancelar
            </button>
          </div>
        </form>
        
        {message && (
          <div className={`mt-4 p-3 rounded-md ${
            message.includes('exitosamente') 
              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
          }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  )
}