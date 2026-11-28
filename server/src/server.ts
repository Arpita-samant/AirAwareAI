import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

import airQualityRoutes from './routes/airQualityRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import challengeRoutes from './routes/challengeRoutes.js';
import cityRoutes from './routes/cityRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import { storageService } from './services/storageService.js';

export const app = express();
const PORT = process.env.PORT || 5000;

// Security headers & CORS
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Lightweight in-memory rate limiter for abuse prevention (60 req / min per IP)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 60;

const apiRateLimiter = (req: Request, res: Response, next: NextFunction) => {
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const record = rateLimitMap.get(clientIp);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    res.setHeader('Retry-After', Math.ceil((record.resetTime - now) / 1000).toString());
    return res.status(429).json({
      success: false,
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Please wait a minute before sending more requests.',
    });
  }

  record.count += 1;
  next();
};

// Periodically clean expired rate-limit records
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) rateLimitMap.delete(ip);
  }
}, 5 * 60 * 1000).unref();

app.use(cors());
app.use(express.json({ limit: '100kb' }));

// Request logging
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'AirAware AI Backend',
  });
});

// Register API Routes
app.use('/api/air-quality', airQualityRoutes);
app.use('/api/ai', apiRateLimiter, aiRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api/cities', cityRoutes);
app.use('/api/profile', profileRoutes);

// Global Error Handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start Server when not imported by tests or running serverless on Vercel
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n===========================================`);
    console.log(`  AirAware AI Server running on port ${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`===========================================\n`);
  });

  // Connect database in background without blocking server startup
  storageService.init().catch((err) => {
    console.log('Storage init fallback:', err.message);
  });
}

export default app;
