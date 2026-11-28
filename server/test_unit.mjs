import assert from 'node:assert/strict';
import aqiCalcPkg from './dist/utils/aqiCalculator.js';
import challengePkg from './dist/services/challengeService.js';

const { 
  calculateIndianAQI, 
  calculateSubIndex, 
  getAQICategoryInfo, 
  getWeatherDescription,
  PM25_BREAKPOINTS 
} = aqiCalcPkg;

const { challengeService } = challengePkg;

console.log('🧪 Running AirAware AI Algorithmic & Environmental Logic Unit Tests...\n');

let passedTests = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    Assertion failed: ${err.message}`);
    process.exit(1);
  }
}

// 1. CPCB Sub-Index Boundary Calculations for PM2.5
test('Sub-index: PM2.5 at 0 µg/m³ yields AQI 0', () => {
  const sub = calculateSubIndex(0, PM25_BREAKPOINTS);
  assert.equal(sub, 0);
});

test('Sub-index: PM2.5 exact breakpoint at 30 µg/m³ yields AQI 50 (Good upper)', () => {
  const sub = calculateSubIndex(30, PM25_BREAKPOINTS);
  assert.equal(sub, 50);
});

test('Sub-index: PM2.5 exact breakpoint at 60 µg/m³ yields AQI 100 (Satisfactory upper)', () => {
  const sub = calculateSubIndex(60, PM25_BREAKPOINTS);
  assert.equal(sub, 100);
});

test('Sub-index: PM2.5 exact breakpoint at 90 µg/m³ yields AQI 200 (Moderate upper)', () => {
  const sub = calculateSubIndex(90, PM25_BREAKPOINTS);
  assert.equal(sub, 200);
});

test('Sub-index: PM2.5 exact breakpoint at 120 µg/m³ yields AQI 300 (Poor upper)', () => {
  const sub = calculateSubIndex(120, PM25_BREAKPOINTS);
  assert.equal(sub, 300);
});

test('Sub-index: PM2.5 exact breakpoint at 250 µg/m³ yields AQI 400 (Very Poor upper)', () => {
  const sub = calculateSubIndex(250, PM25_BREAKPOINTS);
  assert.equal(sub, 400);
});

test('Sub-index: PM2.5 extreme concentration (600 µg/m³) capped at 500', () => {
  const sub = calculateSubIndex(600, PM25_BREAKPOINTS);
  assert.equal(sub, 500);
});

// 2. Comprehensive Indian NAQI Calculator (Dominant Pollutant Selection)
test('NAQI: Dominant PM2.5 correctly determines overall AQI', () => {
  const pollutants = {
    pm25: 110, // Poor range (~267)
    pm10: 50,  // Good range (50)
    no2: 20,
    so2: 10,
    co: 0.5,
    o3: 20
  };
  const result = calculateIndianAQI(pollutants);
  const catInfo = getAQICategoryInfo(result.aqi, true);
  assert.equal(result.mainPollutant, 'PM2.5');
  assert.equal(catInfo.category, 'Poor');
  assert.ok(result.aqi >= 201 && result.aqi <= 300);
});

test('NAQI: Dominant PM10 when coarse dust is higher than fine particulate', () => {
  const pollutants = {
    pm25: 15,  // Good (<30)
    pm10: 220, // Moderate range (~180)
    no2: 10,
    so2: 5,
    co: 0.2,
    o3: 15
  };
  const result = calculateIndianAQI(pollutants);
  const catInfo = getAQICategoryInfo(result.aqi, true);
  assert.equal(result.mainPollutant, 'PM10');
  assert.equal(catInfo.category, 'Moderate');
});

test('NAQI: Severe threshold triggers correctly when PM2.5 exceeds 250 µg/m³', () => {
  const pollutants = {
    pm25: 320,
    pm10: 450,
    no2: 120,
    so2: 40,
    co: 2.0,
    o3: 80
  };
  const result = calculateIndianAQI(pollutants);
  const catInfo = getAQICategoryInfo(result.aqi, true);
  assert.equal(catInfo.category, 'Severe');
  assert.ok(result.aqi > 400);
});

// 3. Category Info & Health Statement Mapping
test('Category Info: Validates CPCB color and health classifications', () => {
  const good = getAQICategoryInfo(40, true);
  assert.equal(good.category, 'Good');
  assert.ok(good.color.length > 0);

  const satisfactory = getAQICategoryInfo(80, true);
  assert.equal(satisfactory.category, 'Satisfactory');

  const moderate = getAQICategoryInfo(150, true);
  assert.equal(moderate.category, 'Moderate');

  const poor = getAQICategoryInfo(250, true);
  assert.equal(poor.category, 'Poor');

  const veryPoor = getAQICategoryInfo(350, true);
  assert.equal(veryPoor.category, 'Very Poor');

  const severe = getAQICategoryInfo(450, true);
  assert.equal(severe.category, 'Severe');
});

// 4. WMO Weather Code Mapping
test('Weather description maps standard WMO codes accurately', () => {
  assert.equal(getWeatherDescription(0), 'Clear sky');
  assert.equal(getWeatherDescription(2), 'Partly cloudy');
  assert.equal(getWeatherDescription(45), 'Foggy / Haze');
  assert.equal(getWeatherDescription(61), 'Rain showers');
  assert.equal(getWeatherDescription(95), 'Thunderstorm');
  assert.equal(getWeatherDescription(30), 'Fair weather');
});

// 5. Daily rotating clean-air tasks logic
test('Daily Tasks: getTodayTasks returns exactly 3 unique challenges', () => {
  const tasks = challengeService.getTodayTasks();
  assert.equal(tasks.length, 3);
  const ids = new Set(tasks.map(t => t.id));
  assert.equal(ids.size, 3, 'All 3 daily tasks must have distinct IDs');
  tasks.forEach(t => {
    assert.ok(t.title && t.title.length > 0);
    assert.ok(t.points > 0);
  });
});

// 6. Gamification Badge Calculation Milestones
test('Badge logic: First Clean Step unlocked on 1st completed challenge', () => {
  // calculateBadges(points, completedCount, streak)
  const badges = challengeService.calculateBadges(20, 1, 1);
  const firstBadge = badges.find(b => b.id === 'badge-first-step');
  assert.ok(firstBadge);
  assert.equal(firstBadge.unlocked, true);
});

test('Badge logic: 3-Day & 7-Day streaks trigger milestones at exact thresholds', () => {
  const badgesStreak2 = challengeService.calculateBadges(40, 2, 2);
  const streak3BadgeEarly = badgesStreak2.find(b => b.id === 'badge-streak-3');
  assert.equal(streak3BadgeEarly.unlocked, false);

  const badgesStreak3 = challengeService.calculateBadges(60, 3, 3);
  const streak3Badge = badgesStreak3.find(b => b.id === 'badge-streak-3');
  assert.equal(streak3Badge.unlocked, true);

  const badgesStreak7 = challengeService.calculateBadges(150, 7, 7);
  const streak7Badge = badgesStreak7.find(b => b.id === 'badge-streak-7');
  assert.equal(streak7Badge.unlocked, true);
});

test('Badge logic: Century & Champion point milestones award at 100 and 500 points', () => {
  const centuryBadge = challengeService.calculateBadges(100, 5, 2).find(b => b.id === 'badge-century');
  assert.equal(centuryBadge.unlocked, true);

  const championBadgeNotYet = challengeService.calculateBadges(480, 10, 5).find(b => b.id === 'badge-champion');
  assert.equal(championBadgeNotYet.unlocked, false);

  const championBadgeUnlocked = challengeService.calculateBadges(520, 12, 5).find(b => b.id === 'badge-champion');
  assert.equal(championBadgeUnlocked.unlocked, true);
});

console.log(`\n🎉 All ${passedTests} algorithmic tests passed successfully without error!\n`);
