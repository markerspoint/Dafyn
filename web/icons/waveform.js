import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.5v3M8 7v10M12 3.5v17M16 7.5v9M20 10.5v3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.5' width='1' height='3' rx='.5'/><rect x='7.5' y='7' width='1' height='10' rx='.5'/><rect x='11.5' y='3.5' width='1' height='17' rx='.5'/><rect x='15.5' y='7.5' width='1' height='9' rx='.5'/><rect x='19.5' y='10.5' width='1' height='3' rx='.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.5' y='10.5' width='1' height='3' rx='.5'/><rect x='7.5' y='7' width='1' height='10' rx='.5'/><rect x='11.5' y='3.5' width='1' height='17' rx='.5'/><rect x='15.5' y='7.5' width='1' height='9' rx='.5'/><rect x='19.5' y='10.5' width='1' height='3' rx='.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.5v3M8 7v10M12 3.5v17M16 7.5v9M20 10.5v3'/></g>"};

register('waveform', drawings);

export default drawings;
