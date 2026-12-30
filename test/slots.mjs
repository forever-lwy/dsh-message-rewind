// SlotCore is a browser export. Run the published module factory, not the empty Host entry.
import { readFileSync } from 'node:fs'

let api
const loader = { load({ factory }) { api = factory() } }
const source = readFileSync(new URL(import.meta.resolve('@deepseek-ai/dsh-client-ui-slots/client')), 'utf8')
new Function('window', source)({ __ModuleLoader__: loader })
export const { SlotCore } = api
export default api
