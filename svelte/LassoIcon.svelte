<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='7.75' ry='5.5'/><path d='M6.63 14.07c-1.9 1.3 -2.8 3 -2.2 4.6 0.6 1.5 2.4 1.9 3.9 1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='7.75' ry='5.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='5.25' ry='3' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='7.75' ry='5.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 14.07c-1.9 1.3 -2.8 3 -2.2 4.6 0.6 1.5 2.4 1.9 3.9 1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='7.75' ry='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 12.23 9.67)' cx='12.23' cy='9.67' rx='7.75' ry='5.5'/><path d='M6.63 14.07c-1.9 1.3 -2.8 3 -2.2 4.6 0.6 1.5 2.4 1.9 3.9 1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
