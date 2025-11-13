import Link from "next/link"
import { Users, BarChart3, Shield, Zap } from "lucide-react"

export const metadata = {
  title: "PeopleHub - Modern People Management",
  description: "Streamline your team management with an elegant and intuitive platform",
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">PeopleHub</span>
          </div>
          <Link
            href="/dashboard"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Manage Your Team with <span className="text-primary">Simplicity</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
              A modern, intuitive platform to manage your people, track details, and streamline your team operations.
            </p>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Start Managing Now
            </Link>
            <button className="px-8 py-3 border border-border rounded-full font-semibold text-foreground hover:bg-secondary transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              title: "Easy Management",
              description: "Add and manage team members with just a few clicks",
            },
            {
              icon: BarChart3,
              title: "Real-time Overview",
              description: "View all your team details in one organized table",
            },
            {
              icon: Shield,
              title: "Secure & Reliable",
              description: "Your data is protected with enterprise-grade security",
            },
            {
              icon: Zap,
              title: "Lightning Fast",
              description: "Instant updates and responsive performance",
            },
          ].map((feature, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <feature.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Ready to streamline your team management?</h2>
          <p className="text-foreground/70 text-lg">Get started with PeopleHub today and experience the difference.</p>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Launch Dashboard
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-foreground/60">
          <p>&copy; 2025 PeopleHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
