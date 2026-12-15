import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/><path d='M12 13.25V20.5M5 3.5h14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.25V20.5M5 3.5h14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/><path d='M12 13.25V20.5M5 3.5h14'/></g>"};

register('arrow-bar-up', drawings);

export default drawings;
