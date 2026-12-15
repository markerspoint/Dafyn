import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>"};

register('caret-left', drawings);

export default drawings;
