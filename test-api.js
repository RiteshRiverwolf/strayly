/**
 * Simple API Test Script for Strayly
 * Run with: node test-api.js
 */

const API_BASE = 'http://localhost:3001';

async function testAPI() {
  console.log('🧪 Testing Strayly API...\n');
  
  let passed = 0;
  let failed = 0;

  // Test 1: Health Check
  try {
    const res = await fetch(`${API_BASE}/health`);
    const data = await res.json();
    if (res.ok && data.status === 'ok') {
      console.log('✅ Health check passed');
      passed++;
    } else {
      throw new Error('Health check failed');
    }
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    failed++;
  }

  // Test 2: Get All Posts
  try {
    const res = await fetch(`${API_BASE}/posts`);
    const data = await res.json();
    if (res.ok && Array.isArray(data)) {
      console.log(`✅ Get all posts passed (found ${data.length} posts)`);
      passed++;
    } else {
      throw new Error('Get posts failed');
    }
  } catch (error) {
    console.log('❌ Get all posts failed:', error.message);
    failed++;
  }

  // Test 3: Create Post (JSON)
  let createdPostId = null;
  try {
    const newPost = {
      title: "Test Post - Injured Dog",
      description: "Test description for API testing",
      helpType: "medical",
      urgency: "high",
      location: {
        address: "Test Location",
        lat: 19.076,
        lng: 72.8777
      },
      createdBy: {
        name: "Test User",
        phone: "1234567890"
      }
    };

    const res = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newPost)
    });
    
    const data = await res.json();
    if (res.ok && data.id) {
      console.log(`✅ Create post passed (ID: ${data.id})`);
      createdPostId = data.id;
      passed++;
    } else {
      throw new Error(data.error || 'Create post failed');
    }
  } catch (error) {
    console.log('❌ Create post failed:', error.message);
    failed++;
  }

  // Test 4: Get Single Post
  if (createdPostId) {
    try {
      const res = await fetch(`${API_BASE}/posts/${createdPostId}`);
      const data = await res.json();
      if (res.ok && data.id === createdPostId) {
        console.log(`✅ Get single post passed (ID: ${data.id})`);
        passed++;
      } else {
        throw new Error('Get single post failed');
      }
    } catch (error) {
      console.log('❌ Get single post failed:', error.message);
      failed++;
    }
  }

  // Test 5: Accept Post
  if (createdPostId) {
    try {
      const res = await fetch(`${API_BASE}/posts/${createdPostId}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          volunteer: {
            name: "Volunteer Test",
            phone: "9876543210"
          }
        })
      });
      
      const data = await res.json();
      if (res.ok && data.status === 'in_progress') {
        console.log('✅ Accept post passed');
        passed++;
      } else {
        throw new Error(data.error || 'Accept post failed');
      }
    } catch (error) {
      console.log('❌ Accept post failed:', error.message);
      failed++;
    }
  }

  // Test 6: Add Update
  if (createdPostId) {
    try {
      const res = await fetch(`${API_BASE}/posts/${createdPostId}/updates`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: "Test update message"
        })
      });
      
      const data = await res.json();
      if (res.ok && Array.isArray(data.updates)) {
        console.log('✅ Add update passed');
        passed++;
      } else {
        throw new Error(data.error || 'Add update failed');
      }
    } catch (error) {
      console.log('❌ Add update failed:', error.message);
      failed++;
    }
  }

  // Test 7: Update Status
  if (createdPostId) {
    try {
      const res = await fetch(`${API_BASE}/posts/${createdPostId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: "resolved"
        })
      });
      
      const data = await res.json();
      if (res.ok && data.status === 'resolved') {
        console.log('✅ Update status passed');
        passed++;
      } else {
        throw new Error(data.error || 'Update status failed');
      }
    } catch (error) {
      console.log('❌ Update status failed:', error.message);
      failed++;
    }
  }

  // Test 8: Get Notifications
  try {
    const res = await fetch(`${API_BASE}/notifications/101`);
    const data = await res.json();
    if (res.ok && Array.isArray(data)) {
      console.log(`✅ Get notifications passed (found ${data.length} notifications)`);
      passed++;
    } else {
      throw new Error('Get notifications failed');
    }
  } catch (error) {
    console.log('❌ Get notifications failed:', error.message);
    failed++;
  }

  // Test 9: Filter Posts
  try {
    const res = await fetch(`${API_BASE}/posts?status=open&urgency=high`);
    const data = await res.json();
    if (res.ok && Array.isArray(data)) {
      console.log(`✅ Filter posts passed (found ${data.length} filtered posts)`);
      passed++;
    } else {
      throw new Error('Filter posts failed');
    }
  } catch (error) {
    console.log('❌ Filter posts failed:', error.message);
    failed++;
  }

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log(`📊 Test Results: ${passed} passed, ${failed} failed`);
  console.log('='.repeat(50));
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
    process.exit(0);
  } else {
    console.log('⚠️  Some tests failed');
    process.exit(1);
  }
}

// Check if fetch is available (Node 18+)
if (typeof fetch === 'undefined') {
  console.error('❌ This script requires Node.js 18+ with native fetch support');
  console.log('💡 Alternative: Install node-fetch: npm install node-fetch');
  process.exit(1);
}

testAPI().catch(console.error);

