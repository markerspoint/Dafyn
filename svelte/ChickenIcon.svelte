<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.75' cy='9.75' rx='6.5' ry='5.5' transform='rotate(45 9.75 9.75)'/><path d='M14 14l2.75 2.75'/><circle cx='18.75' cy='16.25' r='1.5'/><circle cx='16.25' cy='18.75' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7 9.75a3.25 3.25 0 0 1 2.75-2.75'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='9.75' cy='9.75' rx='6.5' ry='5.5' transform='rotate(45 9.75 9.75)'/><circle cx='18.75' cy='16.25' r='1.5'/><circle cx='16.25' cy='18.75' r='1.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.75a3.25 3.25 0 0 1 2.75-2.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.75' cy='9.75' rx='6.5' ry='5.5' transform='rotate(45 9.75 9.75)'/><circle cx='18.75' cy='16.25' r='1.5'/><circle cx='16.25' cy='18.75' r='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 14l2.75 2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='9.75' cy='9.75' rx='6.5' ry='5.5' transform='rotate(45 9.75 9.75)'/><circle cx='18.75' cy='16.25' r='1.5'/><circle cx='16.25' cy='18.75' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.75' cy='9.75' rx='6.5' ry='5.5' transform='rotate(45 9.75 9.75)'/><path d='M14 14l2.75 2.75'/><circle cx='18.75' cy='16.25' r='1.5'/><circle cx='16.25' cy='18.75' r='1.5'/><path d='M7 9.75a3.25 3.25 0 0 1 2.75-2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
