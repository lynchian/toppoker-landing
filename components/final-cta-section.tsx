"use client"

import React from "react"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Award, CheckCircle } from "lucide-react"
import { addWaitlistEntry } from "@/app/actions"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { SuccessModal } from "./success-modal"
import { useState } from "react"

interface FinalCtaSectionProps {
  onSuccess: () => void
}

export function FinalCtaSection({ onSuccess }: FinalCtaSectionProps) {
  const [state, formAction, isPending] = useActionState(addWaitlistEntry, {
    message: null,
    success: false,
  })
  const [isModalOpen, setIsModalOpen] = useState(false)

  React.useEffect(() => {
    if (state.success) {
      onSuccess()
      setIsModalOpen(true)
    }
  }, [state.success, onSuccess])

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          {/* Header */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold">
              Ready to{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
                Win More?
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Join 1000+ players already on the waitlist. Get early access and start your winning journey with ZipPoker.
            </p>
          </div>

          {/* Simplified Form with Box */}
          <div className="max-w-md mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="text-center space-y-3">
                  <h3 className="text-xl md:text-2xl font-semibold text-white">Get Early Access</h3>

                  {/* Both Benefits */}
                  <div className="flex flex-wrap justify-center gap-2">
                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Priority Access
                    </Badge>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                      <Award className="w-3 h-3 mr-1" />
                      Lifetime Free AI Coach
                    </Badge>
                  </div>
                </div>

                <form action={formAction} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      placeholder="Full Name"
                      name="name"
                      className="w-full h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500/20"
                      disabled={isPending}
                      required
                    />
                    {state?.message && !state.success && state.message.includes("Name") && (
                      <p className="text-red-400 text-sm mt-1">{state.message}</p>
                    )}
                  </div>

                  <div>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      name="email"
                      className="w-full h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500/20"
                      disabled={isPending}
                      required
                    />
                    {state?.message && !state.success && state.message.includes("email") && (
                      <p className="text-red-400 text-sm mt-1">{state.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPending ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                        <span>Joining...</span>
                      </div>
                    ) : (
                      "Join the Waitlist"
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="p-0 border-none bg-transparent">
          <SuccessModal onClose={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </section>
  )
}
