"use client"

export function AICoachSection() {
  return (
    <section className="ai-coach py-16 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Your{" "}
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
                  Unfair Advantage
                </span>
              </h2>

              <ul className="mt-12 space-y-4 text-lg md:text-xl text-gray-300 leading-relaxed">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  Identifies your unique playing style and costly leaks.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  Delivers objective, data-backed advice to fix them.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  Turns your weaknesses into a winning strategy.
                </li>
              </ul>
            </div>
          </div>

          {/* AI Dashboard Mockup */}
          <div>
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-6 shadow-2xl">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <h4 className="text-xl font-semibold text-white">Personalized Poker Coach</h4>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="text-emerald-400 text-sm font-medium">Live</span>
                  </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                    <div className="text-blue-400 text-sm font-medium mb-1">VPIP</div>
                    <div className="text-white text-2xl font-bold">24.5%</div>
                    <div className="text-gray-400 text-xs">Optimal</div>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                    <div className="text-purple-400 text-sm font-medium mb-1">PFR</div>
                    <div className="text-white text-2xl font-bold">18.2%</div>
                    <div className="text-gray-400 text-xs">Good</div>
                  </div>
                </div>

                {/* Performance Graph */}
                <div className="bg-white/5 rounded-xl p-4 mb-6">
                  <h5 className="text-white font-semibold mb-3">Win Rate</h5>
                  <div className="h-20 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-lg flex items-end justify-between px-2 py-2">
                    {[40, 65, 45, 80, 70, 90, 85].map((height, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-t from-emerald-500 to-blue-500 rounded-sm w-6"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Key Leaks */}
                <div className="space-y-3">
                  <h5 className="text-white font-semibold">Leaks Found</h5>
                  <div className="space-y-2">
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                      <div className="text-red-400 text-sm font-medium mb-1">Fix This</div>
                      <div className="text-gray-300 text-sm">Over-calling rivers</div>
                    </div>
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                      <div className="text-yellow-400 text-sm font-medium mb-1">Opportunity</div>
                      <div className="text-gray-300 text-sm">More button 3-bets</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-emerald-500/20 rounded-3xl blur-xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
