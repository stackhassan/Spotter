"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { LocationAutocomplete } from "@/components/LocationAutocomplete"

export function FlightSearchForm({ className }: { className?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [origin, setOrigin] = React.useState(searchParams.get("origin") || "")
  const [destination, setDestination] = React.useState(searchParams.get("destination") || "")
  const [departureDate, setDepartureDate] = React.useState(
    searchParams.get("departureDate") || format(new Date(), "yyyy-MM-dd")
  )
  const [returnDate, setReturnDate] = React.useState(searchParams.get("returnDate") || "")
  const [passengers, setPassengers] = React.useState(searchParams.get("adults") || "1")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (origin) params.set("origin", origin)
    if (destination) params.set("destination", destination)
    if (departureDate) params.set("departureDate", departureDate)
    if (returnDate) params.set("returnDate", returnDate)
    if (passengers) params.set("adults", passengers)

    router.push(`/flights?${params.toString()}`)
  }

  return (
    <Card className={cn("w-full max-w-4xl mx-auto border-2 border-orange-200 shadow-2xl bg-white/95 backdrop-blur-xl transition-all duration-300 hover:shadow-orange-300/30 hover:border-orange-300", className)}>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          <div className="md:col-span-3 space-y-2 group">
            <Label htmlFor="origin" className="text-sm font-bold text-slate-800 group-focus-within:text-orange-600 transition-colors">
              From
            </Label>
            <LocationAutocomplete
              value={origin}
              onChange={setOrigin}
              placeholder="Origin (e.g. JFK)"
            />
          </div>

          <div className="md:col-span-3 space-y-2 group">
            <Label htmlFor="destination" className="text-sm font-bold text-slate-800 group-focus-within:text-pink-600 transition-colors">
              To
            </Label>
            <LocationAutocomplete
              value={destination}
              onChange={setDestination}
              placeholder="Destination (e.g. LHR)"
            />
          </div>

          <div className="md:col-span-2 space-y-2 group">
            <Label htmlFor="departureDate" className="text-sm font-bold text-slate-800 group-focus-within:text-orange-600 transition-colors">
              Departure
            </Label>
            <div className="relative">
              <Input
                type="date"
                id="departureDate"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full transition-all border-2 border-slate-200 hover:border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                required
              />
            </div>
          </div>

          <div className="md:col-span-1 space-y-2 group">
            <Label htmlFor="returnDate" className="text-sm font-bold text-slate-800 group-focus-within:text-pink-600 transition-colors">
              Return <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </Label>
            <Input
              type="date"
              id="returnDate"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full transition-all border-2 border-slate-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
            />
          </div>

          <div className="md:col-span-1 space-y-2 group">
            <Label htmlFor="passengers" className="text-sm font-bold text-slate-800 group-focus-within:text-rose-600 transition-colors">
              Adults
            </Label>
            <Input
              type="number"
              id="passengers"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              min={1}
              className="w-full transition-all border-2 border-slate-200 hover:border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
            />
          </div>

          <div className="md:col-span-2">
            <button 
              type="submit" 
              className="w-full h-14 bg-gradient-to-r from-[#FF7A18] to-[#FF2D7A] text-white font-bold text-base md:text-lg rounded-[18px] shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.03] hover:brightness-110 border-0 cursor-pointer flex items-center justify-center font-sans"
              style={{ fontFamily: 'system-ui, -apple-system, "Inter", "Poppins", sans-serif' }}
            >
              Search Flight
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
