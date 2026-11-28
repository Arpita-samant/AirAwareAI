process.env.NODE_ENV = 'test';
const { app } = await import('./dist/server.js');
import http from 'http';
import assert from 'assert';

const server = app.listen(0, async () => {
  const port = server.address().port;
  console.log(`\n=========================================`);
  console.log(`  AIRAWARE AI AUTOMATED TEST RUNNER     `);
  console.log(`  Running on test port ${port}           `);
  console.log(`=========================================\n`);

  function get(path) {
    return new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${port}${path}`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try { resolve(JSON.parse(data)); } catch (e) { resolve(data); }
        });
      }).on('error', reject);
    });
  }

  function post(path, body) {
    return new Promise((resolve, reject) => {
      const payload = JSON.stringify(body);
      const req = http.request({
        hostname: '127.0.0.1',
        port,
        path,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try { resolve(JSON.parse(data)); } catch (e) { resolve(data); }
        });
      });
      req.on('error', reject);
      req.write(payload);
      req.end();
    });
  }

  try {
    // 1. Health Endpoint
    console.log('--- 1. Testing Health Endpoint ---');
    const health = await get('/api/health');
    assert.strictEqual(health.status, 'healthy', 'Health check must return healthy');
    console.log('✓ Health status:', health.status);

    // 2. Air Quality Current (Delhi)
    console.log('\n--- 2. Testing Air Quality Current (Delhi) ---');
    const aqi = await get('/api/air-quality/current?city=Delhi');
    assert.ok(aqi.success, 'AQI query must succeed');
    assert.ok(typeof aqi.data.aqi === 'number', 'AQI must be a number');
    assert.ok(aqi.data.city, 'City name must be present');
    console.log(`✓ Delhi AQI: ${aqi.data.aqi} (${aqi.data.category}) | Main Pollutant: ${aqi.data.mainPollutant}`);

    // 3. City Search Endpoint
    console.log('\n--- 3. Testing City Search (Mumbai) ---');
    const cities = await get('/api/cities/search?q=Mumbai');
    assert.ok(cities.success, 'City search must succeed');
    assert.ok(Array.isArray(cities.data) && cities.data.length > 0, 'City search must return results');
    console.log(`✓ Found ${cities.data.length} city matches for Mumbai`);

    // 4. Today's 3 Clean-Air Tasks Endpoint
    console.log('\n--- 4. Testing 3 Daily Tasks Endpoint (/api/challenges/today-tasks) ---');
    const todayTasks = await get('/api/challenges/today-tasks');
    assert.ok(todayTasks.success, 'Today tasks API must succeed');
    assert.strictEqual(todayTasks.data.length, 3, 'Must return exactly 3 tasks for today');
    todayTasks.data.forEach((task, idx) => {
      assert.ok(task.title, `Task ${idx + 1} must have a title`);
      assert.ok(typeof task.points === 'number', `Task ${idx + 1} must have reward points`);
      assert.ok(task.category, `Task ${idx + 1} must have a category`);
      console.log(`  Task ${idx + 1}: [${task.category}] ${task.title} (+${task.points} pts)`);
    });
    console.log('✓ Today 3 tasks verified successfully');

    // 5. Complete Challenge & Streak Tracking
    console.log('\n--- 5. Testing Challenge Completion & Streak Progression ---');
    const testTaskId = todayTasks.data[0].id;
    const testPoints = todayTasks.data[0].points;
    const compResult = await post('/api/challenges/complete', {
      challengeId: testTaskId,
      points: testPoints,
    });
    assert.ok(compResult.success, 'Complete challenge must succeed');
    assert.ok(compResult.data.profile.points >= testPoints, 'Points must be awarded');
    assert.ok(compResult.data.profile.completedChallenges.includes(testTaskId), 'Challenge ID must be recorded');
    console.log(`✓ Challenge completed: Total points = ${compResult.data.profile.points}, Streak = ${compResult.data.profile.streak}`);

    // 6. Challenge Progress & Badges
    console.log('\n--- 6. Testing Challenge Progress & Badges ---');
    const progress = await get('/api/challenges/progress');
    assert.ok(progress.success, 'Progress endpoint must succeed');
    assert.ok(Array.isArray(progress.data.badges), 'Badges must be an array');
    const unlockedCount = progress.data.badges.filter(b => b.unlocked).length;
    console.log(`✓ Badges earned: ${unlockedCount} of ${progress.data.badges.length}`);

    // 7. AI Summary
    console.log('\n--- 7. Testing AI Summary ---');
    const aiSummary = await post('/api/ai/summary', { city: 'Delhi' });
    assert.ok(aiSummary.success, 'AI summary must succeed');
    assert.ok(typeof aiSummary.summary === 'string' && aiSummary.summary.length > 10, 'Summary must be non-empty');
    console.log('✓ AI Summary:', aiSummary.summary);

    // 8. AI Daily Planner
    console.log('\n--- 8. Testing AI Daily Planner ---');
    const aiPlan = await post('/api/ai/daily-plan', {
      city: 'Delhi',
      userProfile: { activities: ['Morning Jog', 'Metro Commute'], sensitivity: 'moderate' },
    });
    assert.ok(aiPlan.success, 'AI daily plan must succeed');
    assert.ok(aiPlan.plan?.morning?.safeWindow, 'Morning safe window must be returned');
    assert.ok(aiPlan.plan?.afternoon, 'Afternoon guidance must be returned');
    assert.ok(aiPlan.plan?.evening, 'Evening guidance must be returned');
    console.log('✓ AI Plan Recommendation:', aiPlan.plan?.overallRecommendation);

    // 9. AI Chat Assistant
    console.log('\n--- 9. Testing AI Chat Assistant ---');
    const chat = await post('/api/ai/chat', {
      messages: [{ role: 'user', content: 'Is outdoor exercise recommended today?' }],
      city: 'Delhi',
    });
    assert.ok(chat.success, 'Chat assistant must succeed');
    assert.ok(chat.response && chat.response.length > 10, 'Chat response must be present');
    console.log('✓ Chat Assistant response preview:', chat.response?.substring(0, 100) + '...');

    console.log('\n=========================================');
    console.log('  ALL 9 AUTOMATED SUITES PASSED (100%)!  ');
    console.log('=========================================\n');
  } catch (err) {
    console.error('\n❌ TEST FAILED:', err);
    server.close();
    process.exit(1);
  } finally {
    server.close();
    process.exit(0);
  }
});
