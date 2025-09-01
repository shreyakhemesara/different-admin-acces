'use client'
import { useRouter } from "next/navigation"
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

const MainAdminPrivate = ({ children }) => {
  const { mainAdminAuth } = useSelector((state) => state.admin)
  const router = useRouter()

  useEffect(() => {
    if (!mainAdminAuth) {
      router.push("/") // redirect if not authenticated
    }
  }, [mainAdminAuth, router])

  if (!mainAdminAuth) return null
  
  return <>{children}</>
}

export default MainAdminPrivate
