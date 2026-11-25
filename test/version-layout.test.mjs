import test from 'node:test'
import assert from 'node:assert/strict'
import { PANEL, AGENT_PANE, assertPanelConfig } from '../lib/layout.js'
import { PLUGIN_ID, API_PREFIX, DB_FILE } from '../lib/identity.js'
import { version, displayVersion } from '../lib/version.js'

test('面板布局互补与身份常量契约', () => {
  assert.equal(assertPanelConfig(PANEL), true)
  assert.equal(PANEL.businessWidth + AGENT_PANE.default, 1)
  assert.equal(PLUGIN_ID, 'fop-main')
  assert.equal(API_PREFIX, 'fop')
  assert.equal(DB_FILE, 'fop_workbench.sqlite')
  assert.ok(version.startsWith('0.1.0'))
  assert.ok(displayVersion.includes('0.1.0'))
})
