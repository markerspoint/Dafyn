<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.35a4.1 4.1 0 0 1 4.1 -4.1h7.29A4.1 4.1 0 0 1 19.75 8.35v5.93l-5.47 5.47H8.35A4.1 4.1 0 0 1 4.25 15.65z'/><path d='M19.52 14.28h-2.96a2.28 2.28 0 0 0 -2.28 2.28v2.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.35 9.26h7.29M8.35 12.46h3.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 8.35a4.1 4.1 0 0 1 4.1 -4.1h7.29A4.1 4.1 0 0 1 19.75 8.35v5.93l-5.47 5.47H8.35A4.1 4.1 0 0 1 4.25 15.65z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.52 14.28h-2.96a2.28 2.28 0 0 0 -2.28 2.28v2.96' stroke-width='1.75'/><path d='M8.35 9.26h7.29M8.35 12.46h3.65'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.35a4.1 4.1 0 0 1 4.1 -4.1h7.29A4.1 4.1 0 0 1 19.75 8.35v5.93l-5.47 5.47H8.35A4.1 4.1 0 0 1 4.25 15.65z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 8.35a4.1 4.1 0 0 1 4.1 -4.1h7.29A4.1 4.1 0 0 1 19.75 8.35v5.93l-5.47 5.47H8.35A4.1 4.1 0 0 1 4.25 15.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.35a4.1 4.1 0 0 1 4.1 -4.1h7.29A4.1 4.1 0 0 1 19.75 8.35v5.93l-5.47 5.47H8.35A4.1 4.1 0 0 1 4.25 15.65z'/><path d='M19.52 14.28h-2.96a2.28 2.28 0 0 0 -2.28 2.28v2.96'/><path d='M8.35 9.26h7.29M8.35 12.46h3.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
