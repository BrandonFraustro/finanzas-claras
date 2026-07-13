import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { AuthRequest } from '../middleware/auth';
import { verifyRefreshToken } from '../utils/jwt';
import { UnauthorizedError } from '../utils/errors';

export const authController = {
  async register(req: Request, res: Response) {
    const result = await authService.register(req.body);
    res.status(201).json(result);
  },

  async login(req: Request, res: Response) {
    const result = await authService.login(req.body);
    res.json(result);
  },

  async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.body;

    try {
      const decoded = verifyRefreshToken(refreshToken);
      const { generateTokens } = require('../utils/jwt');
      const tokens = generateTokens(decoded.userId);
      res.json(tokens);
    } catch {
      throw new UnauthorizedError('Refresh token invalido o expirado');
    }
  },

  async getProfile(req: AuthRequest, res: Response) {
    const profile = await authService.getProfile(req.userId!);
    res.json(profile);
  },
};
