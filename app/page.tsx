'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code2, Upload, TrendingUp, Shield, Zap, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const checkAuth = async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const userData = data.data || data;
        setUser(userData);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-muted/50 mb-4">
              <Badge variant="secondary" className="bg-secondary/20">Developer Platform</Badge>
              <span className="text-sm text-muted-foreground">Sell Your Code Templates</span>
            </div>
            
            <div 
              className="flex items-center justify-center gap-3 mb-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
              style={{
                transform: `translate(-50%, -50%) scale(${Math.min(1 + scrollY * 0.008, 12)})`,
                opacity: Math.max(0, Math.min(1, 1 - scrollY * 0.0015)),
                transition: 'transform 0.1s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.1s cubic-bezier(0.4, 0, 0.2, 1)',
                visibility: scrollY > 700 ? 'hidden' : 'visible',
                width: scrollY > 150 ? '100vw' : 'auto',
                height: scrollY > 150 ? '100vh' : 'auto'
              }}
            >
              <Image 
                src="/new-logo.png" 
                alt="Ashura Hub Logo" 
                width={120} 
                height={120}
                className="object-contain"
                style={{ 
                  width: scrollY > 150 ? '100%' : '120px',
                  height: scrollY > 150 ? 'auto' : 'auto',
                  maxWidth: '100vw',
                  maxHeight: '100vh',
                  transition: 'width 0.1s cubic-bezier(0.4, 0, 0.2, 1), height 0.1s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="text-foreground">Ashura</span>{' '}
              <span className="text-secondary">Hub</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              The marketplace for developers to upload and sell their web and mobile application templates.
              Turn your code into income.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {user ? (
                <>
                  <Button asChild size="lg" className="text-lg px-8">
                    <Link href="/upload">
                      <Upload className="mr-2 h-5 w-5" />
                      Upload Project
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="text-lg px-8">
                    <Link href="/dashboard">
                      <TrendingUp className="mr-2 h-5 w-5" />
                      View Dashboard
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild size="lg" className="text-lg px-8">
                    <Link href="/register">
                      <Upload className="mr-2 h-5 w-5" />
                      Start Selling
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="text-lg px-8">
                    <Link href="/marketplace">
                      Browse Templates
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Ashura Hub?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to monetize your code templates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Code2 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Easy Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Upload your templates in minutes. Support for web apps, mobile apps, and more.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Track Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Monitor your sales, earnings, and project performance with detailed analytics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Secure Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get paid securely. All transactions are protected and processed safely.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Fast Approval</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Quick review process. Get your projects approved and live in no time.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Community Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Connect with other developers. Answer questions and build your reputation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Quality Control</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All projects are reviewed to ensure quality and maintain marketplace standards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Start selling in three simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">Create Account</h3>
                <p className="text-muted-foreground text-lg">
                  Sign up as a developer and verify your account. It takes less than a minute.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  2
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">Upload Your Project</h3>
                <p className="text-muted-foreground text-lg">
                  Upload your code templates with descriptions, images, and set your price.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">Start Earning</h3>
                <p className="text-muted-foreground text-lg">
                  Once approved, your projects go live. Start earning from every sale!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl mb-4">
                Ready to Start Selling?
              </CardTitle>
              <p className="text-xl text-muted-foreground">
                Join thousands of developers already earning from their code templates
              </p>
            </CardHeader>
            <CardContent className="text-center">
              {user ? (
                <div className="space-y-4">
                  <p className="text-lg text-muted-foreground">
                    Welcome back, {user.name || user.email}!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" className="text-lg px-8">
                      <Link href="/upload">
                        <Upload className="mr-2 h-5 w-5" />
                        Upload New Project
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild className="text-lg px-8">
                      <Link href="/dashboard">
                        Go to Dashboard
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="text-lg px-8">
                    <Link href="/register">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="text-lg px-8">
                    <Link href="/marketplace">
                      Browse Marketplace
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
