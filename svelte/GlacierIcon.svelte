<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.47 5.07 8.53 8.87 5.62 12.67 7.41 16.47 4.51 20.5 8.98V15.47z'/><path d='M3.5 18.82c1.34 -0.89 2.91 -0.89 4.25 0s2.91 0.89 4.25 0 2.91 -0.89 4.25 0 2.91 0.89 4.25 0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.87 8.98v3.13M12.67 10.55v3.58M16.47 8.31v3.13'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 15.47 5.07 8.53 8.87 5.62 12.67 7.41 16.47 4.51 20.5 8.98V15.47z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 8.98v3.13M12.67 10.55v3.58M16.47 8.31v3.13' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.47 5.07 8.53 8.87 5.62 12.67 7.41 16.47 4.51 20.5 8.98V15.47z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.82c1.34 -0.89 2.91 -0.89 4.25 0s2.91 0.89 4.25 0 2.91 -0.89 4.25 0 2.91 0.89 4.25 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15.47 5.07 8.53 8.87 5.62 12.67 7.41 16.47 4.51 20.5 8.98V15.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.47 5.07 8.53 8.87 5.62 12.67 7.41 16.47 4.51 20.5 8.98V15.47z'/><path d='M8.87 8.98v3.13M12.67 10.55v3.58M16.47 8.31v3.13'/><path d='M3.5 18.82c1.34 -0.89 2.91 -0.89 4.25 0s2.91 0.89 4.25 0 2.91 -0.89 4.25 0 2.91 0.89 4.25 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
