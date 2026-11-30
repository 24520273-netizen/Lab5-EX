# Exercise 3.2 - Test Evidence

## Automated Verification

- Human consent contract: 14/14 PASS.
- WebMCP lifecycle: 5/5 PASS.
- Consent dialog: 3/3 PASS.
- Frontend regression: 177/177 PASS.
- Backend regression: 31/31 PASS.
- Total: 208/208 PASS.

## Browser and Database Verification

- Native Chrome 158 tool execution: PASS.
- Cancel result: ok false.
- Approve result: ok true.
- Canceled database documents: 0.
- Approved database documents: 1.
- Verified identity: true.
- Server-controlled role: true.
- Timestamps: true.
- Network inspection: PASS.
- Two-client realtime delivery: PASS.
- llms.txt HTTP verification: PASS.

## Screenshot Checklist

1. Both registered WebMCP tools.
2. Human confirmation dialog.
3. Cancel and approve execution results.
4. Network request inspection.
5. MongoDB persistence verification.
6. Realtime chat delivery.
7. llms.txt and automated test results.

Capture actual evidence only.

Never expose Firebase ID tokens or private credentials.
