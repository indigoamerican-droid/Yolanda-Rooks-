import express, { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router: Router = express.Router();

const THEATER_EMOJIS = ['🏰', '🚀', '🌊', '🎪', '🎨', '🎭', '🎸', '🌟', '🎯', '🎲', '⚡', '🌈', '🔥', '❄️', '💎', '🎊', '🎉'];

// Create theater
router.post('/create', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { name, movie_id, max_participants } = req.body;
    const user_id = (req as any).user.id;

    const theater_id = uuidv4();
    const emoji_theme = THEATER_EMOJIS[Math.floor(Math.random() * THEATER_EMOJIS.length)];

    const result = await pool.query(
      `INSERT INTO theaters (id, name, emoji_theme, created_by, current_movie_id, is_active, max_participants, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, true, $6, NOW(), NOW())
       RETURNING *`,
      [theater_id, name, emoji_theme, user_id, movie_id, max_participants || 10]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create theater error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get theater
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM theaters WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Theater not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get theater error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Join theater
router.post('/:id/join', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { camera_on } = req.body;
    const user_id = (req as any).user.id;

    const participant_id = uuidv4();

    await pool.query(
      `INSERT INTO theater_participants (id, theater_id, user_id, camera_on, joined_at)
       VALUES ($1, $2, $3, $4, NOW())`,
      [participant_id, id, user_id, camera_on || false]
    );

    res.json({ success: true, participant_id });
  } catch (error) {
    console.error('Join theater error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get theater participants
router.get('/:id/participants', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT tp.*, u.username, u.avatar_url
       FROM theater_participants tp
       JOIN users u ON tp.user_id = u.id
       WHERE tp.theater_id = $1
       ORDER BY tp.joined_at`,
      [id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get participants error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Leave theater
router.post('/:id/leave', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user_id = (req as any).user.id;

    await pool.query(
      'DELETE FROM theater_participants WHERE theater_id = $1 AND user_id = $2',
      [id, user_id]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Leave theater error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
