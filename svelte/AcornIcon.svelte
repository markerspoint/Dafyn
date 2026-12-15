<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.29 10.66C5.29 7.75 8.2 5.96 12 5.96s6.71 1.79 6.71 4.7z'/><path d='M6.63 10.66h10.74v0.67c0 4.25 -2.46 7.38 -5.37 9.17-2.91 -1.79 -5.37 -4.92 -5.37 -9.17z'/><path d='M12 5.96c0 -1.12 0.45 -2.01 1.57 -2.46'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.29 10.66C5.29 7.75 8.2 5.96 12 5.96s6.71 1.79 6.71 4.7z'/><path d='M6.63 10.66h10.74v0.67c0 4.25 -2.46 7.38 -5.37 9.17-2.91 -1.79 -5.37 -4.92 -5.37 -9.17z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.29 10.66h13.42' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.29 10.66C5.29 7.75 8.2 5.96 12 5.96s6.71 1.79 6.71 4.7z'/><path d='M6.63 10.66h10.74v0.67c0 4.25 -2.46 7.38 -5.37 9.17-2.91 -1.79 -5.37 -4.92 -5.37 -9.17z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.96c0 -1.12 0.45 -2.01 1.57 -2.46'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.29 10.66C5.29 7.75 8.2 5.96 12 5.96s6.71 1.79 6.71 4.7z'/><path d='M6.63 10.66h10.74v0.67c0 4.25 -2.46 7.38 -5.37 9.17-2.91 -1.79 -5.37 -4.92 -5.37 -9.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.29 10.66C5.29 7.75 8.2 5.96 12 5.96s6.71 1.79 6.71 4.7z'/><path d='M6.63 10.66h10.74v0.67c0 4.25 -2.46 7.38 -5.37 9.17-2.91 -1.79 -5.37 -4.92 -5.37 -9.17z'/><path d='M12 5.96c0 -1.12 0.45 -2.01 1.57 -2.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
