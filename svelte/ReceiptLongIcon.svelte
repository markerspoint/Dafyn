<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 3.5h8.27a1.84 1.84 0 0 1 1.84 1.84v15.16l-1.99 -1.15-1.98 1.15L12 19.35l-1.99 1.15L8.02 19.35 6.03 20.5V5.34a1.84 1.84 0 0 1 1.84 -1.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.24 7.86h5.51M9.24 11.08h5.51M9.24 14.3h3.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.86 3.5h8.27a1.84 1.84 0 0 1 1.84 1.84v15.16l-1.99 -1.15-1.98 1.15L12 19.35l-1.99 1.15L8.02 19.35 6.03 20.5V5.34a1.84 1.84 0 0 1 1.84 -1.84z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 7.86h5.51M9.24 11.08h5.51M9.24 14.3h3.22' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 3.5h8.27a1.84 1.84 0 0 1 1.84 1.84v15.16l-1.99 -1.15-1.98 1.15L12 19.35l-1.99 1.15L8.02 19.35 6.03 20.5V5.34a1.84 1.84 0 0 1 1.84 -1.84z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.86 3.5h8.27a1.84 1.84 0 0 1 1.84 1.84v15.16l-1.99 -1.15-1.98 1.15L12 19.35l-1.99 1.15L8.02 19.35 6.03 20.5V5.34a1.84 1.84 0 0 1 1.84 -1.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 3.5h8.27a1.84 1.84 0 0 1 1.84 1.84v15.16l-1.99 -1.15-1.98 1.15L12 19.35l-1.99 1.15L8.02 19.35 6.03 20.5V5.34a1.84 1.84 0 0 1 1.84 -1.84z'/><path d='M9.24 7.86h5.51M9.24 11.08h5.51M9.24 14.3h3.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
