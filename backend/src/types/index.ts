export interface User {
  id: string;
  email: string;
  username: string;
  password_hash: string;
  avatar_url?: string;
  age?: number;
  is_parent: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Theater {
  id: string;
  name: string;
  emoji_theme: string;
  created_by: string;
  current_movie_id?: string;
  is_active: boolean;
  max_participants: number;
  created_at: Date;
  updated_at: Date;
}

export interface TheaterParticipant {
  id: string;
  theater_id: string;
  user_id: string;
  camera_on: boolean;
  joined_at: Date;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail_url?: string;
  rating: 'G' | 'PG' | 'PG-13' | 'R';
  duration: number;
  platform: 'Netflix' | 'YouTube' | 'TikTok' | 'Plus';
  created_at: Date;
}

export interface Reaction {
  id: string;
  theater_id: string;
  user_id: string;
  emoji: string;
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  theater_id: string;
  user_id: string;
  message: string;
  timestamp: Date;
}

export interface Business {
  id: string;
  company_name: string;
  email: string;
  subscription_tier: 'starter' | 'pro' | 'enterprise';
  started_at: Date;
  expires_at: Date;
  created_at: Date;
}

export interface BannedUser {
  id: string;
  user_id: string;
  reason: string;
  banned_at: Date;
  banned_by: string;
}
