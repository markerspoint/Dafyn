<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.71' width='15.5' height='14.59' rx='4.1'/><path d='M4.25 12.91h3.65l1.14 2.05h5.93L16.1 12.91h3.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3' y='3.53' width='18' height='16.94' rx='4.76'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 13.06V8.3A2.65 2.65 0 0 1 7.76 5.65h8.47a2.65 2.65 0 0 1 2.65 2.65V13.06h-2.11l-1.32 2.38h-6.89L7.24 13.06z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.53' width='18' height='16.94' rx='4.76'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.71' width='15.5' height='14.59' rx='4.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.71' width='15.5' height='14.59' rx='4.1'/><path d='M4.25 12.91h3.65l1.14 2.05h5.93L16.1 12.91h3.65'/></g>", "color": "<g fill=\"#99f6e4\" stroke=\"none\"><rect x='3' y='3.53' width='18' height='16.94' rx='4.76'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 13.06V8.3A2.65 2.65 0 0 1 7.76 5.65h8.47a2.65 2.65 0 0 1 2.65 2.65V13.06h-2.11l-1.32 2.38h-6.89L7.24 13.06z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.53' width='18' height='16.94' rx='4.76'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
