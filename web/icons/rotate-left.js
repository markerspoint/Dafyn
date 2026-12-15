import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>"};

register('rotate-left', drawings);

export default drawings;
