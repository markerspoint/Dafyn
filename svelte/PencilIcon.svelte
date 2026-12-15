<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.46 12.54)' d='M8.96 5.54a2.5 2.5 0 0 1 5 0v11.5L11.46 21.54l-2.5 -4.5z'/><path transform='rotate(45 11.46 12.54)' d='M8.96 8.29h5M8.96 17.04h5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path transform='rotate(45 11.46 12.54)' d='M8.96 5.54a2.5 2.5 0 0 1 5 0v11.5L11.46 21.54l-2.5 -4.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.46 12.54)' d='M8.96 8.29h5M8.96 17.04h5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.46 12.54)' d='M8.96 5.54a2.5 2.5 0 0 1 5 0v11.5L11.46 21.54l-2.5 -4.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 11.46 12.54)' d='M8.96 5.54a2.5 2.5 0 0 1 5 0v11.5L11.46 21.54l-2.5 -4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.46 12.54)' d='M8.96 5.54a2.5 2.5 0 0 1 5 0v11.5L11.46 21.54l-2.5 -4.5z'/><path transform='rotate(45 11.46 12.54)' d='M8.96 8.29h5M8.96 17.04h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
