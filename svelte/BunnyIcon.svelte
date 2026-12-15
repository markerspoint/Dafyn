<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.25' r='5.5'/><ellipse cx='8.5' cy='6.25' rx='2' ry='3.75' transform='rotate(-14 8.5 6.25)'/><ellipse cx='15.5' cy='6.25' rx='2' ry='3.75' transform='rotate(14 15.5 6.25)'/><circle cx='9.75' cy='14.75' r='1' fill='currentColor' stroke='none'/><circle cx='14.25' cy='14.75' r='1' fill='currentColor' stroke='none'/><path d='M11 17.25h2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='14.75' r='1.2' fill='black' stroke='none'/><circle cx='14.25' cy='14.75' r='1.2' fill='black' stroke='none'/><path d='M11.25 17.25h1.5' stroke-width='1.6'/><path d='M6.34 12.61A6.25 6.25 0 0 1 17.66 12.61' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.25' r='5.5'/><ellipse cx='8.5' cy='6.25' rx='2' ry='3.75' transform='rotate(-14 8.5 6.25)'/><ellipse cx='15.5' cy='6.25' rx='2' ry='3.75' transform='rotate(14 15.5 6.25)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='15.25' r='5.5'/><ellipse cx='8.5' cy='6.25' rx='2' ry='3.75' transform='rotate(-14 8.5 6.25)'/><ellipse cx='15.5' cy='6.25' rx='2' ry='3.75' transform='rotate(14 15.5 6.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.25' r='5.5'/><ellipse cx='8.5' cy='6.25' rx='2' ry='3.75' transform='rotate(-14 8.5 6.25)'/><ellipse cx='15.5' cy='6.25' rx='2' ry='3.75' transform='rotate(14 15.5 6.25)'/><circle cx='9.75' cy='14.75' r='1' fill='currentColor' stroke='none'/><circle cx='14.25' cy='14.75' r='1' fill='currentColor' stroke='none'/><path d='M11 17.25h2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
