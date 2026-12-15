<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='13.5' rx='6' ry='6.5'/><path d='M6.14 11.48A3.25 3.25 0 1 1 9 8.08'/><path d='M15 8.08A3.25 3.25 0 1 1 17.86 11.48'/><ellipse cx='12' cy='14.5' rx='1.25' ry='1.75' fill='currentColor'/><path d='M9 12v0.01M15 12v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.14 11.48A6.2 6.2 0 0 0 9 8.08' stroke-width='1.5'/><path d='M15 8.08A6.2 6.2 0 0 0 17.86 11.48' stroke-width='1.5'/><ellipse cx='12' cy='14.5' rx='2.25' ry='2.75' fill='black' stroke='none'/><path d='M9 12v0.01M15 12v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='13.5' rx='6' ry='6.5'/><circle cx='5.75' cy='8.25' r='3.25'/><circle cx='18.25' cy='8.25' r='3.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='13.5' rx='6' ry='6.5'/><circle cx='5.75' cy='8.25' r='3.25'/><circle cx='18.25' cy='8.25' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='13.5' rx='6' ry='6.5'/><path d='M6.14 11.48A3.25 3.25 0 1 1 9 8.08'/><path d='M15 8.08A3.25 3.25 0 1 1 17.86 11.48'/><ellipse cx='12' cy='14.5' rx='1.25' ry='1.75' fill='currentColor'/><path d='M9 12v0.01M15 12v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
