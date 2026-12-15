<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.15h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><path d='M5.34 13.15v-2.76A1.38 1.38 0 0 1 6.72 9.01h10.57a1.38 1.38 0 0 1 1.38 1.38v2.76'/><path d='M8.32 9.01V6.26a1.38 1.38 0 0 1 1.38 -1.38h4.59A1.38 1.38 0 0 1 15.68 6.26v2.76'/><path d='M8.09 11.08h0.92M11.54 11.08h0.92M14.99 11.08h0.92'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.09 11.08h0.92M11.54 11.08h0.92M14.99 11.08h0.92'/><path d='M4.65 13.15h14.7M6.49 9.01h11.03' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.15h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><rect x='5.34' y='9.01' width='13.32' height='4.14' rx='1.38'/><rect x='8.32' y='4.88' width='7.35' height='4.14' rx='1.38'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.15h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><rect x='5.34' y='9.01' width='13.32' height='4.14' rx='1.38'/><rect x='8.32' y='4.88' width='7.35' height='4.14' rx='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.15h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><path d='M5.34 13.15v-2.76A1.38 1.38 0 0 1 6.72 9.01h10.57a1.38 1.38 0 0 1 1.38 1.38v2.76'/><path d='M8.32 9.01V6.26a1.38 1.38 0 0 1 1.38 -1.38h4.59A1.38 1.38 0 0 1 15.68 6.26v2.76'/><path d='M8.09 11.08h0.92M11.54 11.08h0.92M14.99 11.08h0.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
