"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Calculator, DollarSign, Percent, Calendar } from "lucide-react"

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(750000)
  const [downPayment, setDownPayment] = useState(150000)
  const [interestRate, setInterestRate] = useState(6.5)
  const [loanTerm, setLoanTerm] = useState(30)
  const [monthlyPayment, setMonthlyPayment] = useState(0)

  const calculatePayment = () => {
    const principal = homePrice - downPayment
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / numberOfPayments)
    } else {
      const payment =
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
      setMonthlyPayment(payment)
    }
  }

  const downPaymentPercentage = (downPayment / homePrice) * 100

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calculator className="h-6 w-6 text-sky-500" />
          <span>Mortgage Calculator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Home Price */}
        <div className="space-y-2">
          <Label htmlFor="homePrice" className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span>Home Price</span>
          </Label>
          <Input
            id="homePrice"
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(Number(e.target.value))}
            className="text-lg"
          />
        </div>

        {/* Down Payment */}
        <div className="space-y-4">
          <Label className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span>
              Down Payment: ${downPayment.toLocaleString()} ({downPaymentPercentage.toFixed(1)}%)
            </span>
          </Label>
          <Slider
            value={[downPayment]}
            onValueChange={(value) => setDownPayment(value[0])}
            max={homePrice * 0.5}
            min={homePrice * 0.05}
            step={5000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>5% (${(homePrice * 0.05).toLocaleString()})</span>
            <span>50% (${(homePrice * 0.5).toLocaleString()})</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="space-y-2">
          <Label htmlFor="interestRate" className="flex items-center space-x-2">
            <Percent className="h-4 w-4" />
            <span>Interest Rate (%)</span>
          </Label>
          <Input
            id="interestRate"
            type="number"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="text-lg"
          />
        </div>

        {/* Loan Term */}
        <div className="space-y-2">
          <Label htmlFor="loanTerm" className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Loan Term (years)</span>
          </Label>
          <Input
            id="loanTerm"
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="text-lg"
          />
        </div>

        {/* Calculate Button */}
        <Button onClick={calculatePayment} className="w-full" size="lg">
          Calculate Monthly Payment
        </Button>

        {/* Results */}
        {monthlyPayment > 0 && (
          <div className="bg-sky-50 p-6 rounded-lg space-y-4">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Estimated Monthly Payment</div>
              <div className="text-3xl font-bold text-sky-500">
                ${monthlyPayment.toLocaleString("en-US", { maximumFractionDigits: 0 })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-gray-600">Principal & Interest</div>
                <div className="font-semibold">
                  ${monthlyPayment.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-gray-600">Loan Amount</div>
                <div className="font-semibold">${(homePrice - downPayment).toLocaleString()}</div>
              </div>
            </div>

            <div className="text-xs text-gray-500 text-center">
              *This calculation does not include taxes, insurance, or HOA fees
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
