'use client'

import { useRouter } from "next/navigation"  // ✅ use next/navigation in App Router
import React, { useEffect } from 'react'
import { useSelector } from "react-redux"

const ProductPrivate = ({ children }) => {
  const { userAuth, role } = useSelector((state) => state.login)
  const router = useRouter()

  useEffect(() => {
    if (!userAuth) {
      router.push("/") // redirect to home if not authenticated
    }
  }, [userAuth, router])

  if (!userAuth) return null  // prevent flashing

  return <>{children}</>
}

export default ProductPrivate
