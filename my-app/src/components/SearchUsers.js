'use client'

import React, { useState, useCallback, useRef, useEffect } from 'react'
import { searchUsers } from '../lib/actions.js'

export default function SearchUsers({ onResultsChange }) {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const timeoutRef = useRef(null)

  const handleSearch = useCallback(async (searchQuery) => {
    setIsSearching(true)
    try {
      const results = await searchUsers(searchQuery)
      if (onResultsChange) {
        onResultsChange(results)
      }
    } catch (error) {
      console.error('Error buscando usuarios:', error)
    } finally {
      setIsSearching(false)
    }
  }, [onResultsChange])

  const handleInputChange = useCallback((e) => {
    const newQuery = e.target.value
    setQuery(newQuery)
    
    // Limpiar timeout anterior
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    // Debounce la búsqueda
    timeoutRef.current = setTimeout(() => {
      handleSearch(newQuery)
    }, 300)
  }, [handleSearch])

  // Limpiar timeout al desmontar el componente
  const cleanup = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  // Ejecutar cleanup cuando el componente se desmonte
  useEffect(() => {
    return cleanup
  }, [cleanup])

  const clearSearch = useCallback(() => {
    setQuery('')
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    handleSearch('')
  }, [handleSearch])

  return (
    <div className="mb-6">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Buscar usuarios por nombre o email..."
          className="w-full px-4 py-2 pl-10 pr-10 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        />
        
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {isSearching ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
          ) : (
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </div>

        {query && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      
      {query && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {isSearching ? 'Buscando...' : `Resultados para: "${query}"`}
        </p>
      )}
      
      {!query && !isSearching && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Mostrando todos los usuarios
        </p>
      )}
    </div>
  )
}