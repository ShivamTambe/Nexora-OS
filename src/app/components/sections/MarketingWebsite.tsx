import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { 
  Rocket, Settings, Building2, ArrowRight, CheckCircle, Star,
  Mail, Phone, MapPin, Calendar, Users, TrendingUp, Shield,
  Zap, Target, Award
} from "lucide-react";

export function MarketingWebsite() {
  return (
    <SectionLayout 
      title="Section 3: Marketing Website Screens"
      subtitle="Complete public-facing website with all pages and components"
    >
      <div className="space-y-12">
        {/* Home Page */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Home Page (1440px width)</h3>
          </div>
          
          {/* Navbar */}
          <div className="border-b bg-white">
            <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg" />
                <span className="text-xl">Nexora OS</span>
              </div>
              <nav className="flex items-center gap-6 text-sm">
                <a href="#" className="hover:text-indigo-600">Services</a>
                <a href="#" className="hover:text-indigo-600">How It Works</a>
                <a href="#" className="hover:text-indigo-600">About</a>
                <a href="#" className="hover:text-indigo-600">Pricing</a>
              </nav>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm">Login</Button>
                <Button size="sm">Book a Call</Button>
              </div>
            </div>
          </div>

          {/* Hero Section */}
          <div className="max-w-[1440px] mx-auto px-8 py-20 text-center">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-6 text-sm">
              <Zap className="size-4" />
              Launch, Run & Build Your Startup
            </div>
            <h1 className="text-6xl mb-6 max-w-4xl mx-auto">
              The Complete Operating System for Startups
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              From incorporation to growth. We handle everything so you can focus on building your vision.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="text-lg px-8">
                Get Started Free <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Watch Demo
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-green-600" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-green-600" />
                14-day free trial
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-green-600" />
                Cancel anytime
              </div>
            </div>
          </div>

          {/* Problem Section */}
          <div className="bg-slate-50 py-20">
            <div className="max-w-[1440px] mx-auto px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl mb-4">Starting a company is overwhelming</h2>
                <p className="text-xl text-slate-600">You shouldn't waste time on admin tasks</p>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { title: "Complex Legal Setup", desc: "Incorporation, compliance, contracts" },
                  { title: "Financial Chaos", desc: "Accounting, taxes, bookkeeping" },
                  { title: "No Clear Roadmap", desc: "What to do next? Where to start?" },
                ].map((item) => (
                  <Card key={item.title} className="p-6 text-center">
                    <div className="text-4xl mb-4">😰</div>
                    <h3 className="text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Solution Section */}
          <div className="py-20">
            <div className="max-w-[1440px] mx-auto px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl mb-4">One platform. Three solutions.</h2>
                <p className="text-xl text-slate-600">Everything you need at every stage</p>
              </div>
              <div className="grid grid-cols-3 gap-8">
                <Card className="p-8 border-2 border-indigo-200 hover:shadow-xl transition-shadow">
                  <div className="bg-indigo-500 w-16 h-16 rounded-xl mb-6 flex items-center justify-center">
                    <Rocket className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-3">Launch</h3>
                  <p className="text-slate-600 mb-6">Get your startup off the ground with legal, financial, and operational setup</p>
                  <ul className="space-y-2 mb-6">
                    {["Incorporation", "Legal docs", "Bank setup", "Tax registration"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="size-4 text-green-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full">Learn More</Button>
                </Card>

                <Card className="p-8 border-2 border-green-200 hover:shadow-xl transition-shadow">
                  <div className="bg-green-500 w-16 h-16 rounded-xl mb-6 flex items-center justify-center">
                    <Settings className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-3">Run</h3>
                  <p className="text-slate-600 mb-6">Manage ongoing operations with expert support and automation</p>
                  <ul className="space-y-2 mb-6">
                    {["Accounting", "Compliance", "HR & Payroll", "Admin support"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="size-4 text-green-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full">Learn More</Button>
                </Card>

                <Card className="p-8 border-2 border-purple-200 hover:shadow-xl transition-shadow">
                  <div className="bg-purple-500 w-16 h-16 rounded-xl mb-6 flex items-center justify-center">
                    <Building2 className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-3">Build</h3>
                  <p className="text-slate-600 mb-6">Scale your business with strategy, fundraising, and growth support</p>
                  <ul className="space-y-2 mb-6">
                    {["Fundraising prep", "Growth strategy", "Product dev", "Go-to-market"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="size-4 text-green-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full">Learn More</Button>
                </Card>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-slate-50 py-20">
            <div className="max-w-[1440px] mx-auto px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl mb-4">How It Works</h2>
                <p className="text-xl text-slate-600">Get started in 4 simple steps</p>
              </div>
              <div className="grid grid-cols-4 gap-6">
                {[
                  { num: "1", title: "Book a Call", icon: Calendar, desc: "Schedule a free consultation" },
                  { num: "2", title: "Get a Plan", icon: Target, desc: "We create your custom roadmap" },
                  { num: "3", title: "We Execute", icon: Zap, desc: "Our experts handle everything" },
                  { num: "4", title: "You Grow", icon: TrendingUp, desc: "Focus on your business" },
                ].map((step) => (
                  <div key={step.num} className="text-center">
                    <div className="relative mb-6">
                      <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto text-2xl">
                        {step.num}
                      </div>
                    </div>
                    <step.icon className="size-8 mx-auto mb-3 text-indigo-600" />
                    <h3 className="text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Metrics */}
          <div className="py-20">
            <div className="max-w-[1440px] mx-auto px-8">
              <div className="grid grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-5xl text-indigo-600 mb-2">500+</div>
                  <div className="text-slate-600">Startups Launched</div>
                </div>
                <div>
                  <div className="text-5xl text-indigo-600 mb-2">$50M+</div>
                  <div className="text-slate-600">Capital Raised</div>
                </div>
                <div>
                  <div className="text-5xl text-indigo-600 mb-2">98%</div>
                  <div className="text-slate-600">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-5xl text-indigo-600 mb-2">24hr</div>
                  <div className="text-slate-600">Avg Response Time</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-indigo-600 text-white py-16">
            <div className="max-w-[1440px] mx-auto px-8 text-center">
              <h2 className="text-4xl mb-4">Ready to launch your startup?</h2>
              <p className="text-xl mb-8 opacity-90">Join hundreds of founders who trust Nexora OS</p>
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Book Your Free Call <ArrowRight className="ml-2 size-5" />
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-900 text-white py-12">
            <div className="max-w-[1440px] mx-auto px-8">
              <div className="grid grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg" />
                    <span className="text-xl">Nexora OS</span>
                  </div>
                  <p className="text-sm text-slate-400">The complete operating system for startups</p>
                </div>
                <div>
                  <h4 className="mb-4">Services</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#">Launch</a></li>
                    <li><a href="#">Run</a></li>
                    <li><a href="#">Build</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">Company</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Contact</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">Legal</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                    <li><a href="#">Security</a></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
                © 2026 Nexora OS. All rights reserved.
              </div>
            </div>
          </div>
        </div>

        {/* Services Page */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Services Page</h3>
          </div>
          <div className="p-8">
            <div className="text-center mb-12">
              <h1 className="text-5xl mb-4">Our Services</h1>
              <p className="text-xl text-slate-600">Comprehensive support at every stage</p>
            </div>
            <div className="grid grid-cols-3 gap-8 mb-12">
              {[
                { 
                  title: "Launch", 
                  icon: Rocket, 
                  color: "indigo",
                  services: ["Incorporation", "Operating Agreement", "EIN & Tax Setup", "Business Bank Account", "Registered Agent", "Compliance Calendar"]
                },
                { 
                  title: "Run", 
                  icon: Settings, 
                  color: "green",
                  services: ["Monthly Accounting", "Tax Filing", "Payroll Processing", "Insurance Setup", "Contract Templates", "Virtual CFO"]
                },
                { 
                  title: "Build", 
                  icon: Building2, 
                  color: "purple",
                  services: ["Pitch Deck Design", "Financial Models", "Investor Intros", "Product Strategy", "Market Research", "GTM Planning"]
                },
              ].map((service) => (
                <Card key={service.title} className="p-8 border-2">
                  <div className={`bg-${service.color}-500 w-16 h-16 rounded-xl mb-6 flex items-center justify-center`} style={{ backgroundColor: service.color === 'indigo' ? '#6366f1' : service.color === 'green' ? '#22c55e' : '#a855f7' }}>
                    <service.icon className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-4">{service.title}</h3>
                  <ul className="space-y-3">
                    {service.services.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle className="size-5 text-green-600 mt-0.5" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6">View Details</Button>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Book Call Page */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Book a Call Page</h3>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="text-3xl mb-2">Schedule Your Free Consultation</h2>
                <p className="text-slate-600 mb-8">Let's discuss how we can help your startup</p>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">Full Name</label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Email</label>
                    <Input type="email" placeholder="john@startup.com" />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Phone</label>
                    <Input type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Company Name</label>
                    <Input placeholder="Your Startup Inc." />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">What do you need help with?</label>
                    <Textarea placeholder="Tell us about your needs..." rows={4} />
                  </div>
                  <Button className="w-full" size="lg">
                    Book Call <Calendar className="ml-2 size-4" />
                  </Button>
                </form>
              </div>
              
              {/* Calendar UI */}
              <div>
                <Card className="p-6 border-2">
                  <h3 className="text-lg mb-4">Select Date & Time</h3>
                  <div className="bg-slate-50 rounded-lg p-4 mb-4 aspect-square flex items-center justify-center">
                    <Calendar className="size-16 text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-slate-600 mb-2">Available Time Slots</div>
                    {["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"].map((time) => (
                      <Button key={time} variant="outline" className="w-full justify-start">
                        {time}
                      </Button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Screens */}
        <div className="grid grid-cols-3 gap-6">
          {/* Login */}
          <Card className="border-2 overflow-hidden">
            <div className="bg-slate-100 px-6 py-3 border-b">
              <h3 className="text-lg">Login</h3>
            </div>
            <div className="p-8">
              <h2 className="text-2xl mb-6 text-center">Welcome Back</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <Input type="email" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <Button className="w-full">Sign In</Button>
                <div className="text-center text-sm text-slate-600">
                  <a href="#" className="text-indigo-600">Forgot password?</a>
                </div>
              </form>
            </div>
          </Card>

          {/* Signup */}
          <Card className="border-2 overflow-hidden">
            <div className="bg-slate-100 px-6 py-3 border-b">
              <h3 className="text-lg">Signup</h3>
            </div>
            <div className="p-8">
              <h2 className="text-2xl mb-6 text-center">Create Account</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Full Name</label>
                  <Input placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <Input type="email" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <Button className="w-full">Sign Up</Button>
              </form>
            </div>
          </Card>

          {/* Forgot Password */}
          <Card className="border-2 overflow-hidden">
            <div className="bg-slate-100 px-6 py-3 border-b">
              <h3 className="text-lg">Forgot Password</h3>
            </div>
            <div className="p-8">
              <h2 className="text-2xl mb-6 text-center">Reset Password</h2>
              <p className="text-sm text-slate-600 mb-6 text-center">
                Enter your email and we'll send you a reset link
              </p>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <Input type="email" placeholder="you@company.com" />
                </div>
                <Button className="w-full">Send Reset Link</Button>
                <div className="text-center text-sm">
                  <a href="#" className="text-indigo-600">Back to login</a>
                </div>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </SectionLayout>
  );
}
