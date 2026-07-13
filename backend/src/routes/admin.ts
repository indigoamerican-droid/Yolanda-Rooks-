import express, { Router, Request, Response } from 'express';
import pool from '../config/database';
import { authenticateAdmin } from '../middleware/auth';

const router: Router = express.Router();

// Ban user
router.post('/ban-user', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const { user_id, reason } = req.body;
    const admin_id = (req as any).user.id;

    await pool.query(
      `INSERT INTO banned_users (user_id, reason, banned_at, banned_by)
       VALUES ($1, $2, NOW(), $3)`,
      [user_id, reason, admin_id]
    );

    res.json({ success: true, message: 'User banned' });
  } catch (error) {
    console.error('Ban user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Unban user
router.post('/unban-user', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body;

    await pool.query(
      'DELETE FROM banned_users WHERE user_id = $1',
      [user_id]
    );

    res.json({ success: true, message: 'User unbanned' });
  } catch (error) {
    console.error('Unban user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get banned users
router.get('/banned-users', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT bu.*, u.email, u.username
       FROM banned_users bu
       JOIN users u ON bu.user_id = u.id
       ORDER BY bu.banned_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get banned users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update feature flags
router.post('/features/:feature', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const { feature } = req.params;
    const { enabled } = req.body;

    await pool.query(
      `INSERT INTO feature_flags (feature_name, enabled, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (feature_name) DO UPDATE SET enabled = $2, updated_at = NOW()`,
      [feature, enabled]
    );

    res.json({ success: true, feature, enabled });
  } catch (error) {
    console.error('Update feature error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all features
router.get('/features', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM feature_flags');
    res.json(result.rows);
  } catch (error) {
    console.error('Get features error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
