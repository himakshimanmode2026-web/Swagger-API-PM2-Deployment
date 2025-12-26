"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { AuthForm } from "@/components/auth-form"
import { Card } from "@/components/ui/card"

export default function SignupPage() {
  const [error, setError] = useState("")
  const { signup } = useAuth()
  const router = useRouter()

  const handleSignup = ({ name, email, password }: { name?: string; email: string; password: string }) => {
    if (!name) {
      setError("Name is required")
      return
    }
    const success = signup(name, email, password)
    if (success) {
      router.push("/dashboard")
    } else {
      setError("Failed to create account")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create account</h1>
          <p className="text-muted-foreground">Get started with your free account</p>
        </div>

        <AuthForm type="signup" onSubmit={handleSignup} error={error} />
      </Card>
    </div>
  )
}
