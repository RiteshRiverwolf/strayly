# Strayly - Community Rescue Platform for Stray Dogs

A community-driven platform that connects people who spot stray dogs needing help with nearby volunteers.

## 🎯 Features

- Post help requests for stray dogs (photo + description + location)
- Automatic notification system for users within 10km radius
- Volunteer acceptance system
- Progress tracking with updates
- Status management (Open / In Progress / Resolved)
- Filtering by status, urgency, and help type

## 🏗️ Tech Stack

- **Frontend**: React.js + Tailwind CSS + Vite
- **Backend**: Node.js + Express.js
- **Storage**: Local JSON files (file-based persistence)
- **No Database**: Phase-1 MVP uses JSON file storage only
- **No Authentication**: Name + phone input only

## 📁 Project Structure

```
strayly/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── posts.routes.js
│   │   └── notifications.routes.js
│   ├── controllers/
│   │   ├── posts.controller.js
│   │   └── notifications.controller.js
│   ├── utils/
│   │   ├── fileHandler.js
│   │   └── geoUtils.js
│   └── data/
│       ├── posts.json
│       ├── users.json
│       └── notifications.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── PostDetails.jsx
│   │   │   └── Notifications.jsx
│   │   ├── components/
│   │   │   ├── PostCard.jsx
│   │   │   ├── Filters.jsx
│   │   │   └── MapPreview.jsx
│   │   ├── api/
│   │   │   └── client.js
│   │   └── main.jsx
│   ├── index.html
│   └── tailwind.config.js
│
├── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install root dependencies:**
```bash
npm install
```

2. **Install frontend dependencies:**
```bash
cd frontend
npm install
cd ..
```

### Running the Application

**Option 1: Run both servers separately**

Terminal 1 - Backend:
```bash
npm run server
```
Backend will run on `http://localhost:3001`

Terminal 2 - Frontend:
```bash
npm run client
```
Frontend will run on `http://localhost:3000`

**Option 2: Run both concurrently (recommended)**
```bash
npm run dev
```

## 🔌 API Endpoints

### Posts

- `POST /posts` - Create a new help request
- `GET /posts` - Get all posts (supports query params: status, urgency, helpType)
- `GET /posts/:id` - Get single post by ID
- `POST /posts/:id/accept` - Accept a help request
- `POST /posts/:id/updates` - Add progress update
- `PATCH /posts/:id/status` - Update post status (open, in_progress, resolved)

### Notifications

- `GET /notifications/:userId` - Get notifications for a user

## 📊 Data Models

### Post
```json
{
  "id": 1,
  "title": "Injured stray near park",
  "description": "Dog is limping and bleeding",
  "helpType": "medical",
  "urgency": "high",
  "photoUrl": "/uploads/post-1.jpg",
  "location": {
    "address": "Near Central Park",
    "lat": 19.076,
    "lng": 72.8777
  },
  "status": "open",
  "createdBy": {
    "name": "Rahul",
    "phone": "9999999999"
  },
  "acceptedBy": null,
  "updates": [],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### User
```json
{
  "id": 101,
  "name": "Aisha",
  "phone": "8888888888",
  "alertsEnabled": true,
  "location": {
    "lat": 19.0745,
    "lng": 72.879
  }
}
```

### Notification
```json
{
  "id": 5001,
  "userId": 101,
  "postId": 1,
  "message": "A dog needs help within 10 km",
  "read": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## 🌍 Geo Logic

- Uses Haversine formula to calculate distances
- Notification radius: 10 km
- When a post is created, all users within 10km with `alertsEnabled: true` receive notifications

## 🧪 Testing

The APIs are designed to be easily testable with TestSprite mCP Server:

- All endpoints return proper HTTP status codes
- JSON responses for all endpoints
- Deterministic file writes
- No random behavior (except file uploads which use timestamp-based filenames)

### Example API Calls

**Create a post:**
```bash
curl -X POST http://localhost:3001/posts \
  -F "title=Test Post" \
  -F "description=Test description" \
  -F "helpType=medical" \
  -F "urgency=high" \
  -F "location[address]=Test Address" \
  -F "location[lat]=19.076" \
  -F "location[lng]=72.8777" \
  -F "createdBy[name]=Test User" \
  -F "createdBy[phone]=1234567890" \
  -F "photo=@image.jpg"
```

**Get all posts:**
```bash
curl http://localhost:3001/posts
```

**Get filtered posts:**
```bash
curl "http://localhost:3001/posts?status=open&urgency=high"
```

## 📝 Notes

- All data is stored in JSON files in `backend/data/`
- Photo uploads are stored in `frontend/public/uploads/`
- The application uses local file-based storage (no database)
- No authentication system (Phase-1 MVP)
- Clean architecture with separation of concerns
- All logic is local and deterministic for easy testing

## 🎨 UI Features

- Clean, modern interface with Tailwind CSS
- Card-based layout for posts
- Mobile responsive design
- Status badges (Open / In Progress / Resolved)
- Urgency indicators (Low / Medium / High)
- Filter system for posts
- Map preview for locations

## 🔄 Development Rules

- Keep code simple and readable
- No unnecessary abstractions
- No external services
- All logic must be local & deterministic
- Focus on working MVP, not perfection

