# Thunder Client API Testing Guide - Strayly Backend

**Base URL:** `http://localhost:3001`

Make sure your backend server is running: `npm run server`

---

## 1. Health Check

**GET** `/health`

**No body required**

**Expected Response:**
```json
{
  "status": "ok"
}
```

---

## 2. Get All Posts

**GET** `/posts`

**Query Parameters (optional):**
- `status` - Filter by status: `open`, `in_progress`, `resolved`
- `urgency` - Filter by urgency: `low`, `medium`, `high`
- `helpType` - Filter by type: `medical`, `rescue`, `shelter`, `food`, `other`

**Example URLs:**
- `http://localhost:3001/posts`
- `http://localhost:3001/posts?status=open`
- `http://localhost:3001/posts?status=open&urgency=high`
- `http://localhost:3001/posts?helpType=medical&urgency=high`

**Expected Response:**
```json
[
  {
    "id": 1,
    "title": "Injured stray near park",
    "description": "Dog is limping and bleeding",
    "helpType": "medical",
    "urgency": "high",
    "photoUrl": null,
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
]
```

---

## 3. Get Single Post

**GET** `/posts/:id`

**Example:** `http://localhost:3001/posts/1`

**No body required**

**Expected Response:**
```json
{
  "id": 1,
  "title": "Injured stray near park",
  "description": "Dog is limping and bleeding",
  "helpType": "medical",
  "urgency": "high",
  "photoUrl": null,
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

---

## 4. Create Post (JSON)

**POST** `/posts`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "title": "Injured stray near park",
  "description": "Dog is limping and bleeding, needs immediate medical attention",
  "helpType": "medical",
  "urgency": "high",
  "location": {
    "address": "Near Central Park, Mumbai",
    "lat": 19.076,
    "lng": 72.8777
  },
  "createdBy": {
    "name": "John Doe",
    "phone": "9876543210"
  }
}
```

**Expected Response (201 Created):**
```json
{
  "id": 2,
  "title": "Injured stray near park",
  "description": "Dog is limping and bleeding, needs immediate medical attention",
  "helpType": "medical",
  "urgency": "high",
  "photoUrl": null,
  "location": {
    "address": "Near Central Park, Mumbai",
    "lat": 19.076,
    "lng": 72.8777
  },
  "status": "open",
  "createdBy": {
    "name": "John Doe",
    "phone": "9876543210"
  },
  "acceptedBy": null,
  "updates": [],
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

**Note:** Photo upload is optional. To upload a photo, use `multipart/form-data` instead of JSON.

---

## 5. Accept Post

**POST** `/posts/:id/accept`

**Example:** `http://localhost:3001/posts/1/accept`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "volunteer": {
    "name": "Jane Smith",
    "phone": "9876543211"
  }
}
```

**Expected Response:**
```json
{
  "id": 1,
  "title": "Injured stray near park",
  "status": "in_progress",
  "acceptedBy": {
    "name": "Jane Smith",
    "phone": "9876543211"
  },
  ...
}
```

---

## 6. Add Progress Update

**POST** `/posts/:id/updates`

**Example:** `http://localhost:3001/posts/1/updates`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "message": "Reached the location. The dog is stable. Arranging transport to vet."
}
```

**Expected Response:**
```json
{
  "id": 1,
  "updates": [
    {
      "message": "Reached the location. The dog is stable. Arranging transport to vet.",
      "createdAt": "2024-01-01T13:00:00.000Z"
    }
  ],
  ...
}
```

---

## 7. Update Post Status

**PATCH** `/posts/:id/status`

**Example:** `http://localhost:3001/posts/1/status`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "status": "resolved"
}
```

**Valid status values:** `open`, `in_progress`, `resolved`

**Expected Response:**
```json
{
  "id": 1,
  "status": "resolved",
  ...
}
```

---

## 8. Get Notifications

**GET** `/notifications/:userId`

**Example:** `http://localhost:3001/notifications/101`

**No body required**

**Expected Response:**
```json
[
  {
    "id": 5001,
    "userId": 101,
    "postId": 1,
    "message": "A dog needs help within 10 km: Injured stray near park",
    "read": false,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

---

## Testing Tips for Thunder Client

1. **Start with Health Check** - Verify server is running
2. **Get All Posts** - See existing data
3. **Create Post** - Add a new post
4. **Get Single Post** - Use the ID from step 3
5. **Accept Post** - Accept the post you created
6. **Add Update** - Add progress updates
7. **Update Status** - Change status to `resolved`
8. **Check Notifications** - View notifications for user 101 or 102

### Common Test User IDs
- User ID: `101` (Aisha)
- User ID: `102` (Rahul)

### Sample Locations (Mumbai area)
- **Lat:** `19.076`
- **Lng:** `72.8777`

### Status Values
- `open` - New post, not accepted yet
- `in_progress` - Accepted by volunteer, work in progress
- `resolved` - Case completed

### Urgency Levels
- `low`
- `medium`
- `high`

### Help Types
- `medical`
- `rescue`
- `shelter`
- `food`
- `other`

