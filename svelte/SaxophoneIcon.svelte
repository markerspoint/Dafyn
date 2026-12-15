<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 6.5V15A5.5 5.5 0 0 0 17.75 15V10.25L20.5 6.75H13.25L14.25 10.25V15A2 2 0 0 1 10.25 15V6.5z'/><path d='M8.5 6.5C8.5 4 7.25 3.25 4.5 3.25'/><path d='M8.5 9.5h.01M8.5 12.5h.01M8.5 15.5h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9.5h.01M8.5 12.5h.01M8.5 15.5h.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 6.5V15A5.5 5.5 0 0 0 17.75 15V10.25L20.5 6.75H13.25L14.25 10.25V15A2 2 0 0 1 10.25 15V6.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 6.5C8.5 4 7.25 3.25 4.5 3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 6.5V15A5.5 5.5 0 0 0 17.75 15V10.25L20.5 6.75H13.25L14.25 10.25V15A2 2 0 0 1 10.25 15V6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 6.5V15A5.5 5.5 0 0 0 17.75 15V10.25L20.5 6.75H13.25L14.25 10.25V15A2 2 0 0 1 10.25 15V6.5z'/><path d='M8.5 6.5C8.5 4 7.25 3.25 4.5 3.25'/><path d='M8.5 9.5h.01M8.5 12.5h.01M8.5 15.5h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
