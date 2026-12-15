<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 6.49V6.72a3.22 3.22 0 0 1 3.22 -3.22h4.36a3.22 3.22 0 0 1 3.22 3.22v7.12a3.22 3.22 0 0 1 -3.22 3.22h-0.69'/><rect x='4.88' y='6.49' width='11.49' height='14.01' rx='3.22'/><path d='M8.09 12.46h5.05M8.09 15.68h2.76'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.27' y='4.88' width='14.7' height='17.23' rx='4.82' stroke-width='1.5'/><path d='M8.09 12.46h5.05M8.09 15.68h2.76'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 6.49V6.72a3.22 3.22 0 0 1 3.22 -3.22h4.36a3.22 3.22 0 0 1 3.22 3.22v7.12a3.22 3.22 0 0 1 -3.22 3.22h-0.69V9.7a3.22 3.22 0 0 0 -3.22 -3.22z'/><rect x='4.88' y='6.49' width='11.49' height='14.01' rx='3.22'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.32 6.49V6.72a3.22 3.22 0 0 1 3.22 -3.22h4.36a3.22 3.22 0 0 1 3.22 3.22v7.12a3.22 3.22 0 0 1 -3.22 3.22h-0.69V9.7a3.22 3.22 0 0 0 -3.22 -3.22z'/><rect x='4.88' y='6.49' width='11.49' height='14.01' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 6.49V6.72a3.22 3.22 0 0 1 3.22 -3.22h4.36a3.22 3.22 0 0 1 3.22 3.22v7.12a3.22 3.22 0 0 1 -3.22 3.22h-0.69'/><rect x='4.88' y='6.49' width='11.49' height='14.01' rx='3.22'/><path d='M8.09 12.46h5.05M8.09 15.68h2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
