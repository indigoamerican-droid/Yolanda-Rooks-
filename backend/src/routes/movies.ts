import express, { Router, Request, Response } from 'express';
import pool from '../config/database';

const router: Router = express.Router();

// Get all movies
router.get('/', async (req: Request, res: Response) => {
  try {
    const { platform, rating, search } = req.query;
    let query = 'SELECT * FROM movies WHERE 1=1';
    const params: any[] = [];
    let paramCount = 1;

    if (platform) {
      query += ` AND platform = $${paramCount}`;
      params.push(platform);
      paramCount++;
    }

    if (rating) {
      query += ` AND rating = $${paramCount}`;
      params.push(rating);
      paramCount++;
    }

    if (search) {
      query += ` AND title ILIKE $${paramCount}`;
      params.push(`%${search}%`);
      paramCount++;
    }

    query += ' ORDER BY created_at DESC LIMIT 50';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get movie by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM movies WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get movie error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get movies by rating
router.get('/rating/:rating', async (req: Request, res: Response) => {
  try {
    const { rating } = req.params;

    const result = await pool.query(
      'SELECT * FROM movies WHERE rating = $1 ORDER BY created_at DESC LIMIT 50',
      [rating]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get movies by rating error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
