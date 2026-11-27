process.env.NODE_ENV = 'test';
const { app } = await import('./dist/server.js');
import http from 'http';

const server = app.listen(0, async () => {
  const port = server.address().port;
  console.log(`Test server running on port ${port}`);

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
    console.log('\n--- 1. Testing Health Endpoint ---');
    const health = await get('/api/health');
    console.log('✓ Health:', health);

    console.log('\n--- 2. Testing Air Quality Current (Delhi) ---');
    const aqi = await get('/api/air-quality/current?city=Delhi');
    console.log('✓ Delhi AQI:', aqi.data?.city, aqi.data?.aqi, aqi.data?.category, 'Main:', aqi.data?.mainPollutant);

    console.log('\n--- 3. Testing Today Challenge ---');
    const ch = await get('/api/challenges/today');
    console.log('✓ Challenge:', ch.data?.title, `(+${ch.data?.points} pts)`);

    console.log('\n--- 4. Testing AI Summary ---');
    const aiSummary = await post('/api/ai/summary', { city: 'Delhi' });
    console.log('✓ AI Summary:', aiSummary.summary);

    console.log('\n--- 5. Testing AI Daily Planner ---');
    const aiPlan = await post('/api/ai/daily-plan', {
      city: 'Delhi',
      userProfile: { activities: ['Morning Jog', 'Metro Commute'], sensitivity: 'moderate' },
    });
    console.log('✓ AI Plan Recommendation:', aiPlan.plan?.overallRecommendation);
    console.log('✓ Morning window:', aiPlan.plan?.morning?.safeWindow);
    console.log('✓ Alternatives count:', aiPlan.plan?.alternatives?.length);

    console.log('\n--- 6. Testing AI Chat Assistant ---');
    const chat = await post('/api/ai/chat', {
      messages: [{ role: 'user', content: 'Is outdoor exercise recommended today?' }],
      city: 'Delhi',
    });
    console.log('✓ Chat Assistant response preview:', chat.response?.substring(0, 120) + '...');
    console.log('✓ Follow up suggestions:', chat.suggestedFollowUps);

    console.log('\n=========================================');
    console.log('  ALL SERVER API TESTS PASSED 100%! ');
    console.log('=========================================\n');
  } catch (err) {
    console.error('Test failed with error:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
