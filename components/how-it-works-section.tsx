"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Download, Play } from "lucide-react"

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full py-20 bg-gray-950 text-white">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">How It Works</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Download className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">1. Join the Waitlist</h3>
              <p className="text-gray-400 text-center">Sign up for early access to our exclusive poker room.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Play className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">2. Get Early Access</h3>
              <p className="text-gray-400 text-center">
                Receive an invitation to download and play before anyone else.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <CheckCircle className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">3. Start Winning</h3>
              <p className="text-gray-400 text-center">
                Dive into high-action games and leverage our AI coach to win more.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
