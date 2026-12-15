<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v8.21a2.28 2.28 0 0 1 -2.28 2.28h-10.94A2.28 2.28 0 0 1 4.25 17.24z'/><path d='M4.25 10.4h5.93M13.82 10.4h5.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='10.18' y='9.03' width='3.65' height='4.33' rx='1.14'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v8.21a2.28 2.28 0 0 1 -2.28 2.28h-10.94A2.28 2.28 0 0 1 4.25 17.24z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.4h5.93M13.82 10.4h5.93' stroke-width='1.6'/><rect x='10.18' y='9.03' width='3.65' height='4.33' rx='1.14' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v8.21a2.28 2.28 0 0 1 -2.28 2.28h-10.94A2.28 2.28 0 0 1 4.25 17.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v8.21a2.28 2.28 0 0 1 -2.28 2.28h-10.94A2.28 2.28 0 0 1 4.25 17.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v8.21a2.28 2.28 0 0 1 -2.28 2.28h-10.94A2.28 2.28 0 0 1 4.25 17.24z'/><path d='M4.25 10.4h5.93M13.82 10.4h5.93'/><rect x='10.18' y='9.03' width='3.65' height='4.33' rx='1.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
