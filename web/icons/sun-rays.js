import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>"};

register('sun-rays', drawings);

export default drawings;
