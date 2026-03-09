'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Settings</h1>

        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Manage your notification preferences
              </p>
              <Button variant="outline" size="sm">
                Configure Notifications
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Privacy</Label>
              <p className="text-sm text-muted-foreground">
                Control your privacy settings
              </p>
              <Button variant="outline" size="sm">
                Privacy Settings
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Security</Label>
              <p className="text-sm text-muted-foreground">
                Change your password and security settings
              </p>
              <Button variant="outline" size="sm">
                Security Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
