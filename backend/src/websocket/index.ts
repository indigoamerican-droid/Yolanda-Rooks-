import { Server as SocketIOServer, Socket } from 'socket.io';
import pool from '../config/database';
import { v4 as uuidv4 } from 'uuid';

export const initializeWebSocket = (io: SocketIOServer) => {
  io.on('connection', (socket: Socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join theater
    socket.on('theater:join', (data) => {
      const { theater_id, user_id } = data;
      socket.join(`theater:${theater_id}`);
      io.to(`theater:${theater_id}`).emit('participant:joined', { user_id, socket_id: socket.id });
    });

    // Leave theater
    socket.on('theater:leave', (data) => {
      const { theater_id, user_id } = data;
      socket.leave(`theater:${theater_id}`);
      io.to(`theater:${theater_id}`).emit('participant:left', { user_id });
    });

    // Video sync
    socket.on('video:sync', (data) => {
      const { theater_id, action, timestamp } = data;
      socket.to(`theater:${theater_id}`).emit('video:sync', { action, timestamp });
    });

    // Send reaction
    socket.on('reaction:send', async (data) => {
      const { theater_id, user_id, emoji } = data;
      const reaction_id = uuidv4();
      const timestamp = new Date();

      // Save to database
      await pool.query(
        `INSERT INTO reactions (id, theater_id, user_id, emoji, timestamp)
         VALUES ($1, $2, $3, $4, $5)`,
        [reaction_id, theater_id, user_id, emoji, timestamp]
      );

      io.to(`theater:${theater_id}`).emit('reaction:received', {
        user_id,
        emoji,
        timestamp,
      });
    });

    // Send chat message
    socket.on('chat:message', async (data) => {
      const { theater_id, user_id, message, username } = data;
      const message_id = uuidv4();
      const timestamp = new Date();

      // Save to database
      await pool.query(
        `INSERT INTO chat_messages (id, theater_id, user_id, message, timestamp)
         VALUES ($1, $2, $3, $4, $5)`,
        [message_id, theater_id, user_id, message, timestamp]
      );

      io.to(`theater:${theater_id}`).emit('chat:message', {
        message_id,
        user_id,
        username,
        message,
        timestamp,
      });
    });

    // Toggle camera
    socket.on('camera:toggle', (data) => {
      const { theater_id, user_id, camera_on } = data;
      socket.to(`theater:${theater_id}`).emit('participant:camera-toggle', {
        user_id,
        camera_on,
      });
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};
