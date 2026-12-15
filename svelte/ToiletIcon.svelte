<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.85 3.82h2.58A1.64 1.64 0 0 1 11.08 5.46V11.57h7.75a0.94 0.94 0 0 1 0.94 0.94v0.47a5.64 5.64 0 0 1 -4.23 5.45l0.47 2.07h-7.52l0.47 -2.07a5.64 5.64 0 0 1 -4.7 -5.45V5.46A1.64 1.64 0 0 1 6.85 3.82z'/><path d='M5.21 11.57H11.08M5.21 14.15h14.57M7.56 6.64h1.41'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.85 3.82h2.58A1.64 1.64 0 0 1 11.08 5.46V11.57h7.75a0.94 0.94 0 0 1 0.94 0.94v0.47a5.64 5.64 0 0 1 -4.23 5.45l0.47 2.07h-7.52l0.47 -2.07a5.64 5.64 0 0 1 -4.7 -5.45V5.46A1.64 1.64 0 0 1 6.85 3.82z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.57h6.58M4.5 14.15h15.98' stroke-width='1.5'/><path d='M7.56 6.64h1.41' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.85 3.82h2.58A1.64 1.64 0 0 1 11.08 5.46V11.57h7.75a0.94 0.94 0 0 1 0.94 0.94v0.47a5.64 5.64 0 0 1 -4.23 5.45l0.47 2.07h-7.52l0.47 -2.07a5.64 5.64 0 0 1 -4.7 -5.45V5.46A1.64 1.64 0 0 1 6.85 3.82z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.85 3.82h2.58A1.64 1.64 0 0 1 11.08 5.46V11.57h7.75a0.94 0.94 0 0 1 0.94 0.94v0.47a5.64 5.64 0 0 1 -4.23 5.45l0.47 2.07h-7.52l0.47 -2.07a5.64 5.64 0 0 1 -4.7 -5.45V5.46A1.64 1.64 0 0 1 6.85 3.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.85 3.82h2.58A1.64 1.64 0 0 1 11.08 5.46V11.57h7.75a0.94 0.94 0 0 1 0.94 0.94v0.47a5.64 5.64 0 0 1 -4.23 5.45l0.47 2.07h-7.52l0.47 -2.07a5.64 5.64 0 0 1 -4.7 -5.45V5.46A1.64 1.64 0 0 1 6.85 3.82z'/><path d='M5.21 11.57H11.08M5.21 14.15h14.57M7.56 6.64h1.41'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
