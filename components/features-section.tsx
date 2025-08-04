"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, DollarSign, Shield, Users } from "lucide-react"
import Image from "next/image"

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-20 bg-black text-white">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Powerful Features</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Brain className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI-Powered Coaching</h3>
              <p className="text-gray-400 text-center">
                Get real-time insights and personalized coaching from our advanced AI.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <DollarSign className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Lowest Rake</h3>
              <p className="text-gray-400 text-center">Maximize your winnings with the lowest rake in the industry.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Shield className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Certified Fair Play</h3>
              <p className="text-gray-400 text-center">
                Our games are rigorously tested and certified for fairness by independent auditors.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Users className="h-12 w-12 text-red-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Vibrant Community</h3>
              <p className="text-gray-400 text-center">Connect with serious players and grow your network.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Image
                src="/placeholder.svg?height=48&width=48"
                alt="Poker Chips Icon"
                width={48}
                height={48}
                className="mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">High Action Tables</h3>
              <p className="text-gray-400 text-center">Always find a game with high stakes and intense action.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="flex flex-col items-center p-6">
              <Image
                src="/placeholder.svg?height=48&width=48"
                alt="Secure Lock Icon"
                width={48}
                height={48}
                className="mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
              <p className="text-gray-400 text-center">Play with peace of mind on our secure and reliable platform.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
