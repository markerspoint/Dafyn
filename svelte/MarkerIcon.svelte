<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.16 4.64A2.49 2.49 0 0 1 9.65 2.15h2.99A2.49 2.49 0 0 1 15.12 4.64V16.84H7.16z' transform='rotate(45 11.14 12.86)'/><path d='M8.4 16.84h5.48l-0.9 4.58a1.89 1.89 0 0 1 -3.68 0z' transform='rotate(45 11.14 12.86)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.16 4.64A2.49 2.49 0 0 1 9.65 2.15h2.99A2.49 2.49 0 0 1 15.12 4.64V16.84H7.16z' transform='rotate(45 11.14 12.86)'/><path d='M8.4 16.84h5.48l-0.9 4.58a1.89 1.89 0 0 1 -3.68 0z' transform='rotate(45 11.14 12.86)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.16 7.63h7.97' transform='rotate(45 11.14 12.86)' stroke-width='1.8'/><path d='M7.16 15.95h7.97' transform='rotate(45 11.14 12.86)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.16 4.64A2.49 2.49 0 0 1 9.65 2.15h2.99A2.49 2.49 0 0 1 15.12 4.64V16.84H7.16z' transform='rotate(45 11.14 12.86)'/><path d='M8.4 16.84h5.48l-0.9 4.58a1.89 1.89 0 0 1 -3.68 0z' transform='rotate(45 11.14 12.86)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.16 4.64A2.49 2.49 0 0 1 9.65 2.15h2.99A2.49 2.49 0 0 1 15.12 4.64V16.84H7.16z' transform='rotate(45 11.14 12.86)'/><path d='M8.4 16.84h5.48l-0.9 4.58a1.89 1.89 0 0 1 -3.68 0z' transform='rotate(45 11.14 12.86)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.16 4.64A2.49 2.49 0 0 1 9.65 2.15h2.99A2.49 2.49 0 0 1 15.12 4.64V16.84H7.16z' transform='rotate(45 11.14 12.86)'/><path d='M8.4 16.84h5.48l-0.9 4.58a1.89 1.89 0 0 1 -3.68 0z' transform='rotate(45 11.14 12.86)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
