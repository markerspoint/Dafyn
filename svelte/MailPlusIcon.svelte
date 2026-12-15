<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.24 11.58V8.02A2.93 2.93 0 0 0 14.3 5.09H7.18A2.93 2.93 0 0 0 4.25 8.02v4.19a2.93 2.93 0 0 0 2.93 2.93h5.66'/><path d='M17.24 13.88v5.03M14.72 16.4h5.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.39 8.44l3.35 2.3 3.35 -2.3'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='5.09' width='12.99' height='10.05' rx='2.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 8.44l3.35 2.3 3.35 -2.3'/><circle cx='17.24' cy='16.4' r='3.98' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.09' width='12.99' height='10.05' rx='2.93'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.24 13.88v5.03M14.72 16.4h5.03'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='5.09' width='12.99' height='10.05' rx='2.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.24 11.58V8.02A2.93 2.93 0 0 0 14.3 5.09H7.18A2.93 2.93 0 0 0 4.25 8.02v4.19a2.93 2.93 0 0 0 2.93 2.93h5.66'/><path d='M7.39 8.44l3.35 2.3 3.35 -2.3'/><path d='M17.24 13.88v5.03M14.72 16.4h5.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
