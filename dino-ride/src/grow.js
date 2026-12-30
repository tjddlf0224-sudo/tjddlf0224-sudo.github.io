// 일꾼: 공룡 몸을 뒤에서 빚어 보낸다
import { grow, pack } from './forms.js';
onmessage = e => { const [q, list] = pack(grow(e.data)); postMessage([e.data, q], list); };
