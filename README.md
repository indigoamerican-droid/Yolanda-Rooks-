# ReelChill - AI Watch Party App

**Turn any movie night into an epic party!** 🎬

ReelChill is a synchronized watch party platform that combines Zoom-like video experiences with AI-powered features. Create or join unique virtual theaters, watch Netflix/YouTube/TikTok/Plus content together in real-time with friends, family, and the ReelChill AI Host. Each theater has its own vibe with unique emojis and real-time video, reactions, AI trivia, and games.

## Core Features

### Zoom-Like Experience
- 🎥 **Video Theater Rooms** - See participants in separate theater windows (cameras on/off)
- 🎭 **Unique Theater Emojis** - Each room has its own themed emoji identity
- 🎬 **Synchronized Playback** - Watch movies together in perfect sync
- 👥 **Multi-participant Rooms** - Multiple people can join the same theater

### Reactions & Interaction
- 😂 **Rich Emoji Reactions** - 30+ reactions: laughing, sad, mad, happy, food, hearts, hands, fire, etc.
- 💬 **Live Chat** - Real-time commenting and messaging
- 🎮 **AI Trivia & Games** - Interactive games during watch parties
- 🎤 **Optional Voice Chat** - Cameras on/off toggle for participants

### For Families & Kids
- 👨‍👩‍👧‍👦 **Parental Controls** - PG-13 & Children content requires parent/guardian sign-in
- 🔐 **Age Verification** - Content ratings enforced
- 👶 **Safe Environment** - Moderated interactions for younger viewers

### For Businesses (B2B)
- 💼 **Back Office Dashboard** - Manage features, specials, and pricing
- 📊 **Monetization Ready** - Ad rotation during movies
- 🔇 **Ban/Unban Management** - User moderation tools
- 🎯 **Feature Toggle** - Add/remove features on demand
- 📢 **Business Theater Ads** - Featured rotation during all movies

## Reaction Emojis Available
😂 😢 😡 😊 🍿 🍫 🌮 🥨 🌭 🍹 ❤️ 💔 🧡 💛 💚 💙 💜 🖤 🤍 💕 🤗 👏 👍 👎 🔥

## Theater Themes (Unique Emojis)
🏰 🚀 🌊 🎪 🎨 🎭 🎸 🌟 🎯 🎲 🎨 ⚡ 🌈 🔥 ❄️ 💎 🎊 🎉

## Monetization Model

### B2B Introductory Pricing
- **$100/6 months** for Small, Medium, and Large businesses
- Featured ad rotation during all movies
- Access to back office dashboard
- Theater branding options

### User Pricing (TBD)
- Free tier with basic features
- Premium tier for unlimited theaters and ad-free watching

## Tech Stack

- **Frontend**: React.js, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **Real-time Video**: WebRTC (Peer-to-peer)
- **Real-time Sync**: WebSockets (Socket.io)
- **Database**: PostgreSQL
- **Authentication**: JWT + OAuth
- **Age Verification**: Third-party integration
- **Payments**: Stripe
- **Email**: SendGrid / Nodemailer
- **Video Codec**: VP8/VP9 for compatibility

## Project Structure

