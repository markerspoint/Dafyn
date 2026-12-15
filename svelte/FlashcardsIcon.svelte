<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.35' width='12.49' height='11.19' rx='2.58'/><path d='M7.26 8.35V7.05a2.58 2.58 0 0 1 2.58 -2.58h7.32a2.58 2.58 0 0 1 2.58 2.58v7.32a2.58 2.58 0 0 1 -2.58 2.58h-0.43'/><path d='M7.48 12.65h6.03M7.48 15.45h3.44'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='8.35' width='12.49' height='11.19' rx='2.58'/><rect x='7.26' y='4.47' width='12.49' height='12.49' rx='2.58'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.48 12.65h6.03M7.48 15.45h3.44'/><path d='M6.83 7.27h8.18a3.66 3.66 0 0 1 3.66 3.66v6.46' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.35' width='12.49' height='11.19' rx='2.58'/><rect x='7.26' y='4.47' width='12.49' height='12.49' rx='2.58'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='8.35' width='12.49' height='11.19' rx='2.58'/><rect x='7.26' y='4.47' width='12.49' height='12.49' rx='2.58'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.35' width='12.49' height='11.19' rx='2.58'/><path d='M7.26 8.35V7.05a2.58 2.58 0 0 1 2.58 -2.58h7.32a2.58 2.58 0 0 1 2.58 2.58v7.32a2.58 2.58 0 0 1 -2.58 2.58h-0.43'/><path d='M7.48 12.65h6.03M7.48 15.45h3.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
