import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/><path d='M12 9V21.75' transform='rotate(135 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9V21.75' transform='rotate(135 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/><path d='M12 9V21.75' transform='rotate(135 12 12)'/></g>"};

register('arrow-down-right', drawings);

export default drawings;
