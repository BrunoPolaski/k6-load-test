# k6-load-test

Load test for the `POST /events` endpoint, written for [k6](https://grafana.com/docs/k6/latest/).

## Install k6

Follow https://grafana.com/docs/k6/latest/set-up/install-k6/. k6 is a standalone binary. No `npm install` is needed.

## Configure

Copy the example file and fill in the values:

```sh
cp .env.example .env
```

| Variable | Default | Meaning |
|---|---|---|
| `BASE_URL` | `http://localhost:3000` | API base URL, the test posts to `${BASE_URL}/events` |
| `EVENT_NAME` | `test_event` | `event` field of the payload |
| `USER_ID` | `123` | `user_id` field of the payload |
| `STAGE1_DURATION`, `STAGE2_DURATION`, `STAGE3_DURATION` | `30s`, `1m`, `30s` | Duration of each stage |
| `STAGE1_TARGET`, `STAGE2_TARGET`, `STAGE3_TARGET` | `10`, `50`, `0` | Target VUs of each stage |
| `P95_THRESHOLD` | `800` | Threshold in ms for `http_req_duration` p(95) |
| `ERROR_RATE_THRESHOLD` | `0.01` | Threshold for `http_req_failed` rate |
| `SLEEP_DURATION` | `1` | Seconds to sleep between iterations |

Unset variables fall back to the defaults above.

## Run

```sh
npm test
```

`npm test` exports the variables from `.env` when the file exists, then runs `k6 run loadtest.js`. Extra k6 flags work through `npm test -- --vus 1 --iterations 1`.

Without npm, export the variables yourself or pass them to k6:

```sh
k6 run -e BASE_URL=http://localhost:3000 loadtest.js
```

k6 does not read `.env` on its own and has no `process.env`. The script reads every value from `__ENV`.
