<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.93' width='17' height='10.11' rx='4.14'/><path d='M6.72 9.93V6.26L8.32 3.96 9.93 6.26v3.68'/><path d='M6.95 6.49h2.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.18 13.84h9.65M14.07 13.84v2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='9.93' width='17' height='10.11' rx='4.14'/><path d='M6.72 9.93V6.26L8.32 3.96 9.93 6.26v3.68z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.18 13.84h9.65M14.07 13.84v2.76'/><path d='M5.57 9.93h5.51' stroke-width='1.5'/><path d='M6.95 6.49h2.76' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.93' width='17' height='10.11' rx='4.14'/><path d='M6.72 9.93V6.26L8.32 3.96 9.93 6.26v3.68z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.93' width='17' height='10.11' rx='4.14'/><path d='M6.72 9.93V6.26L8.32 3.96 9.93 6.26v3.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.93' width='17' height='10.11' rx='4.14'/><path d='M6.72 9.93V6.26L8.32 3.96 9.93 6.26v3.68'/><path d='M6.95 6.49h2.76'/><path d='M7.18 13.84h9.65M14.07 13.84v2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
