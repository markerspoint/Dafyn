<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='8.92' height='8.92' rx='2.82'/><path d='M4.25 8h8.92M8 4.25v8.92'/><path d='M15.99 7.06h0.47a3.29 3.29 0 0 1 3.29 3.29v6.11a3.29 3.29 0 0 1 -3.29 3.29H10.35a3.29 3.29 0 0 1 -3.29 -3.29V15.99M17.63 5.42 15.99 7.06l1.64 1.64M5.42 17.63 7.06 15.99l1.64 1.64'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='8.92' height='8.92' rx='2.82'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.12 8h5.17M8 6.12v5.17' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='8.92' height='8.92' rx='2.82'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.99 7.06h0.47a3.29 3.29 0 0 1 3.29 3.29v6.11a3.29 3.29 0 0 1 -3.29 3.29H10.35a3.29 3.29 0 0 1 -3.29 -3.29V15.99M17.63 5.42 15.99 7.06l1.64 1.64M5.42 17.63 7.06 15.99l1.64 1.64'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='8.92' height='8.92' rx='2.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='8.92' height='8.92' rx='2.82'/><path d='M4.25 8h8.92M8 4.25v8.92'/><path d='M15.99 7.06h0.47a3.29 3.29 0 0 1 3.29 3.29v6.11a3.29 3.29 0 0 1 -3.29 3.29H10.35a3.29 3.29 0 0 1 -3.29 -3.29V15.99M17.63 5.42 15.99 7.06l1.64 1.64M5.42 17.63 7.06 15.99l1.64 1.64'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
