import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>"};

register('caret-right', drawings);

export default drawings;
