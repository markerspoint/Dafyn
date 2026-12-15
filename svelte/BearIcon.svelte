<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><path d='M6.13 8.75A2.5 2.5 0 1 1 8.46 6.67'/><path d='M15.54 6.67A2.5 2.5 0 1 1 17.87 8.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><ellipse cx='12' cy='15.75' rx='3' ry='2.25'/><path d='M12 15.25v.01'/><path d='M9 11.25v0.01M15 11.25v0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='13' r='7.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='6.25' r='2.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.13 8.75A7.25 7.25 0 0 0 8.46 6.67' stroke-width='1.5'/><path d='M15.54 6.67A7.25 7.25 0 0 0 17.87 8.75' stroke-width='1.5'/><ellipse cx='12' cy='15.75' rx='3' ry='2.25'/><path d='M12 15.25v.01'/><path d='M9 11.25v0.01M15 11.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='6.25' r='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='13' r='7.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='6.25' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><path d='M6.13 8.75A2.5 2.5 0 1 1 8.46 6.67'/><path d='M15.54 6.67A2.5 2.5 0 1 1 17.87 8.75'/><ellipse cx='12' cy='15.75' rx='3' ry='2.25'/><path d='M12 15.25v.01'/><path d='M9 11.25v0.01M15 11.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
