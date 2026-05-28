import { createClient } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card } from '@/components/ui/card';
import { UserPlus, Settings, LogOut, Mail, ShieldCheck, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
  });
  const [passwordFormData, setPasswordFormData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // Get user data from auth
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      // Get profile data
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profileError && profileError.code !== 'PGRST116') throw profileError;

      setUserData(authUser);
      setFormData({
        full_name: profile?.full_name || '',
        email: authUser.email || '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to load user data');
      console.error('Settings load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsUpdating(true);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error('User not authenticated');

      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          full_name: formData.full_name,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (profileError) throw profileError;

      // Update email if changed (requires auth update)
      if (formData.email !== user.email) {
        const { error: emailError } = await supabase.auth.updateUser({
          email: formData.email,
        });

        if (emailError) throw emailError;
      }

      setSuccess('Profile updated successfully!');
      setFormData(prev => ({ ...prev, full_name: formData.full_name }));
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
      console.error('Profile update error:', err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsUpdatingPassword(true);

    try {
      if (passwordFormData.new_password !== passwordFormData.confirm_password) {
        throw new Error('New password and confirmation do not match');
      }

      if (passwordFormData.new_password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }

      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: passwordFormData.new_password,
      });

      if (error) throw error;

      setSuccess('Password updated successfully!');
      setPasswordFormData({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to update password');
      console.error('Password update error:', err);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      // In a real app, we would redirect to login page
      window.location.href = '/auth/login';
    } catch (err: any) {
      setError(err.message || 'Failed to sign out');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <div className="animate-pulse h-96 w-full max-w-md rounded-xl bg-gray-200/50"></div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <Card className="w-full max-w-md space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Loading...</h2>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <div className="flex sm:space-x-3 space-y-3 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="text-sm"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div className="bg-green-50/100 border border-green-200 text-green-500 px-4 py-3 rounded-md mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50/100 border border-red-200 text-red-500 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* Profile Settings */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
          </div>

          <form className="space-y-6" onSubmit={handleUpdateProfile}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="full_name" className="sr-only">
                  Full name
                </Label>
                <Input
                  id="full_name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="email" className="sr-only">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isUpdating}
              className="w-flex items-center justify-between px-4 py-2"
            >
              {isUpdating ? 'Updating...' : 'Update Profile'}
            </Button>
          </form>
        </Card>

        {/* Security Settings */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Security</h2>
          </div>

          <form className="space-y-6" onSubmit={handleUpdatePassword}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="current_password" className="sr-only">
                  Current password
                </Label>
                <Input
                  id="current_password"
                  type="password"
                  placeholder="Current password"
                  value={passwordFormData.current_password}
                  onChange={(e) => setPasswordFormData({ ...passwordFormData, current_password: e.target.value })}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="new_password" className="sr-only">
                  New password
                </Label>
                <Input
                  id="new_password"
                  type="password"
                  placeholder="New password"
                  value={passwordFormData.new_password}
                  onChange={(e) => setPasswordFormData({ ...passwordFormData, new_password: e.target.value })}
                  required
                  minLength={6}
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="confirm_password" className="sr-only">
                  Confirm new password
                </Label>
                <Input
                  id="confirm_password"
                  type="password"
                  placeholder="Confirm new password"
                  value={passwordFormData.confirm_password}
                  onChange={(e) => setPasswordFormData({ ...passwordFormData, confirm_password: e.target.value })}
                  required
                  minLength={6}
                  className="w-full"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isUpdatingPassword}
              className="w-flex items-center justify-between px-4 py-2"
            >
              {isUpdatingPassword ? 'Updating...' : 'Update Password'}
            </Button>
          </form>
        </Card>

        {/* Account Information */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Account Information</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-indigo-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">{userData.email}</p>
                <p className="text-xs text-gray-500">Account email</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center space-x-3">
              <ShieldCheck className="h-5 w-5 text-indigo-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Enabled</p>
                <p className="text-xs text-gray-500">Two-factor authentication</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-indigo-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Not verified</p>
                <p className="text-xs text-gray-500">Email verification</p>
                <Button variant="outline" size="sm" className="ml-2">
                  Resend verification
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}