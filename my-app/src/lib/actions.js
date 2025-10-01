'use server'

import prisma from './prisma.js'
import { revalidatePath } from 'next/cache'
import { validateUserFromFormData } from './validations.js'

// READ - Obtener todos los usuarios
export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return users
  } catch (error) {
    console.error('Error obteniendo usuarios:', error)
    throw new Error('No se pudieron obtener los usuarios')
  }
}

// READ - Obtener un usuario por ID
export async function getUserById(id) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) }
    })
    return user
  } catch (error) {
    console.error('Error obteniendo usuario:', error)
    throw new Error('No se pudo obtener el usuario')
  }
}

// CREATE - Crear un nuevo usuario
export async function createUser(formData) {
  // Validar datos con Zod
  const validation = validateUserFromFormData(formData)
  
  if (!validation.success) {
    const errorMessages = Object.values(validation.errors).join(', ')
    throw new Error(errorMessages)
  }

  const { name, email } = validation.data

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        updatedAt: new Date()
      }
    })

    revalidatePath('/')
    return { success: true, message: 'Usuario creado exitosamente' }
  } catch (error) {
    console.error('Error creando usuario:', error)
    
    if (error.code === 'P2002') {
      throw new Error('Este email ya está registrado')
    }
    
    throw new Error('No se pudo crear el usuario')
  }
}

// UPDATE - Actualizar un usuario existente
export async function updateUser(id, formData) {
  // Validar datos con Zod
  const validation = validateUserFromFormData(formData)
  
  if (!validation.success) {
    const errorMessages = Object.values(validation.errors).join(', ')
    throw new Error(errorMessages)
  }

  const { name, email } = validation.data

  try {
    await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name,
        email,
        updatedAt: new Date()
      }
    })

    revalidatePath('/')
    return { success: true, message: 'Usuario actualizado exitosamente' }
  } catch (error) {
    console.error('Error actualizando usuario:', error)
    
    if (error.code === 'P2002') {
      throw new Error('Este email ya está registrado por otro usuario')
    }
    
    if (error.code === 'P2025') {
      throw new Error('Usuario no encontrado')
    }
    
    throw new Error('No se pudo actualizar el usuario')
  }
}

// DELETE - Eliminar un usuario
export async function deleteUser(id) {
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) }
    })

    revalidatePath('/')
    return { success: true, message: 'Usuario eliminado exitosamente' }
  } catch (error) {
    console.error('Error eliminando usuario:', error)
    
    if (error.code === 'P2025') {
      throw new Error('Usuario no encontrado')
    }
    
    throw new Error('No se pudo eliminar el usuario')
  }
}

// SEARCH - Buscar usuarios por nombre o email
export async function searchUsers(query) {
  if (!query || query.trim() === '') {
    return await getUsers()
  }

  try {
    const users = await prisma.user.findMany({
      where: {
        OR: [
          {
            name: {
              contains: query.trim(),
              mode: 'insensitive'
            }
          },
          {
            email: {
              contains: query.trim(),
              mode: 'insensitive'
            }
          }
        ]
      },
      orderBy: { createdAt: 'desc' }
    })
    
    return users
  } catch (error) {
    console.error('Error buscando usuarios:', error)
    throw new Error('No se pudo realizar la búsqueda')
  }
}