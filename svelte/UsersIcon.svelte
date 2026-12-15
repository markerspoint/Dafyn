<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.4' cy='8.11' r='3.54'/><path d='M3.5 19.44v-0.47a4.96 4.96 0 0 1 4.96 -4.96h1.89a4.96 4.96 0 0 1 4.96 4.96v0.47z'/><path d='M15.07 4.66a3.54 3.54 0 0 1 0 6.89M17.9 14.11A4.72 4.72 0 0 1 20.5 18.5v0.94'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.4' cy='8.11' r='3.54'/><path d='M3.5 19.44v-0.47a4.96 4.96 0 0 1 4.96 -4.96h1.89a4.96 4.96 0 0 1 4.96 4.96v0.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.07 4.66a3.54 3.54 0 0 1 0 6.89M17.9 14.11A4.72 4.72 0 0 1 20.5 18.5v0.94' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.4' cy='8.11' r='3.54'/><path d='M3.5 19.44v-0.47a4.96 4.96 0 0 1 4.96 -4.96h1.89a4.96 4.96 0 0 1 4.96 4.96v0.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.4' cy='8.11' r='3.54'/><path d='M3.5 19.44v-0.47a4.96 4.96 0 0 1 4.96 -4.96h1.89a4.96 4.96 0 0 1 4.96 4.96v0.47z'/><path d='M15.07 4.66a3.54 3.54 0 0 1 0 6.89M17.9 14.11A4.72 4.72 0 0 1 20.5 18.5v0.94'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.4' cy='8.11' r='3.54'/><path d='M3.5 19.44v-0.47a4.96 4.96 0 0 1 4.96 -4.96h1.89a4.96 4.96 0 0 1 4.96 4.96v0.47z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.07 4.66a3.54 3.54 0 0 1 0 6.89M17.9 14.11A4.72 4.72 0 0 1 20.5 18.5v0.94' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
