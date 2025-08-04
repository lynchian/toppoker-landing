"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"

export function WaitlistForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    agreedToTerms: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required."
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address."
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = "You must agree to the Terms of Use and Privacy Policy."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitMessage(null)

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // In a real application, you would send formData to your backend here
      console.log("Form submitted:", formData)

      setSubmitMessage({ type: "success", text: "Thank you for joining the waitlist! We'll be in touch soon." })
      setFormData({ name: "", email: "", agreedToTerms: false }) // Clear form
    } catch (error) {
      console.error("Submission error:", error)
      setSubmitMessage({ type: "error", text: "There was an error submitting your request. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl max-w-md w-full space-y-6">
      <h2 className="text-2xl font-bold text-white text-center">Get Early Access</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="w-full bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:ring-blue-500"
            disabled={isSubmitting}
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <Input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:ring-blue-500"
            disabled={isSubmitting}
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Checkbox
            id="terms"
            checked={formData.agreedToTerms}
            onCheckedChange={(checked) => handleInputChange("agreedToTerms", checked as boolean)}
            className="border-gray-400 data-[state=checked]:bg-blue-500"
            disabled={isSubmitting}
          />
          <label htmlFor="terms">
            By joining, you agree to our{" "}
            <Link href="/privacy-policy" className="underline hover:text-white" prefetch={false}>
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms-of-use" className="underline hover:text-white" prefetch={false}>
              Terms of Use
            </Link>
            .
          </label>
        </div>
        {errors.agreedToTerms && <p className="text-red-400 text-sm mt-1">{errors.agreedToTerms}</p>}
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Joining...</span>
            </div>
          ) : (
            "Join the Waitlist"
          )}
        </Button>
      </form>
      {submitMessage && (
        <p className={`text-center text-sm ${submitMessage.type === "success" ? "text-green-400" : "text-red-400"}`}>
          {submitMessage.text}
        </p>
      )}
    </div>
  )
}
