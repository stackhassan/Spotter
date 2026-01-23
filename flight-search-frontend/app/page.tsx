import { Suspense } from "react";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { Plane, Zap, DollarSign, Filter } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative flex flex-col justify-center items-center overflow-x-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      {/* Vibrant Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-rose-400/30 to-orange-400/30 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-pink-300/20 to-orange-300/20 rounded-full blur-3xl" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-20 w-2 h-2 bg-orange-500 rounded-full animate-ping" />
        <div className="absolute top-40 right-32 w-3 h-3 bg-pink-500 rounded-full animate-ping delay-700" />
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-rose-500 rounded-full animate-ping delay-1000" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center space-y-8 text-center">
        <div className="space-y-6 max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="flex items-center justify-center space-x-3 mb-6 group">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Plane className="h-8 w-8 text-white group-hover:rotate-12 transition-transform" />
            </div>
            <span className="text-3xl font-black tracking-tight bg-gradient-to-r from-orange-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
              SkySearch
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            <span className="text-slate-800">Explore the World,</span>
            <br />
            <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-rose-600 bg-clip-text text-transparent animate-gradient">
              One Flight at a Time.
            </span>
          </h1>
          <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
            Find the best deals on flights to your dream destinations. Compare prices, comfort, and convenience all in one place.
          </p>
        </div>

        <Suspense fallback={
          <div className="h-[400px] w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-3xl animate-pulse border-2 border-orange-200 shadow-2xl" />
        }>
          <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            <FlightSearchForm className="w-full shadow-2xl" />
          </div>
        </Suspense>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-20 text-left animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
          <div className="group bg-white/90 backdrop-blur-xl p-8 rounded-3xl border-2 border-orange-200 hover:border-orange-400 shadow-lg hover:shadow-2xl hover:shadow-orange-200/50 hover:scale-105 transition-all duration-300">
            <div className="mb-4 p-4 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-md">
              <Zap className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-black text-xl mb-3 text-slate-800">Lightning Fast</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Get instant results from hundreds of airlines worldwide. No waiting, no delays.
            </p>
          </div>
          <div className="group bg-white/90 backdrop-blur-xl p-8 rounded-3xl border-2 border-pink-200 hover:border-pink-400 shadow-lg hover:shadow-2xl hover:shadow-pink-200/50 hover:scale-105 transition-all duration-300">
            <div className="mb-4 p-4 bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-md">
              <DollarSign className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-black text-xl mb-3 text-slate-800">Best Prices</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Real-time price tracking ensures you always get the best deals available.
            </p>
          </div>
          <div className="group bg-white/90 backdrop-blur-xl p-8 rounded-3xl border-2 border-rose-200 hover:border-rose-400 shadow-lg hover:shadow-2xl hover:shadow-rose-200/50 hover:scale-105 transition-all duration-300">
            <div className="mb-4 p-4 bg-gradient-to-br from-rose-400 to-rose-500 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-md">
              <Filter className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-black text-xl mb-3 text-slate-800">Smart Filters</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Easily find non-stop flights, preferred airlines, and budget-friendly options.
            </p>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-6 text-center w-full z-10 text-slate-500 text-sm font-medium">
        <p className="opacity-70">Built for Amadeus Flight Search Assessment</p>
      </footer>
    </div>
  );
}
