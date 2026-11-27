import { Request, Response } from 'express';
import { storageService } from '../services/storageService.js';

export async function getProfile(req: Request, res: Response) {
  try {
    const profile = await storageService.getProfile('guest');
    res.json({ success: true, data: profile });
  } catch (error) {
    console.error('Error in getProfile:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch profile' });
  }
}

export async function updateProfile(req: Request, res: Response) {
  try {
    const updates = req.body;
    const profile = await storageService.updateProfile('guest', updates);
    res.json({ success: true, data: profile });
  } catch (error) {
    console.error('Error in updateProfile:', error);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
}
