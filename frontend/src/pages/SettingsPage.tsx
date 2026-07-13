import { useState, useEffect } from 'react';
import api from '@/api/client';
import { useAuthStore } from '@/stores/authStore';
import { ProfileForm } from '@/components/settings/ProfileForm';
import { Preferences } from '@/components/settings/Preferences';
import { Security } from '@/components/settings/Security';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export function SettingsPage() {
  const { user, loadUser } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get('/settings');
        setProfile(response.data);
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleUpdateProfile = (data: any) => {
    setProfile((prev) => ({ ...prev, ...data }));
    loadUser();
  };

  const handleToggleDarkMode = () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    localStorage.setItem('darkMode', String(newValue));
    document.documentElement.classList.toggle('dark', newValue);
  };

  const handleToggleTwoFactor = () => {
    setProfile((prev: any) => ({ ...prev, twoFactor: !prev?.twoFactor }));
  };

  const handleDeleteAccount = async () => {
    const password = prompt('Ingresa tu contrasena para confirmar:');
    if (password) {
      try {
        await api.delete('/settings', { data: { password } });
        localStorage.clear();
        window.location.href = '/login';
      } catch (error: any) {
        alert(error.response?.data?.error || 'Error al eliminar cuenta');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Configuracion</h1>
        <p className="text-muted-foreground">
          Administra tu cuenta, preferencias y seguridad
        </p>
      </div>

      {profile && (
        <>
          <ProfileForm profile={profile} onUpdate={handleUpdateProfile} />
          <Preferences darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
          <Security
            twoFactor={profile.twoFactor}
            onToggleTwoFactor={handleToggleTwoFactor}
          />
        </>
      )}

      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Zona de Peligro
          </CardTitle>
          <CardDescription>
            Estas acciones son permanentes y no se pueden deshacer
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" onClick={handleDeleteAccount}>
            Eliminar Mi Cuenta
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
