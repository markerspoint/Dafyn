<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 11.3V5.63a1.89 1.89 0 0 1 1.89 -1.89h7.56a1.89 1.89 0 0 1 1.89 1.89v5.67'/><rect x='3.5' y='11.3' width='17' height='8.97' rx='2.83'/><path d='M4.21 12.71 12 17.2l7.79 -4.49'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.4 7.05h5.19'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.33 11.3V5.63a1.89 1.89 0 0 1 1.89 -1.89h7.56a1.89 1.89 0 0 1 1.89 1.89v5.67z'/><rect x='3.5' y='11.3' width='17' height='8.97' rx='2.83'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.21 12.71 12 17.2l7.79 -4.49'/><path d='M9.4 7.05h5.19'/><path d='M6.81 11.3h10.39' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 11.3V5.63a1.89 1.89 0 0 1 1.89 -1.89h7.56a1.89 1.89 0 0 1 1.89 1.89v5.67z'/><rect x='3.5' y='11.3' width='17' height='8.97' rx='2.83'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.33 11.3V5.63a1.89 1.89 0 0 1 1.89 -1.89h7.56a1.89 1.89 0 0 1 1.89 1.89v5.67z'/><rect x='3.5' y='11.3' width='17' height='8.97' rx='2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 11.3V5.63a1.89 1.89 0 0 1 1.89 -1.89h7.56a1.89 1.89 0 0 1 1.89 1.89v5.67'/><rect x='3.5' y='11.3' width='17' height='8.97' rx='2.83'/><path d='M4.21 12.71 12 17.2l7.79 -4.49'/><path d='M9.4 7.05h5.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
