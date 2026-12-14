import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='17.25' cy='5.75' r='2.5'/><circle cx='12' cy='18.25' r='2.5'/><path d='M6.75 8.25v.5a3 3 0 0 0 3 3h4.5a3 3 0 0 0 3-3v-.5M12 11.75v4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='17.25' cy='5.75' r='2.5'/><circle cx='12' cy='18.25' r='2.5'/><path d='M6.75 8.25v.5a3 3 0 0 0 3 3h4.5a3 3 0 0 0 3-3v-.5M12 11.75v4' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='17.25' cy='5.75' r='2.5'/><circle cx='12' cy='18.25' r='2.5'/><path d='M6.75 8.25v.5a3 3 0 0 0 3 3h4.5a3 3 0 0 0 3-3v-.5M12 11.75v4' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='17.25' cy='5.75' r='2.5'/><circle cx='12' cy='18.25' r='2.5'/><path d='M6.75 8.25v.5a3 3 0 0 0 3 3h4.5a3 3 0 0 0 3-3v-.5M12 11.75v4'/></g>"};

register('git-fork', drawings);

export default drawings;
