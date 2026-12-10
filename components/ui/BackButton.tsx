"use client"

import { Button } from "./Button"

export function BackButton() {
  return (
    <Button
      variant="ghost"
      className="mb-8"
      onClick={() => window.history.back()}
    >
      ← Back
    </Button>
  )
}
