<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.96' y='8.96' width='6.09' height='6.09' rx='1.52'/><path d='M5.07 10.14A7.18 7.18 0 0 1 18.93 10.14M18.93 13.86A7.18 7.18 0 0 1 5.07 13.86'/><path d='M19.75 7.89L18.93 10.14L17.1 8.61M4.25 16.11L5.07 13.86L6.9 15.39'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='8.96' y='8.96' width='6.09' height='6.09' rx='1.52'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.39v1.74' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.96' y='8.96' width='6.09' height='6.09' rx='1.52'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.07 10.14A7.18 7.18 0 0 1 18.93 10.14M18.93 13.86A7.18 7.18 0 0 1 5.07 13.86'/><path d='M19.75 7.89L18.93 10.14L17.1 8.61M4.25 16.11L5.07 13.86L6.9 15.39'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.96' y='8.96' width='6.09' height='6.09' rx='1.52'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.96' y='8.96' width='6.09' height='6.09' rx='1.52'/><path d='M5.07 10.14A7.18 7.18 0 0 1 18.93 10.14M18.93 13.86A7.18 7.18 0 0 1 5.07 13.86'/><path d='M19.75 7.89L18.93 10.14L17.1 8.61M4.25 16.11L5.07 13.86L6.9 15.39'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
