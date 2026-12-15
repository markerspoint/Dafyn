<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.64' width='4.14' height='9.49' rx='1.7'/><path d='M7.63 10.64l3.31 -5.94c0.39 -0.68 1.22 -1.02 1.95 -0.73 1.02 0.39 1.56 1.51 1.27 2.53l-0.83 2.92h4.48a2.68 2.68 0 0 1 2.63 3.21l-1.12 5.36a2.68 2.68 0 0 1 -2.63 2.14h-9.06z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='10.64' width='4.14' height='9.49' rx='1.7'/><path d='M7.63 10.64l3.31 -5.94c0.39 -0.68 1.22 -1.02 1.95 -0.73 1.02 0.39 1.56 1.51 1.27 2.53l-0.83 2.92h4.48a2.68 2.68 0 0 1 2.63 3.21l-1.12 5.36a2.68 2.68 0 0 1 -2.63 2.14h-9.06z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.63 11.37v8.03' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.64' width='4.14' height='9.49' rx='1.7'/><path d='M7.63 10.64l3.31 -5.94c0.39 -0.68 1.22 -1.02 1.95 -0.73 1.02 0.39 1.56 1.51 1.27 2.53l-0.83 2.92h4.48a2.68 2.68 0 0 1 2.63 3.21l-1.12 5.36a2.68 2.68 0 0 1 -2.63 2.14h-9.06z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='10.64' width='4.14' height='9.49' rx='1.7'/><path d='M7.63 10.64l3.31 -5.94c0.39 -0.68 1.22 -1.02 1.95 -0.73 1.02 0.39 1.56 1.51 1.27 2.53l-0.83 2.92h4.48a2.68 2.68 0 0 1 2.63 3.21l-1.12 5.36a2.68 2.68 0 0 1 -2.63 2.14h-9.06z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.64' width='4.14' height='9.49' rx='1.7'/><path d='M7.63 10.64l3.31 -5.94c0.39 -0.68 1.22 -1.02 1.95 -0.73 1.02 0.39 1.56 1.51 1.27 2.53l-0.83 2.92h4.48a2.68 2.68 0 0 1 2.63 3.21l-1.12 5.36a2.68 2.68 0 0 1 -2.63 2.14h-9.06z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
