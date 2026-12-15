<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.42' width='17' height='10.74' rx='3.13'/><path d='M7.08 8.42V6.18A1.34 1.34 0 0 1 8.42 4.84h7.16a1.34 1.34 0 0 1 1.34 1.34V8.42M11.11 11.55h1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='7.97' cy='14.01' r='2.01'/><circle cx='16.03' cy='14.01' r='2.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='8.42' width='17' height='10.74' rx='3.13'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.97' cy='14.01' r='2.01' stroke-width='1.6'/><circle cx='16.03' cy='14.01' r='2.01' stroke-width='1.6'/><path d='M11.11 11.55h1.79'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.42' width='17' height='10.74' rx='3.13'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 8.42V6.18A1.34 1.34 0 0 1 8.42 4.84h7.16a1.34 1.34 0 0 1 1.34 1.34V8.42'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='8.42' width='17' height='10.74' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.42' width='17' height='10.74' rx='3.13'/><circle cx='7.97' cy='14.01' r='2.01'/><circle cx='16.03' cy='14.01' r='2.01'/><path d='M7.08 8.42V6.18A1.34 1.34 0 0 1 8.42 4.84h7.16a1.34 1.34 0 0 1 1.34 1.34V8.42M11.11 11.55h1.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
