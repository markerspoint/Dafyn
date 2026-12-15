<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.89V8.22A2.22 2.22 0 0 1 5.72 5.99h7.56c3.2 0 5.87 2.31 6.94 5.6l0.18 0.62a2.05 2.05 0 0 1 -1.96 2.67z'/><path d='M3.94 18h16.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.61 9.11h4.45'/><path d='M14.17 9.11h3.11'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 14.89V8.22A2.22 2.22 0 0 1 5.72 5.99h7.56c3.2 0 5.87 2.31 6.94 5.6l0.18 0.62a2.05 2.05 0 0 1 -1.96 2.67z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.61 9.11h4.45M14.17 9.11h3.11' stroke-width='2.2'/><path d='M3.5 12.22h16.46' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.89V8.22A2.22 2.22 0 0 1 5.72 5.99h7.56c3.2 0 5.87 2.31 6.94 5.6l0.18 0.62a2.05 2.05 0 0 1 -1.96 2.67z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.94 18h16.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14.89V8.22A2.22 2.22 0 0 1 5.72 5.99h7.56c3.2 0 5.87 2.31 6.94 5.6l0.18 0.62a2.05 2.05 0 0 1 -1.96 2.67z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.89V8.22A2.22 2.22 0 0 1 5.72 5.99h7.56c3.2 0 5.87 2.31 6.94 5.6l0.18 0.62a2.05 2.05 0 0 1 -1.96 2.67z'/><path d='M6.61 9.11h4.45'/><path d='M14.17 9.11h3.11'/><path d='M3.94 18h16.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
