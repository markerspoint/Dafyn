import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g>"};

register('products', drawings);

export default drawings;
