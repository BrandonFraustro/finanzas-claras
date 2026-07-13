import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import api from '@/api/client';

interface SecurityProps {
  twoFactor: boolean;
  onToggleTwoFactor: () => void;
}

export function Security({ twoFactor, onToggleTwoFactor }: SecurityProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage('Las contrasenas no coinciden');
      return;
    }

    setIsLoading(true);
    try {
      await api.put('/settings/password', { currentPassword, newPassword });
      setMessage('Contrasena actualizada correctamente');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      setMessage(error.response?.data?.error || 'Error al cambiar contrasena');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle2FA = async () => {
    try {
      await api.patch('/settings/two-factor');
      onToggleTwoFactor();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Seguridad</CardTitle>
        <CardDescription>Protege tu cuenta</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium">Contrasena</p>
              <p className="text-xs text-muted-foreground">
                Ultimo cambio hace 3 meses
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Contrasena Actual</Label>
              <Input
                id="currentPassword"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">Nueva Contrasena</Label>
              <Input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Contrasena</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {message && (
              <p
                className={cn(
                  'text-sm',
                  message.includes('correctamente')
                    ? 'text-green-600'
                    : 'text-destructive'
                )}
              >
                {message}
              </p>
            )}

            <Button type="submit" variant="outline" size="sm" disabled={isLoading}>
              {isLoading ? 'Cambiando...' : 'Cambiar Contrasena'}
            </Button>
          </form>
        </div>

        <div className="border-t pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">
                Autenticacion de dos factores (2FA)
              </p>
              <p className="text-xs text-muted-foreground">
                Añade una capa extra de seguridad
              </p>
            </div>
            <button
              onClick={handleToggle2FA}
              className={cn(
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                twoFactor ? 'bg-primary' : 'bg-muted'
              )}
            >
              <span
                className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  twoFactor ? 'translate-x-6' : 'translate-x-1'
                )}
              />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
