<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.27 11.78V8.12a3.88 3.88 0 0 0 -3.88 -3.88h-4.52a3.88 3.88 0 0 0 -3.88 3.88v7.75a3.88 3.88 0 0 0 3.88 3.88h2.58'/><path d='M16.63 14.8v4.74M14.26 17.17h4.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.45 8.77h5.17M8.45 12h3.44'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5' y='4.25' width='12.27' height='15.5' rx='3.88'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.63' cy='17.17' r='4.31' fill='black' stroke='none'/><path d='M8.45 8.77h5.17M8.45 12h3.44'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='4.25' width='12.27' height='15.5' rx='3.88'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.63 14.8v4.74M14.26 17.17h4.74'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='4.25' width='12.27' height='15.5' rx='3.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.27 11.78V8.12a3.88 3.88 0 0 0 -3.88 -3.88h-4.52a3.88 3.88 0 0 0 -3.88 3.88v7.75a3.88 3.88 0 0 0 3.88 3.88h2.58'/><path d='M8.45 8.77h5.17M8.45 12h3.44'/><path d='M16.63 14.8v4.74M14.26 17.17h4.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
