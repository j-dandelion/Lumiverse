import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { GUIDE_HOME } from './reader-session'
import { SETTINGS_GUIDES, settingsGuide } from './settings-guides'
import type { BuiltinGuideDefinition } from './types'

const DOCS_ROOT = fileURLToPath(new URL('../../../../user-docs/docs/', import.meta.url))

// The registries pull in the store graph (Vite-only import.meta.glob), which
// bun:test cannot load, so read their guide entries and ids from the source.
const drawerRegistry = readFileSync(new URL('../drawer-tab-registry.tsx', import.meta.url), 'utf8')
const settingsRegistry = readFileSync(new URL('../settings-tab-registry.tsx', import.meta.url), 'utf8')

const DRAWER_GUIDES: BuiltinGuideDefinition[] = Array.from(
  drawerRegistry.matchAll(/guide:\s*\{\s*kind:\s*'builtin',\s*path:\s*'([^']+)',(?:\s*hash:\s*'([^']+)',)?\s*\}/g),
  ([, path, hash]) => (hash ? { kind: 'builtin', path, hash } : { kind: 'builtin', path }),
)
const SETTINGS_TAB_IDS = Array.from(
  settingsRegistry.slice(settingsRegistry.indexOf('export const SETTINGS_TABS'), settingsRegistry.indexOf('export function getVisibleSettingsTabs'))
    .matchAll(/^\s{4}id: '([^']+)'/gm),
  ([, id]) => id,
)

function expectPageAndAnchor(guide: BuiltinGuideDefinition) {
  const file = DOCS_ROOT + guide.path
  expect([guide.path, existsSync(file)]).toEqual([guide.path, true])
  if (!guide.hash) return
  expect(guide.hash.startsWith('#')).toBe(true)
  const id = guide.hash.slice(1)
  expect(readFileSync(file, 'utf8')).toContain(`id="${id}"`)
}

describe('help button guides', () => {
  test('every built-in Settings section opens a guide page', () => {
    expect(SETTINGS_TAB_IDS.length).toBeGreaterThan(20)
    for (const id of SETTINGS_TAB_IDS) expect([id, SETTINGS_GUIDES.has(id)]).toEqual([id, true])
  })

  test('Settings guides point at pages and anchors that exist', () => {
    for (const guide of SETTINGS_GUIDES.values()) expectPageAndAnchor(guide)
  })

  test('drawer tab guides point at pages and anchors that exist', () => {
    expect(DRAWER_GUIDES.length).toBe(drawerRegistry.match(/kind: 'builtin'/g)?.length ?? 0)
    for (const guide of DRAWER_GUIDES) expectPageAndAnchor(guide)
    expect(DRAWER_GUIDES).toContainEqual({ kind: 'builtin', path: 'getting-started/tabs-and-settings.md', hash: '#tab-multiplayer' })
    expect(DRAWER_GUIDES).toContainEqual({ kind: 'builtin', path: 'getting-started/tabs-and-settings.md', hash: '#tab-composition' })
  })

  test('sections without a page of their own open their row in Tabs & settings', () => {
    expect(settingsGuide('display')).toEqual({
      kind: 'builtin',
      path: 'getting-started/tabs-and-settings.md',
      hash: '#settings-display',
    })
    expect(settingsGuide('memoryCortex')).toEqual({ kind: 'builtin', path: 'chatting/which-memory.md' })
  })

  test('extension sections fall back to the guides home page', () => {
    expect(settingsGuide('extension:some-extension')).toBe(GUIDE_HOME)
  })
})
