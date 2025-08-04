"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Shield, Users } from "lucide-react"

export function ValuePropsSection() {
  return (
    <section id="value-props" className="w-full py-20 bg-gray-950 text-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lowest Rake</CardTitle>
              <DollarSign className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2% Flat</div>
              <p className="text-xs text-gray-400">Industry-leading low rake ensures more winnings for you.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fair Play</CardTitle>
              <Shield className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">RNG Certified</div>
              <p className="text-xs text-gray-400">Our games are certified fair by independent auditors.</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Community</CardTitle>
              <Users className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1000+ Players</div>
              <p className="text-xs text-gray-400">Join a thriving community of serious poker enthusiasts.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
