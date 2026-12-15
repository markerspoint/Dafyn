<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.75'/><path d='M6.75 12.5a5.25 5.25 0 0 1 10.5 0'/><rect x='2.5' y='12.5' width='19' height='3' rx='1.5'/><path d='M4.5 15.5v4A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 12.5h11.5' stroke-width='1.5'/><path d='M4.5 15.5h15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.75'/><path d='M6.75 12.5a5.25 5.25 0 0 1 10.5 0z'/><rect x='2.5' y='12.5' width='19' height='3' rx='1.5'/><path d='M4.5 15.5h15v4a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.5' r='2.75'/><path d='M6.75 12.5a5.25 5.25 0 0 1 10.5 0z'/><rect x='2.5' y='12.5' width='19' height='3' rx='1.5'/><path d='M4.5 15.5h15v4a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.75'/><path d='M6.75 12.5a5.25 5.25 0 0 1 10.5 0'/><rect x='2.5' y='12.5' width='19' height='3' rx='1.5'/><path d='M4.5 15.5v4A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
