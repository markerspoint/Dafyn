<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.51 12C5.57 7.87 8.56 5.8 12 5.8S18.43 7.87 20.49 12c-2.07 4.13 -5.05 6.2 -8.49 6.2S5.57 16.13 3.51 12z'/><path d='M4.65 4.65l14.69 14.69'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='12' r='2.75'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.51 12C5.57 7.87 8.56 5.8 12 5.8S18.43 7.87 20.49 12c-2.07 4.13 -5.05 6.2 -8.49 6.2S5.57 16.13 3.51 12z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><path d='M4.65 4.65l14.69 14.69' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.51 12C5.57 7.87 8.56 5.8 12 5.8S18.43 7.87 20.49 12c-2.07 4.13 -5.05 6.2 -8.49 6.2S5.57 16.13 3.51 12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 4.65l14.69 14.69'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.51 12C5.57 7.87 8.56 5.8 12 5.8S18.43 7.87 20.49 12c-2.07 4.13 -5.05 6.2 -8.49 6.2S5.57 16.13 3.51 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.51 12C5.57 7.87 8.56 5.8 12 5.8S18.43 7.87 20.49 12c-2.07 4.13 -5.05 6.2 -8.49 6.2S5.57 16.13 3.51 12z'/><circle cx='12' cy='12' r='2.75'/><path d='M4.65 4.65l14.69 14.69'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
