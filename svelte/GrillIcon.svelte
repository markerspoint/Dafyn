<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.51' width='12.53' height='12.97' rx='3.13'/><path d='M16.03 10.88h3.36a1.12 1.12 0 0 1 0 2.24h-3.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.86 12.45l3.58 -3.58M6.86 16.03l7.16 -7.16M10.44 16.03l2.24 -2.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.51' width='12.53' height='12.97' rx='3.13'/><rect x='15.58' y='10.88' width='4.92' height='2.24' rx='1.12'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 12.45l3.58 -3.58M6.86 16.03l7.16 -7.16M10.44 16.03l2.24 -2.24' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.51' width='12.53' height='12.97' rx='3.13'/><rect x='15.58' y='10.88' width='4.92' height='2.24' rx='1.12'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.51' width='12.53' height='12.97' rx='3.13'/><rect x='15.58' y='10.88' width='4.92' height='2.24' rx='1.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.51' width='12.53' height='12.97' rx='3.13'/><path d='M16.03 10.88h3.36a1.12 1.12 0 0 1 0 2.24h-3.36'/><path d='M6.86 12.45l3.58 -3.58M6.86 16.03l7.16 -7.16M10.44 16.03l2.24 -2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
