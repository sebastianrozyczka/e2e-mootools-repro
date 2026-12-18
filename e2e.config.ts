import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  targets: [
    {
      name: 'chromium',
      engine: web(),
      app: {
        url: 'http://127.0.0.1:4310',
        command: { executable: 'node', args: ['server.ts'], env: { PORT: '4310' } },
      },
    },
  ],
} satisfies E2EConfig;
