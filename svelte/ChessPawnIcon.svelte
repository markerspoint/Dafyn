<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3.25'/><rect x='8.5' y='9.5' width='7' height='2' rx='1'/><path d='M10.5 11.5l-1.25 5.75M13.5 11.5l1.25 5.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.25h9' stroke-width='1.5'/><path d='M9.5 9.5h5' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3.25'/><rect x='8.5' y='9.5' width='7' height='2' rx='1'/><path d='M10.5 11.5h3l1.25 5.75h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.25' r='3.25'/><rect x='8.5' y='9.5' width='7' height='2' rx='1'/><path d='M10.5 11.5h3l1.25 5.75h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3.25'/><rect x='8.5' y='9.5' width='7' height='2' rx='1'/><path d='M10.5 11.5l-1.25 5.75M13.5 11.5l1.25 5.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
