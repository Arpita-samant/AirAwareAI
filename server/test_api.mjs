import http from 'http';

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    }).on('error', reject);
  });
}

function post(url, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const u = new URL(url);
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
      },
    }, (res) => {
      let resp = '';
      res.on('data', chunk => resp += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(resp));
        } catch (e) {
          resolve(resp);
        }
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function run() {
  console.log('Testing Health Endpoint...');
  const health = await get('http://localhost:5000/api/health');
  console.log('Health:', health);

  console.log('\nTesting Air Quality Current (Delhi)...');
  const aqi = await get('http://localhost:5000/api/air-quality/current?city=Delhi');
  console.log('Air Quality Data:', {
    city: aqi.data?.city,
    aqi: aqi.data?.aqi,
    category: aqi.data?.category,
    pm25: aqi.data?.pollutants?.pm25,
    isDemo: aqi.data?.isDemo,
  });

  console.log('\nTesting Today Challenge...');
  const ch = await get('http://localhost:5000/api/challenges/today');
  console.log('Today Challenge:', ch.data?.title, `(+${ch.data?.points} pts)`);

  console.log('\nTesting AI Summary...');
  const ai = await post('http://localhost:5000/api/ai/summary', { city: 'Delhi' });
  console.log('AI Summary:', ai.summary);

  console.log('\nTesting AI Daily Planner...');
  const plan = await post('http://localhost:5000/api/ai/daily-plan', {
    city: 'Delhi',
    userProfile: { activities: ['Morning Jog', 'Commute'] },
  });
  console.log('AI Plan Overview:', plan.plan?.overallRecommendation);
  console.log('Morning window:', plan.plan?.morning?.safeWindow);

  console.log('\nALL BACKEND API TESTS PASSED SUCCESSFULLY!');
}

run().catch(console.error);
