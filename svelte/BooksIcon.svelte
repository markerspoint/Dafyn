<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.71' y='5.9' width='4.8' height='13.93' rx='1.44'/><rect x='8.51' y='3.5' width='4.8' height='16.33' rx='1.44'/><rect x='13.31' y='5.9' width='3.84' height='13.93' rx='1.44' transform='rotate(15 13.31 19.82)'/><path d='M8.51 7.82h4.8'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.71' y='5.9' width='4.8' height='13.93' rx='1.44'/><rect x='8.51' y='3.5' width='4.8' height='16.33' rx='1.44'/><rect x='13.31' y='5.9' width='3.84' height='13.93' rx='1.44' transform='rotate(15 13.31 19.82)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.51 5.9v13.93' stroke-width='1.5'/><path d='M13.31 5.9v13.93' stroke-width='1.5' transform='rotate(15 13.31 19.82)'/><path d='M8.51 7.82h4.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.71' y='5.9' width='4.8' height='13.93' rx='1.44'/><rect x='8.51' y='3.5' width='4.8' height='16.33' rx='1.44'/><rect x='13.31' y='5.9' width='3.84' height='13.93' rx='1.44' transform='rotate(15 13.31 19.82)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.71' y='5.9' width='4.8' height='13.93' rx='1.44'/><rect x='8.51' y='3.5' width='4.8' height='16.33' rx='1.44'/><rect x='13.31' y='5.9' width='3.84' height='13.93' rx='1.44' transform='rotate(15 13.31 19.82)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.71' y='5.9' width='4.8' height='13.93' rx='1.44'/><rect x='8.51' y='3.5' width='4.8' height='16.33' rx='1.44'/><rect x='13.31' y='5.9' width='3.84' height='13.93' rx='1.44' transform='rotate(15 13.31 19.82)'/><path d='M8.51 7.82h4.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
