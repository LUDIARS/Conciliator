import { contract } from './contract-runtime.mjs'; /* augur-inject:import:444053a8 */
import augurContract_cbd177d0 from './fast-xml-parser-lock.contract.mjs'; /* augur-inject:contract-predicate:c43bf49e */
export function readFastXmlParserLock(lock) {
  return lock.packages["node_modules/fast-xml-parser"];
}
// @ts-expect-error augur-inject
readFastXmlParserLock = contract(readFastXmlParserLock, { ...augurContract_cbd177d0, contractId: 'C-1', mode: 'enforce', sample: 1, where: 'tests/contracts/fast-xml-parser-lock.mjs:1', rule: 'contract-wrap', id: 'cbd177d0' }); /* augur-inject:contract-wrap:cbd177d0 */
