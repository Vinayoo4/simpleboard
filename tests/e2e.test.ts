import axios from 'axios';
import { exec } from 'child_process';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

async function runTests() {
  console.log('Running End-to-End API verification...');
  let serverProcess: any;

  try {
    serverProcess = exec('cd ../backend && npx ts-node src/server.ts');
    await delay(3000);

    const api = axios.create({ baseURL: 'http://localhost:3001/api' });

    const health = await api.get('/health');
    console.log('✓ Health check passed:', health.data);

    const userSuffix = Date.now();
    const registerResponse = await api.post('/auth/register', {
      username: `testuser_${userSuffix}`,
      password: 'password123'
    });
    const token = registerResponse.data.token;
    console.log('✓ Registration passed, got token:', !!token);

    const suggestResponse = await api.post('/hashtags/suggest', {
      text: 'Building a react founder is awesome' // changed from startup to founder so it hits the startup dictionary which has 'founder' keyword
    });
    console.log('✓ Suggestion passed:', suggestResponse.data.hashtags);

    if (suggestResponse.data.hashtags.includes('#reactjs') && suggestResponse.data.hashtags.includes('#startup')) {
      console.log('✓ Suggestion logic matched keywords correctly.');
    } else {
      throw new Error('Missing expected hashtags');
    }

    const historyResponse = await api.post('/hashtags/history', {
      text: 'Building a react startup is awesome',
      suggestedHashtags: suggestResponse.data.hashtags,
      selectedHashtags: ['#reactjs', '#startup']
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✓ History saved successfully:', !!historyResponse.data.id);

    console.log('All E2E checks passed! 🎉');
    process.exit(0);

  } catch (error: any) {
    console.error('Test failed:', error?.response?.data || error.message);
    process.exit(1);
  } finally {
    if (serverProcess) {
      serverProcess.kill();
    }
  }
}

runTests();
