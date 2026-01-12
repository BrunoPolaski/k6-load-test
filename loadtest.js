import http from 'k6/http';
import { check, sleep } from 'k6';
import { config } from 'dotenv';

config();

export const options = {
  stages: [
    { duration: process.env.STAGE1_DURATION || '30s', target: parseInt(process.env.STAGE1_TARGET || '10') },
    { duration: process.env.STAGE2_DURATION || '1m', target: parseInt(process.env.STAGE2_TARGET || '50') },
    { duration: process.env.STAGE3_DURATION || '30s', target: parseInt(process.env.STAGE3_TARGET || '0') },
  ],
  thresholds: {
    http_req_duration: [`p(95)<${process.env.P95_THRESHOLD || '800'}`],
    http_req_failed: [`rate<${process.env.ERROR_RATE_THRESHOLD || '0.01'}`],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const payload = JSON.stringify({
    event: process.env.EVENT_NAME || 'test_event',
    user_id: process.env.USER_ID || '123',
    timestamp: new Date().toISOString(),
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(`${BASE_URL}/events`, payload, params);

  check(res, {
    'status is 2xx': (r) => r.status >= 200 && r.status < 300,
  });

  sleep(parseFloat(process.env.SLEEP_DURATION || '1'));
}
