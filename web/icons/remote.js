import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='19' rx='4'/><path d='M12 6h0'/><circle cx='12' cy='11' r='2'/><path d='M10.25 16.5h0M13.75 16.5h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6h0'/><circle cx='12' cy='11' r='2'/><path d='M10.25 16.5h0M13.75 16.5h0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='19' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='7' y='2.5' width='10' height='19' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='19' rx='4'/><path d='M12 6h0'/><circle cx='12' cy='11' r='2'/><path d='M10.25 16.5h0M13.75 16.5h0'/></g>"};

register('remote', drawings);

export default drawings;
