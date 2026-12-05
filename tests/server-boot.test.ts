import { join } from 'node:path';
import { defineServerBootSuite } from '@chrischall/mcp-utils/test';

// The legacy-era (`initialize`) boot of BOTH shipped artifacts — the npm bin
// and the .mcpb bundle — with every credential blanked: the server must list
// its tools before anyone has configured it. `stdio.test.ts` keeps the
// modern-era (`server/discover`) path and the stderr error report.
defineServerBootSuite({
  root: join(import.meta.dirname, '..'),
  minTools: 116,
  mustInclude: ['skylight_healthcheck', 'skylight_list_events', 'skylight_upload_slots'],
  blankEnv: ['SKYLIGHT_EMAIL', 'SKYLIGHT_PASSWORD', 'SKYLIGHT_REFRESH_TOKEN'],
});