```
ReelChill/
├── frontend/                    # React web app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Theater.tsx      # Main theater room component
│   │   │   ├── VideoGrid.tsx    # Multi-participant video layout
│   │   │   ├── ReactionBar.tsx  # Emoji reaction panel
│   │   │   └── ChatPanel.tsx    # Live chat component
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── AgeVerification.tsx
│   │   │   ├── MovieBrowser.tsx
│   │   │   ├── TheaterRoom.tsx
│   │   │   └── Dashboard.tsx
│   │   └── App.tsx
├── backend/                     # Node.js API server
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.ts
│   │   │   ├── theaters.ts
│   │   │   ├── movies.ts
│   │   │   ├── reactions.ts
│   │   │   └── chat.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   └── ageVerification.ts
│   │   ├── websocket/
│   │   │   ├── videoSync.ts
│   │   │   └── realtimeEvents.ts
│   │   └── server.ts
├── admin/                       # Back office dashboard
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── UserManagement.tsx
│   │   │   ├── FeatureToggle.tsx
│   │   │   ├── Pricing.tsx
│   │   │   └── AdRotation.tsx
│   │   └── App.tsx
├── docs/                        # Documentation
├── docker/                      # Docker configs
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- PostgreSQL
- Stripe account
- Google OAuth / Social auth keys

### Installation

```bash
# Clone repository
git clone https://github.com/indigoamerican-droid/Yolanda-Rooks-.git
cd Yolanda-Rooks-

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Start development
npm run dev
```

## Key Requirements

✅ **Zoom-like Video Experience** - See participants in separate theater windows  
✅ **Cameras On/Off Toggle** - Users can control their video  
✅ **Synchronized Playback** - All viewers see the same movie at the same time  
✅ **Unique Theater Emojis** - Each room has themed emoji identity  
✅ **Click & Watch Together** - Select movie → join/create theater → watch with others  
✅ **Parental Sign-in** - PG-13 & Children content requires guardian approval  
✅ **Age Verification** - Content ratings enforced  
✅ **REELChill branding** - Top of every screen  
✅ **30+ Emoji Reactions** - Rich reaction system  
✅ **Live Chat & Comments** - Real-time text interaction  
✅ **Monetization day 1** - B2B model with ad rotation  
✅ **Admin controls** - Feature management and user moderation  

## API Endpoints (Planned)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/age-verify` - Parent/guardian verification
- `POST /api/auth/logout` - User logout

### Theaters
- `POST /api/theaters/create` - Create new theater room
- `GET /api/theaters/:id` - Get theater details
- `POST /api/theaters/:id/join` - Join theater room
- `POST /api/theaters/:id/leave` - Leave theater room
- `GET /api/theaters/:id/participants` - Get active participants

### Movies
- `GET /api/movies` - Browse available movies
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/genre/:genre` - Filter by genre
- `GET /api/movies/rating/:rating` - Filter by age rating

### Real-time (WebSocket)
- `video:sync` - Synchronize video playback (play/pause/seek)
- `reaction:send` - Send emoji reaction
- `chat:message` - Send chat message
- `participant:joined` - User joined theater
- `participant:left` - User left theater

### Admin
- `POST /api/admin/features` - Manage features
- `POST /api/admin/ban-user` - Ban/unban user
- `POST /api/admin/pricing` - Set pricing
- `POST /api/admin/ads` - Manage ad rotation
- `GET /api/admin/analytics` - View analytics

## Database Schema (Planned)

### Users
- `id`, `email`, `password_hash`, `username`, `avatar_url`, `age`, `is_parent`, `created_at`

### Theaters
- `id`, `name`, `emoji_theme`, `created_by`, `current_movie_id`, `is_active`, `max_participants`, `created_at`

### TheaterParticipants
- `id`, `theater_id`, `user_id`, `camera_on`, `joined_at`

### Movies
- `id`, `title`, `description`, `thumbnail_url`, `rating` (G/PG/PG-13/R), `duration`, `platform` (Netflix/YouTube/TikTok/Plus)

### Reactions
- `id`, `theater_id`, `user_id`, `emoji`, `timestamp`

### ChatMessages
- `id`, `theater_id`, `user_id`, `message`, `timestamp`

### Businesses
- `id`, `company_name`, `email`, `subscription_tier`, `started_at`, `expires_at`

### Ads
- `id`, `business_id`, `title`, `image_url`, `rotation_frequency`, `active`

### BannedUsers
- `id`, `user_id`, `reason`, `banned_at`, `banned_by`

## Roadmap

- [x] Project setup
- [ ] User authentication & age verification
- [ ] Theater room creation & joining
- [ ] WebRTC video peer-to-peer setup
- [ ] Video sync protocol
- [ ] Reactions & chat system
- [ ] Movie browser
- [ ] Admin dashboard
- [ ] B2B pricing & management
- [ ] Payment integration
- [ ] AI trivia & games
- [ ] Parental controls
- [ ] Mobile app
- [ ] Analytics

## Contributing

TBD

## License

TBD

## Creator

Yolanda Hassell-Rooks

---

**Download now at** 🎬 **reelchill.app**
