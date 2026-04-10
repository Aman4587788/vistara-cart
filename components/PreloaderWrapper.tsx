"use client"

import { useState, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import Preloader from "@/components/ui/preloader"

export default function PreloaderWrapper() {
  const [showPreloader, setShowPreloader] = useState(true)

  const handleComplete = useCallback(() => {
    setShowPreloader(false)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {showPreloader && <Preloader onComplete={handleComplete} />}
    </AnimatePresence>
  )
}
