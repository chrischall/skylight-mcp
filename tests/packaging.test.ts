import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkManifestSchema, checkPackaging, checkReleaseFiles } from '@chrischall/mcp-utils/test';

const root = join(import.meta.dirname, '..');

describe('packaging', () => {
  it('package.json, manifest.json and server.json meet the fleet packaging contract', () => {
    expect(checkPackaging({ root })).toEqual([]);
  });

  it('manifest.json is on the current .mcpb manifest schema', () => {
    expect(checkManifestSchema(JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8')))).toEqual([]);
  });

  it('release-please bumps every version-bearing file', () => {
    expect(checkReleaseFiles({ root, versionFiles: ['src/index.ts'] })).toEqual([]);
  });
});
