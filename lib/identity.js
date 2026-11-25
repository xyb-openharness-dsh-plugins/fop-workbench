/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（进行性骨化性纤维发育不良 FOP · 小石宝 FopPal · 罕见病 #28）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（fop-main）。
 * `API_PREFIX` 必须为包名 slug（fop-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'fop-main'
export const PACKAGE_NAME = '@xyb-community/fop-workbench'
export const API_PREFIX = 'fop'
export const HOME_DIR = 'fop'
export const DB_FILE = 'fop_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7828
