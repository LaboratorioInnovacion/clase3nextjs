import { z, ZodError } from 'zod'

// Esquema de validación para usuarios
export const userSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre solo puede contener letras y espacios"),
  
  email: z
    .string()
    .min(1, "El email es requerido")
    .email("Debe ser un email válido")
    .max(100, "El email no puede tener más de 100 caracteres")
    .toLowerCase()
})

// Esquema para crear usuario (todos los campos requeridos)
export const createUserSchema = userSchema

// Esquema para actualizar usuario (todos los campos requeridos)
export const updateUserSchema = userSchema

// Función helper para validar datos del usuario
export function validateUser(data) {
  try {
    const validData = userSchema.parse(data)
    return { success: true, data: validData, errors: { name: '', email: '' } }
  } catch (error) {
    if (error instanceof ZodError && Array.isArray(error.errors)) {
      // Inicializar errores vacíos para todos los campos
      const fieldErrors = { name: '', email: '' }
      error.errors.forEach(err => {
        const field = err.path[0]
        if (fieldErrors.hasOwnProperty(field)) {
          fieldErrors[field] = err.message
        }
      })
      return {
        success: false,
        data: null,
        errors: fieldErrors
      }
    }
    // Otro error inesperado
    return {
      success: false,
      data: null,
      errors: { name: '', email: '', general: "Error inesperado de validación" }
    }
  }
}

// Función helper para validar datos de FormData
export function validateUserFromFormData(formData) {
  const data = {
    name: formData.get('name')?.toString().trim() || '',
    email: formData.get('email')?.toString().trim() || ''
  }
  
  return validateUser(data)
}
