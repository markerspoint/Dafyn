import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>"};

register('timeline', drawings);

export default drawings;
