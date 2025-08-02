"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Calculator, Percent, Sparkles, TrendingDown } from "lucide-react"

export default function DiscountCalculatorApp() {
  // Standard Calculator State
  const [originalPrice, setOriginalPrice] = useState("")
  const [discountPercent, setDiscountPercent] = useState("")
  const [standardResults, setStandardResults] = useState({
    discountAmount: 0,
    finalPrice: 0,
    savings: 0,
  })

  // Reverse Calculator State
  const [netAmount, setNetAmount] = useState("")
  const [discountGiven, setDiscountGiven] = useState("")
  const [finalAmount, setFinalAmount] = useState("")
  const [reverseResults, setReverseResults] = useState({
    discountPercentage: 0,
    calculatedFinal: 0,
    isValid: true,
  })

  // Animation states
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const calculateStandardDiscount = async () => {
    setIsCalculating(true)
    setShowResults(false)

    // Simulate calculation delay for animation
    await new Promise((resolve) => setTimeout(resolve, 500))

    const price = Number.parseFloat(originalPrice) || 0
    const percent = Number.parseFloat(discountPercent) || 0

    const discountAmount = (price * percent) / 100
    const finalPrice = price - discountAmount

    setStandardResults({
      discountAmount: discountAmount,
      finalPrice: finalPrice,
      savings: discountAmount,
    })

    setIsCalculating(false)
    setShowResults(true)
  }

  const calculateReverseDiscount = async () => {
    setIsCalculating(true)
    setShowResults(false)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const net = Number.parseFloat(netAmount) || 0
    const discount = Number.parseFloat(discountGiven) || 0
    const final = Number.parseFloat(finalAmount) || 0

    const calculatedFinal = net - discount
    const discountPercentage = net > 0 ? (discount / net) * 100 : 0
    const isValid = Math.abs(calculatedFinal - final) < 0.01 || final === 0

    setReverseResults({
      discountPercentage: discountPercentage,
      calculatedFinal: calculatedFinal,
      isValid: isValid,
    })

    setIsCalculating(false)
    setShowResults(true)
  }

  const clearStandard = () => {
    setOriginalPrice("")
    setDiscountPercent("")
    setStandardResults({ discountAmount: 0, finalPrice: 0, savings: 0 })
    setShowResults(false)
  }

  const clearReverse = () => {
    setNetAmount("")
    setDiscountGiven("")
    setFinalAmount("")
    setReverseResults({ discountPercentage: 0, calculatedFinal: 0, isValid: true })
    setShowResults(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-violet-500/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-3xl"></div>
            <div className="relative">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">
                Discount Calculator
              </h1>
              <p className="text-purple-300/80 text-lg font-light tracking-wide">
                Calculate discounts with <span className="text-pink-400 font-semibold">style</span> and{" "}
                <span className="text-blue-400 font-semibold">precision</span>
              </p>
            </div>
          </div>

          <Tabs defaultValue="standard" className="w-full">
            <TabsList className="grid grid-cols-2 mb-8 bg-black/20 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-2 w-full h-full">
              <TabsTrigger
                value="standard"
                className="flex data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600/50 data-[state=active]:to-blue-600/50 data-[state=active]:text-white text-purple-300 rounded-xl transition-all duration-300 hover:bg-purple-500/20 my-0 mx-3 px-0 py-0 gap-3 items-center flex-row text-center"
              >
                <Calculator className="w-5 h-5" />
                <span className="font-medium">Standard Calculator</span>
              </TabsTrigger>
              <TabsTrigger
                value="reverse"
                className="flex items-center gap-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600/50 data-[state=active]:to-blue-600/50 data-[state=active]:text-white text-purple-300 rounded-xl transition-all duration-300 hover:bg-purple-500/20"
              >
                <Percent className="w-5 h-5" />
                <span className="font-medium">Find Discount %</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="standard" className="space-y-6">
              <Card className="bg-black/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                    Standard Discount Calculator
                  </CardTitle>
                  <CardDescription className="text-purple-300/70 text-base">
                    Enter the original price and discount percentage to calculate the final price
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <Label
                          htmlFor="originalPrice"
                          className="text-purple-300 font-medium text-sm uppercase tracking-wider"
                        >
                          Original Price (₹)
                        </Label>
                        <Input
                          id="originalPrice"
                          type="number"
                          placeholder="Enter original price"
                          value={originalPrice}
                          onChange={(e) => setOriginalPrice(e.target.value)}
                          className="text-xl bg-black/40 border-purple-500/30 text-white placeholder-purple-400/50 rounded-xl h-14 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label
                          htmlFor="discountPercent"
                          className="text-purple-300 font-medium text-sm uppercase tracking-wider"
                        >
                          Discount Percentage (%)
                        </Label>
                        <Input
                          id="discountPercent"
                          type="number"
                          placeholder="Enter discount percentage"
                          value={discountPercent}
                          onChange={(e) => setDiscountPercent(e.target.value)}
                          className="text-xl bg-black/40 border-purple-500/30 text-white placeholder-purple-400/50 rounded-xl h-14 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
                        />
                      </div>
                      <div className="flex gap-4 pt-4">
                        <Button
                          onClick={calculateStandardDiscount}
                          disabled={isCalculating}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50"
                        >
                          {isCalculating ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Calculating...
                            </div>
                          ) : (
                            "Calculate"
                          )}
                        </Button>
                        <Button
                          onClick={clearStandard}
                          variant="outline"
                          className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:text-white rounded-xl px-6 transition-all duration-300 bg-transparent"
                        >
                          Clear
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div
                        className={`bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl p-6 transition-all duration-500 ${showResults ? "opacity-100 scale-100" : "opacity-50 scale-95"}`}
                      >
                        <h3 className="font-bold text-green-300 mb-6 flex items-center gap-2 text-lg">
                          <TrendingDown className="w-5 h-5" />
                          Results
                        </h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                            <span className="text-green-200">Discount Amount:</span>
                            <span className="font-bold text-green-300 text-xl">
                              ₹{standardResults.discountAmount.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                            <span className="text-green-200">Final Price:</span>
                            <span className="font-bold text-green-300 text-xl">
                              ₹{standardResults.finalPrice.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                            <span className="text-green-200">You Save:</span>
                            <span className="font-bold text-green-300 text-xl">
                              ₹{standardResults.savings.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reverse" className="space-y-6">
              <Card className="bg-black/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                    <Percent className="w-6 h-6 text-purple-400" />
                    Find Discount Percentage
                  </CardTitle>
                  <CardDescription className="text-purple-300/70 text-base">
                    Enter the net amount, discount given, and final amount to find the discount percentage
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <Label
                          htmlFor="netAmount"
                          className="text-purple-300 font-medium text-sm uppercase tracking-wider"
                        >
                          Net Amount (₹)
                        </Label>
                        <Input
                          id="netAmount"
                          type="number"
                          placeholder="Enter net amount"
                          value={netAmount}
                          onChange={(e) => setNetAmount(e.target.value)}
                          className="text-xl bg-black/40 border-purple-500/30 text-white placeholder-purple-400/50 rounded-xl h-14 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label
                          htmlFor="discountGiven"
                          className="text-purple-300 font-medium text-sm uppercase tracking-wider"
                        >
                          Discount Given (₹)
                        </Label>
                        <Input
                          id="discountGiven"
                          type="number"
                          placeholder="Enter discount amount"
                          value={discountGiven}
                          onChange={(e) => setDiscountGiven(e.target.value)}
                          className="text-xl bg-black/40 border-purple-500/30 text-white placeholder-purple-400/50 rounded-xl h-14 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label
                          htmlFor="finalAmount"
                          className="text-purple-300 font-medium text-sm uppercase tracking-wider"
                        >
                          Final Amount (₹) - Optional
                        </Label>
                        <Input
                          id="finalAmount"
                          type="number"
                          placeholder="Enter final amount to verify"
                          value={finalAmount}
                          onChange={(e) => setFinalAmount(e.target.value)}
                          className="text-xl bg-black/40 border-purple-500/30 text-white placeholder-purple-400/50 rounded-xl h-14 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
                        />
                      </div>
                      <div className="flex gap-4 pt-4">
                        <Button
                          onClick={calculateReverseDiscount}
                          disabled={isCalculating}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50"
                        >
                          {isCalculating ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Calculating...
                            </div>
                          ) : (
                            "Calculate"
                          )}
                        </Button>
                        <Button
                          onClick={clearReverse}
                          variant="outline"
                          className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:text-white rounded-xl px-6 transition-all duration-300 bg-transparent"
                        >
                          Clear
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div
                        className={`border rounded-2xl p-6 backdrop-blur-sm transition-all duration-500 ${
                          reverseResults.isValid
                            ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30"
                            : "bg-gradient-to-br from-red-500/20 to-pink-500/20 border-red-400/30"
                        } ${showResults ? "opacity-100 scale-100" : "opacity-50 scale-95"}`}
                      >
                        <h3
                          className={`font-bold mb-6 flex items-center gap-2 text-lg ${
                            reverseResults.isValid ? "text-green-300" : "text-red-300"
                          }`}
                        >
                          <Percent className="w-5 h-5" />
                          Results
                        </h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                            <span className={reverseResults.isValid ? "text-green-200" : "text-red-200"}>
                              Discount Percentage:
                            </span>
                            <span
                              className={`font-bold text-xl ${
                                reverseResults.isValid ? "text-green-300" : "text-red-300"
                              }`}
                            >
                              {reverseResults.discountPercentage.toFixed(2)}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-black/20 rounded-xl">
                            <span className={reverseResults.isValid ? "text-green-200" : "text-red-200"}>
                              Calculated Final:
                            </span>
                            <span
                              className={`font-bold text-xl ${
                                reverseResults.isValid ? "text-green-300" : "text-red-300"
                              }`}
                            >
                              ₹{reverseResults.calculatedFinal.toFixed(2)}
                            </span>
                          </div>
                          {!reverseResults.isValid && finalAmount && (
                            <div className="mt-4 p-4 bg-red-500/20 rounded-xl text-red-300 text-sm border border-red-400/30">
                              ⚠️ The final amount you entered doesn't match the calculated value
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-6 transition-all duration-300">
                        <h4 className="font-bold text-blue-300 mb-3 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          Example:
                        </h4>
                        <p className="text-blue-200 text-sm leading-relaxed">
                          <span className="text-purple-300 font-semibold">Net Amount:</span> ₹20,
                          <span className="text-purple-300 font-semibold"> Discount:</span> ₹5,
                          <span className="text-purple-300 font-semibold"> Final:</span> ₹15
                          <br />
                          <span className="text-green-300 font-bold">Result:</span> 25% discount
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <style jsx global>{`
  [data-radix-popper-content-wrapper] {
    display: none !important;
  }
  .v0-watermark,
  [class*="watermark"],
  [data-testid*="watermark"] {
    display: none !important;
  }
`}</style>
    </div>
  )
}
