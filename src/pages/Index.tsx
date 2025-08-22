import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, Shield, TrendingUp, PiggyBank, CreditCard, Star, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">SACCO</span>
            </div>
            <div className="flex space-x-4">
              <Link to="/auth">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/auth">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
        <div className="max-w-7xl mx-auto text-center relative">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center space-x-2 bg-accent px-4 py-2 rounded-full">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Trusted by 50,000+ Members</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6">
            Your Financial Future
            <span className="text-primary block">Starts Here</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our member-owned cooperative financial institution. Save, borrow, and grow your wealth with better rates and personalized service that puts you first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="w-full sm:w-auto shadow-elegant">
                Become a Member Today
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Explore Our Services
            </Button>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>FDIC Insured</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Member Owned</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span>Better Rates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose Our SACCO?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience banking that puts members first with competitive rates and community-focused services designed for your success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300 border-0">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <PiggyBank className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">High-Yield Savings</CardTitle>
                <CardDescription className="text-base">
                  Earn more on your savings with our competitive interest rates up to 3.5% APY and flexible account options.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300 border-0">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">Low-Interest Loans</CardTitle>
                <CardDescription className="text-base">
                  Access affordable credit with rates as low as 4.9% APR and flexible repayment terms tailored to your needs.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300 border-0">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">Member-Owned</CardTitle>
                <CardDescription className="text-base">
                  As a member, you're also an owner. Share in our success with annual dividends and exclusive member benefits.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">50K+</div>
              <div className="text-muted-foreground font-medium">Happy Members</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">$100M+</div>
              <div className="text-muted-foreground font-medium">Total Assets</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">15+</div>
              <div className="text-muted-foreground font-medium">Years Serving</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">99%</div>
              <div className="text-muted-foreground font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Start your financial journey with us today. Open an account in minutes and begin experiencing the difference of member-owned banking.
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="shadow-elegant hover:shadow-xl transition-all duration-300">
              Join Now - It's Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold text-foreground">SACCO</span>
              </div>
              <p className="text-muted-foreground max-w-md">
                A member-owned financial cooperative dedicated to helping our community achieve financial success through better rates and personalized service.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Savings Accounts</li>
                <li>Personal Loans</li>
                <li>Business Banking</li>
                <li>Investment Services</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Contact Us</li>
                <li>Help Center</li>
                <li>Security</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground mb-4 md:mb-0">
              © 2024 SACCO. All rights reserved. | Member FDIC
            </div>
            <div className="flex space-x-4 text-sm text-muted-foreground">
              <span>Terms</span>
              <span>Privacy</span>
              <span>Security</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;