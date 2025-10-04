import Link from "next/link"
import { AuthForm } from "@/components/auth-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="register" />
        <p className="text-center text-sm text-muted-foreground">
          {"Already have an account? "}
          <Link href="/login" className="text-foreground hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
