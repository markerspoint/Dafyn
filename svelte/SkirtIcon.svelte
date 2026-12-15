<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.75' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.73Q7 7.25 7.5 7.25L16.5 7.25Q17 7.25 17.13 7.73L20.11 18.8Q20.5 20.25 19 20.25L5 20.25Q3.5 20.25 3.89 18.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.25 10 9.25 17.25M13.75 10l1 7.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7' y='3.75' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.73Q7 7.25 7.5 7.25L16.5 7.25Q17 7.25 17.13 7.73L20.11 18.8Q20.5 20.25 19 20.25L5 20.25Q3.5 20.25 3.89 18.8z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7.25h12' stroke-width='1.5'/><path d='M10.25 10 9.25 17.25M13.75 10l1 7.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.75' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.73Q7 7.25 7.5 7.25L16.5 7.25Q17 7.25 17.13 7.73L20.11 18.8Q20.5 20.25 19 20.25L5 20.25Q3.5 20.25 3.89 18.8z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7' y='3.75' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.73Q7 7.25 7.5 7.25L16.5 7.25Q17 7.25 17.13 7.73L20.11 18.8Q20.5 20.25 19 20.25L5 20.25Q3.5 20.25 3.89 18.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.75' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.73Q7 7.25 7.5 7.25L16.5 7.25Q17 7.25 17.13 7.73L20.11 18.8Q20.5 20.25 19 20.25L5 20.25Q3.5 20.25 3.89 18.8z'/><path d='M10.25 10 9.25 17.25M13.75 10l1 7.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
