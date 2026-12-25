import type { BuiltinGuideDefinition } from './types'
import { GUIDE_HOME } from './reader-session'

const TABS_AND_SETTINGS = 'getting-started/tabs-and-settings.md'

function page(path: string, hash?: string): BuiltinGuideDefinition {
  return hash ? { kind: 'builtin', path, hash } : { kind: 'builtin', path }
}

/**
 * The page the Settings window's guide button opens for each built-in section.
 * Sections without a page of their own open their row in Tabs & settings.
 */
export const SETTINGS_GUIDES: ReadonlyMap<string, BuiltinGuideDefinition> = new Map([
  ['yearInReview', page('settings/year-in-review.md')],
  ['account', page(TABS_AND_SETTINGS, '#settings-account')],
  ['display', page(TABS_AND_SETTINGS, '#settings-display')],
  ['keyBindings', page('reference/keyboard-shortcuts.md')],
  ['chat', page(TABS_AND_SETTINGS, '#settings-chat')],
  ['extensions', page('extensions/index.md')],
  ['guided', page('chatting/steer-the-story.md')],
  ['quickReplies', page('chatting/quick-replies.md')],
  ['extensionPools', page(TABS_AND_SETTINGS, '#settings-extension-pools')],
  ['webSearch', page('settings/search-the-web.md')],
  ['embeddings', page('settings/embeddings.md')],
  ['memoryCortex', page('chatting/which-memory.md')],
  ['inference', page('settings/inference-scheduling.md')],
  ['notifications', page('settings/push-notifications.md')],
  ['voice', page('chatting/hear-your-character.md')],
  ['mcpServers', page('settings/mcp-servers.md')],
  ['advanced', page(TABS_AND_SETTINGS, '#settings-advanced')],
  ['lumihub', page('settings/lumihub.md')],
  ['illarin', page('presets/try-new-presets.md')],
  ['dataPortability', page('data-portability/index.md')],
  ['diagnostics', page('reference/diagnostics.md')],
  ['streamDeck', page(TABS_AND_SETTINGS, '#settings-stream-deck')],
  ['ssoProviders', page('settings/sso.md')],
  ['operator', page('getting-started/updating.md')],
  ['tokenizers', page('settings/tokenizers.md')],
  ['users', page('settings/users.md')],
  ['migration', page('data-portability/from-sillytavern.md')],
])

/** Extension and unknown sections fall back to the guides home page. */
export function settingsGuide(view: string): BuiltinGuideDefinition {
  return SETTINGS_GUIDES.get(view) ?? GUIDE_HOME
}
