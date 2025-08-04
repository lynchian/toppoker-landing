"use client"

import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Clock, TrendingUp } from "lucide-react"

export function WhyPlaySection() {
  return (
    <section id="why-play" className="w-full py-20 bg-gray-950 text-white">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-12">Why Play on ZipPoker?</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Clock className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instant Withdrawals</h3>
              <p className="text-gray-400 text-center">Get your winnings in under 5 minutes, every time.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <DollarSign className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">2% Rake Only</h3>
              <p className="text-gray-400 text-center">Enjoy the industry's lowest rake, maximizing your profits.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <TrendingUp className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">High Action Games</h3>
              <p className="text-gray-400 text-center">
                Experience 24/7 action with a wide variety of games and stakes.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
