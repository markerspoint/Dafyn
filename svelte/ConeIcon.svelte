<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 4.68a0.94 0.94 0 0 1 0.9 -0.71h1.51a0.94 0.94 0 0 1 0.9 0.71L17.67 17.19H6.33z'/><rect x='3.5' y='17.19' width='17' height='2.83' rx='1.42'/><path d='M8.41 10.58h7.18M7.28 13.89h9.44'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.35 4.68a0.94 0.94 0 0 1 0.9 -0.71h1.51a0.94 0.94 0 0 1 0.9 0.71L17.67 17.19H6.33z'/><rect x='3.5' y='17.19' width='17' height='2.83' rx='1.42'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 10.58h13.22M5.39 13.89h13.22' stroke-width='1.75'/><path d='M5.39 17.19h13.22' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 4.68a0.94 0.94 0 0 1 0.9 -0.71h1.51a0.94 0.94 0 0 1 0.9 0.71L17.67 17.19H6.33z'/><rect x='3.5' y='17.19' width='17' height='2.83' rx='1.42'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.35 4.68a0.94 0.94 0 0 1 0.9 -0.71h1.51a0.94 0.94 0 0 1 0.9 0.71L17.67 17.19H6.33z'/><rect x='3.5' y='17.19' width='17' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 4.68a0.94 0.94 0 0 1 0.9 -0.71h1.51a0.94 0.94 0 0 1 0.9 0.71L17.67 17.19H6.33z'/><rect x='3.5' y='17.19' width='17' height='2.83' rx='1.42'/><path d='M8.41 10.58h7.18M7.28 13.89h9.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
