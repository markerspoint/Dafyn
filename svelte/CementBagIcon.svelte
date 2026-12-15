<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 4.25h10.94a1.37 1.37 0 0 1 1.32 1.69L18.15 8.35l0.68 8.66a2.51 2.51 0 0 1 -2.51 2.74H7.67a2.51 2.51 0 0 1 -2.51 -2.74L5.85 8.35l-0.64 -2.42A1.37 1.37 0 0 1 6.53 4.25z'/><path d='M6.07 8.35h11.85'/><rect x='8.81' y='11.54' width='6.38' height='4.56' rx='1.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.07 8.35h11.85' stroke-width='1.5'/><rect x='8.81' y='11.54' width='6.38' height='4.56' rx='1.37' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 4.25h10.94a1.37 1.37 0 0 1 1.32 1.69L18.15 8.35l0.68 8.66a2.51 2.51 0 0 1 -2.51 2.74H7.67a2.51 2.51 0 0 1 -2.51 -2.74L5.85 8.35l-0.64 -2.42A1.37 1.37 0 0 1 6.53 4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.53 4.25h10.94a1.37 1.37 0 0 1 1.32 1.69L18.15 8.35l0.68 8.66a2.51 2.51 0 0 1 -2.51 2.74H7.67a2.51 2.51 0 0 1 -2.51 -2.74L5.85 8.35l-0.64 -2.42A1.37 1.37 0 0 1 6.53 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 4.25h10.94a1.37 1.37 0 0 1 1.32 1.69L18.15 8.35l0.68 8.66a2.51 2.51 0 0 1 -2.51 2.74H7.67a2.51 2.51 0 0 1 -2.51 -2.74L5.85 8.35l-0.64 -2.42A1.37 1.37 0 0 1 6.53 4.25z'/><path d='M6.07 8.35h11.85'/><rect x='8.81' y='11.54' width='6.38' height='4.56' rx='1.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
