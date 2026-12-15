<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-1.95 5.2A2 2 0 0 1 17.67 20H6.33a2 2 0 0 1-1.88-1.3z'/><path d='M5.5 13.5v-3a1.5 1.5 0 0 1 1.5-1.5h9a1.5 1.5 0 0 1 1.5 1.5v3'/><path d='M12.5 9V5.5a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1V9'/><path d='M7.5 16.75h1M11.5 16.75h1M15.5 16.75h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 16.75h1M11.5 16.75h1M15.5 16.75h1'/><path d='M5 13.5h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-1.95 5.2A2 2 0 0 1 17.67 20H6.33a2 2 0 0 1-1.88-1.3z'/><rect x='5.5' y='9' width='12' height='4.5' rx='1.5'/><rect x='12.5' y='4.5' width='3.5' height='4.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 13.5h19l-1.95 5.2A2 2 0 0 1 17.67 20H6.33a2 2 0 0 1-1.88-1.3z'/><rect x='5.5' y='9' width='12' height='4.5' rx='1.5'/><rect x='12.5' y='4.5' width='3.5' height='4.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-1.95 5.2A2 2 0 0 1 17.67 20H6.33a2 2 0 0 1-1.88-1.3z'/><path d='M5.5 13.5v-3a1.5 1.5 0 0 1 1.5-1.5h9a1.5 1.5 0 0 1 1.5 1.5v3'/><path d='M12.5 9V5.5a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1V9'/><path d='M7.5 16.75h1M11.5 16.75h1M15.5 16.75h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
