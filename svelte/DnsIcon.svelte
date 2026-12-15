<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='5.75'/><path d='M6.25 8.75h11.5'/><ellipse cx='12' cy='8.75' rx='2.25' ry='5.75'/><rect x='3.5' y='16.25' width='17' height='4.5' rx='2.25'/><path d='M7 18.5h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 8.75h11.5' stroke-width='1.5'/><ellipse cx='12' cy='8.75' rx='2.25' ry='5.75' stroke-width='1.5'/><path d='M7 18.5h0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='5.75'/><rect x='3.5' y='16.25' width='17' height='4.5' rx='2.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8.75' r='5.75'/><rect x='3.5' y='16.25' width='17' height='4.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='5.75'/><path d='M6.25 8.75h11.5'/><ellipse cx='12' cy='8.75' rx='2.25' ry='5.75'/><rect x='3.5' y='16.25' width='17' height='4.5' rx='2.25'/><path d='M7 18.5h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
