import { Response } from 'express';
import { settingsService } from '../services/settings.service';
import { AuthRequest } from '../middleware/auth';

export const settingsController = {
  async getProfile(req: AuthRequest, res: Response) {
    const profile = await settingsService.getProfile(req.userId!);
    res.json(profile);
  },

  async updateProfile(req: AuthRequest, res: Response) {
    const profile = await settingsService.updateProfile(req.userId!, req.body);
    res.json(profile);
  },

  async changePassword(req: AuthRequest, res: Response) {
    const { currentPassword, newPassword } = req.body;
    const result = await settingsService.changePassword(req.userId!, currentPassword, newPassword);
    res.json(result);
  },

  async toggleTwoFactor(req: AuthRequest, res: Response) {
    const result = await settingsService.toggleTwoFactor(req.userId!);
    res.json(result);
  },

  async deleteAccount(req: AuthRequest, res: Response) {
    const { password } = req.body;
    const result = await settingsService.deleteAccount(req.userId!, password);
    res.json(result);
  },
};
