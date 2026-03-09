'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from '@/components/ui/loading';

interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
}

export default function MembershipPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState<string>('');

  useEffect(() => {
    fetchMembershipInfo();
  }, []);

  const fetchMembershipInfo = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch('/api/membership/plans', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        // Laravel returns {success: true, data: {...}}
        const membershipData = data.data || data;
        setPlans(membershipData.plans || []);
        setCurrentStatus(membershipData.currentStatus || 'FREE');
      }
    } catch (error) {
      console.error('Error fetching membership info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId: string) => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch('/api/membership/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ planId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Subscription failed');
      }

      // In production, redirect to payment gateway
      alert('Membership subscription initiated. Payment integration needed.');
      router.push('/dashboard');
    } catch (error: any) {
      alert(error.message || 'Subscription failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Membership Plans</h1>

        {currentStatus === 'PAID' && (
          <Alert className="mb-8">
            <AlertDescription>You have an active membership!</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {plans.map((plan) => (
            <Card key={plan.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-3xl font-bold text-primary mb-2">
                  {formatPrice(plan.price)}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  per {plan.duration === 30 ? 'month' : `${plan.duration} days`}
                </p>
                <p className="mb-6 text-foreground">{plan.description}</p>
                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  className="w-full mt-auto"
                  disabled={currentStatus === 'PAID'}
                >
                  {currentStatus === 'PAID' ? 'Current Plan' : 'Subscribe'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Free Tier</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground mb-2">
              You can upload up to 3 projects for free. After that, you'll need a membership to continue uploading.
            </p>
            <p className="text-sm text-muted-foreground">
              Note: After 3 free projects, we charge a 10% commission on each sale.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
