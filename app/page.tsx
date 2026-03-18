"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Menu, X, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-light relative overflow-hidden">
      {/* EFFECT: Subtle Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* NAVBAR */}
      <nav className="relative z-50 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-xl text-brand-deep">
          <Sparkles className="text-brand-cyan h-6 w-6" />
          <span>PersonaPro Lite</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-slate">
          <Link href="#features" className="hover:text-brand-cyan transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-brand-cyan transition-colors">Pricing</Link>
          <Link href="/login">
            <Button className="bg-brand-deep hover:bg-brand-deep/90 text-white rounded-full px-6">
              Login
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden z-50 text-brand-deep" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white/95 backdrop-blur-lg shadow-lg p-6 flex flex-col gap-6 text-center animate-in slide-in-from-top duration-300">
            <Link href="#features" className="text-lg font-medium">Features</Link>
            <Link href="#pricing" className="text-lg font-medium">Pricing</Link>
            <Link href="/login">
              <Button className="bg-brand-cyan text-white w-full rounded-full">Login / Sign Up</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <main className="relative z-10 px-6 pt-12 pb-24 lg:pt-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight gradient-text leading-tight">
            Grow your LinkedIn <br /> on Autopilot.
          </h1>

          <p className="text-lg md:text-xl text-brand-slate max-w-2xl mx-auto opacity-80">
            Generate authentic, human-like posts and optimize your profile in 60 seconds. No robotic AI, just real growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <Button 
                size="lg" 
                className="bg-brand-cyan hover:bg-brand-cyan/90 text-white text-lg px-8 py-6 rounded-full shadow-[0_10px_30px_-10px_rgba(6,182,212,0.5)] transition-all hover:scale-105"
              >
                Start 7-Day Free Trial <Zap className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* FEATURES GRID */}
          <div id="features" className="mt-24 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
            <div className="bg-white/60 backdrop-blur-sm border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="h-10 w-10 bg-brand-deep/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="text-brand-deep" />
              </div>
              <h3 className="font-bold text-lg mb-2">Humanizer Mode</h3>
              <p className="text-sm text-gray-600">Removes robotic AI tone to make your posts sound authentic and engaging.</p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="h-10 w-10 bg-brand-cyan/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-brand-cyan" />
              </div>
              <h3 className="font-bold text-lg mb-2">Instant Variations</h3>
              <p className="text-sm text-gray-600">Get 3 unique post variations instantly. A/B test your content easily.</p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Profile Optimization</h3>
              <p className="text-sm text-gray-600">Turn your boring profile into a conversion machine with keyword analysis.</p>
            </div>
          </div>

          {/* PRICING SECTION */}
          <div id="pricing" className="mt-24 max-w-xl mx-auto">
             <h2 className="text-3xl font-bold mb-8 text-brand-deep">Simple Pricing</h2>
             <div className="bg-white border border-brand-deep/10 rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-brand-deep text-white p-4 text-sm font-medium">
                  MOST POPULAR
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-end mb-4">
                    <h3 className="text-2xl font-bold">Pro Plan</h3>
                    <span className="text-3xl font-extrabold text-brand-deep">₹800<span className="text-sm font-normal text-gray-500">/mo</span></span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6">Includes 7-day free trial. Cancel anytime.</p>
                  <ul className="space-y-3 text-sm mb-8">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-cyan" /> Unlimited Post Generation</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-cyan" /> Profile Optimization</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-cyan" /> Access to "Humanizer" Tone</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-cyan" /> Post History & Saved Drafts</li>
                  </ul>
                  <Link href="/login">
                    <Button className="w-full bg-brand-cyan hover:bg-brand-cyan/90 rounded-full py-6">
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}