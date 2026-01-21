import { format } from "date-fns"
import { Plane, Clock, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface FlightSegment {
    from: string
    to: string
    departure: string
    arrival: string
    carrier: string
    duration: string
}

export interface Flight {
    price: string
    currency: string
    stops: number
    duration_minutes: number
    segments: FlightSegment[]
}

interface FlightCardProps {
    flight: Flight
}

function formatDuration(minutes: number) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return `${h}h ${m}m`
}

export function FlightCard({ flight }: FlightCardProps) {
    const firstSegment = flight.segments[0]
    const lastSegment = flight.segments[flight.segments.length - 1]

    // Basic airline code mapping (mock) or just display code
    const airline = firstSegment.carrier

    return (
        <Card className="hover:shadow-lg hover:border-orange-400/50 transition-all duration-300 group cursor-pointer border-2 hover:scale-[1.02]">
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex-1 space-y-4 w-full">
                        <div className="flex items-center justify-between md:justify-start md:space-x-10">
                            <div className="text-center md:text-left space-y-1">
                                <div className="text-3xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                                    {format(new Date(firstSegment.departure), "HH:mm")}
                                </div>
                                <div className="text-sm font-medium text-muted-foreground">{firstSegment.from}</div>
                            </div>

                            <div className="flex flex-col items-center px-4 flex-1 md:flex-none">
                                <div className="text-xs font-semibold text-muted-foreground mb-2 bg-slate-100 px-2 py-1 rounded-full">
                                    {formatDuration(flight.duration_minutes)}
                                </div>
                                <div className="relative w-full md:w-40 h-[3px] bg-gradient-to-r from-orange-300 via-pink-400 to-rose-400 flex items-center justify-center rounded-full">
                                    <div className="absolute inset-0 bg-orange-200/30 blur-sm"></div>
                                    <Plane className="h-5 w-5 absolute -top-2.5 rotate-90 text-orange-600 animate-pulse" />
                                </div>
                                <div className="text-xs font-medium text-muted-foreground mt-2">
                                    {flight.stops === 0 ? (
                                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                            Direct
                                        </Badge>
                                    ) : (
                                        <span className="text-orange-600">{flight.stops} stop{flight.stops > 1 ? "s" : ""}</span>
                                    )}
                                </div>
                            </div>

                            <div className="text-center md:text-right space-y-1">
                                <div className="text-3xl font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                                    {format(new Date(lastSegment.arrival), "HH:mm")}
                                </div>
                                <div className="text-sm font-medium text-muted-foreground">{lastSegment.to}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-sm pt-2 border-t border-slate-100">
                            <Badge variant="outline" className="font-semibold bg-orange-50 text-orange-700 border-orange-200">
                                {airline}
                            </Badge>
                            <span className="text-muted-foreground font-medium">
                                {format(new Date(firstSegment.departure), "EEE, MMM d")}
                            </span>
                            {flight.segments.length > 1 && (
                                <span className="text-xs text-muted-foreground">
                                    {flight.segments.length} segment{flight.segments.length > 1 ? "s" : ""}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 flex flex-row md:flex-col items-center justify-between w-full md:w-auto min-w-[140px] gap-4">
                        <div className="space-y-1">
                            <div className="text-xs text-muted-foreground font-medium">Total Price</div>
                            <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: flight.currency }).format(parseFloat(flight.price))}
                            </div>
                        </div>
                        <button className="bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white hover:from-orange-600 hover:via-pink-600 hover:to-rose-600 h-11 px-6 py-2 rounded-lg w-full md:w-auto text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                            Select Flight
                        </button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
