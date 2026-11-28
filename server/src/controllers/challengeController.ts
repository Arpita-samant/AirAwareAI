import { Request, Response } from 'express';
import { challengeService } from '../services/challengeService.js';
import { storageService } from '../services/storageService.js';

export async function getTodayTasks(req: Request, res: Response) {
  try {
    const tasks = challengeService.getTodayTasks();
    const profile = await storageService.getProfile('guest');
    const mapped = tasks.map(t => ({
      ...t,
      isCompleted: profile.completedChallenges.includes(t.id),
    }));

    res.json({
      success: true,
      data: mapped,
    });
  } catch (error) {
    console.error('Error in getTodayTasks:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch today tasks' });
  }
}

export async function getTodayChallenge(req: Request, res: Response) {
  try {
    const challenge = challengeService.getTodayChallenge();
    const profile = await storageService.getProfile('guest');
    const isCompleted = profile.completedChallenges.includes(challenge.id);

    res.json({
      success: true,
      data: {
        ...challenge,
        isCompleted,
      },
    });
  } catch (error) {
    console.error('Error in getTodayChallenge:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch today challenge' });
  }
}

export async function getAllChallenges(req: Request, res: Response) {
  try {
    const category = req.query.category as string | undefined;
    const challenges = challengeService.getAllChallenges(category);
    const profile = await storageService.getProfile('guest');

    const mapped = challenges.map(c => ({
      ...c,
      isCompleted: profile.completedChallenges.includes(c.id),
    }));

    res.json({ success: true, data: mapped });
  } catch (error) {
    console.error('Error in getAllChallenges:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch challenges' });
  }
}

export async function completeChallenge(req: Request, res: Response) {
  try {
    const { challengeId, points } = req.body;
    if (!challengeId || typeof challengeId !== 'string' || challengeId.length > 60) {
      return res.status(400).json({ success: false, error: 'Valid Challenge ID required' });
    }

    const challenge = challengeService.getAllChallenges().find(c => c.id === challengeId);
    let pointsAwarded = challenge?.points || 15;
    if (typeof points === 'number' && points > 0 && points <= 100) {
      pointsAwarded = points;
    }

    const result = await storageService.completeChallenge('guest', challengeId, pointsAwarded);
    const badges = challengeService.calculateBadges(
      result.profile.points,
      result.profile.completedChallenges.length,
      result.profile.streak
    );

    res.json({
      success: true,
      data: {
        profile: result.profile,
        alreadyCompleted: result.alreadyCompleted,
        badges,
      },
    });
  } catch (error) {
    console.error('Error in completeChallenge:', error);
    res.status(500).json({ success: false, error: 'Failed to complete challenge' });
  }
}

export async function getChallengeProgress(req: Request, res: Response) {
  try {
    const profile = await storageService.getProfile('guest');
    const badges = challengeService.calculateBadges(
      profile.points,
      profile.completedChallenges.length,
      profile.streak
    );
    const history = await storageService.getCompletionHistory();

    res.json({
      success: true,
      data: {
        points: profile.points,
        streak: profile.streak,
        completedChallenges: profile.completedChallenges,
        badges,
        history,
      },
    });
  } catch (error) {
    console.error('Error in getChallengeProgress:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch progress' });
  }
}
