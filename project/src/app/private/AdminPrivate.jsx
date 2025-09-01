'use client'
import { useRouter } from "next/navigation"
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

const AdminPrivate = ({ children }) => {
  const { AdminAuth } = useSelector((state) => state.admin)
  const router = useRouter()

  useEffect(() => {
    if (!AdminAuth) {
      router.push("/") // redirect if not authenticated
    }
  }, [AdminAuth, router])

  if (!AdminAuth) return null // avoid flashing

  return <>{children}</>
}

export default AdminPrivate
