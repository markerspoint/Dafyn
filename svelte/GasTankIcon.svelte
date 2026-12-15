<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.65 8.25 9.65 4.25h7.75A2.35 2.35 0 0 1 19.75 6.6v10.8a2.35 2.35 0 0 1 -2.35 2.35h-9.39A2.35 2.35 0 0 1 5.65 17.41z'/><path d='M5.89 6.13 4.25 4.49'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12.7 7.31h3.76'/><path d='M10.35 11.53l4.7 4.7M15.05 11.53l-4.7 4.7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.65 8.25 9.65 4.25h7.75A2.35 2.35 0 0 1 19.75 6.6v10.8a2.35 2.35 0 0 1 -2.35 2.35h-9.39A2.35 2.35 0 0 1 5.65 17.41z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.7 7.31h3.76' stroke-width='1.75'/><path d='M10.35 11.53l4.7 4.7M15.05 11.53l-4.7 4.7' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.65 8.25 9.65 4.25h7.75A2.35 2.35 0 0 1 19.75 6.6v10.8a2.35 2.35 0 0 1 -2.35 2.35h-9.39A2.35 2.35 0 0 1 5.65 17.41z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.89 6.13 4.25 4.49'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.65 8.25 9.65 4.25h7.75A2.35 2.35 0 0 1 19.75 6.6v10.8a2.35 2.35 0 0 1 -2.35 2.35h-9.39A2.35 2.35 0 0 1 5.65 17.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.65 8.25 9.65 4.25h7.75A2.35 2.35 0 0 1 19.75 6.6v10.8a2.35 2.35 0 0 1 -2.35 2.35h-9.39A2.35 2.35 0 0 1 5.65 17.41z'/><path d='M12.7 7.31h3.76'/><path d='M10.35 11.53l4.7 4.7M15.05 11.53l-4.7 4.7'/><path d='M5.89 6.13 4.25 4.49'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
