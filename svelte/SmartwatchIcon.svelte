<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='6.1' width='11.81' height='11.81' rx='3.78'/><path d='M8.93 7.04 9.64 3.5h4.72l0.71 3.54M8.93 16.96 9.64 20.5h4.72l0.71 -3.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.93 12.24h1.65l1.04 -1.89 1.51 3.78 1.04 -1.89h1.13'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.1' y='6.1' width='11.81' height='11.81' rx='3.78'/><path d='M8.93 7.04 9.64 3.5h4.72l0.71 3.54zM8.93 16.96 9.64 20.5h4.72l0.71 -3.54z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 12.24h1.65l1.04 -1.89 1.51 3.78 1.04 -1.89h1.13' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='6.1' width='11.81' height='11.81' rx='3.78'/><path d='M8.93 7.04 9.64 3.5h4.72l0.71 3.54zM8.93 16.96 9.64 20.5h4.72l0.71 -3.54z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.1' y='6.1' width='11.81' height='11.81' rx='3.78'/><path d='M8.93 7.04 9.64 3.5h4.72l0.71 3.54zM8.93 16.96 9.64 20.5h4.72l0.71 -3.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='6.1' width='11.81' height='11.81' rx='3.78'/><path d='M8.93 7.04 9.64 3.5h4.72l0.71 3.54M8.93 16.96 9.64 20.5h4.72l0.71 -3.54'/><path d='M8.93 12.24h1.65l1.04 -1.89 1.51 3.78 1.04 -1.89h1.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
