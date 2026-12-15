<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.2 13.94c0 -3.8 0.89 -7.16 3.8 -7.16s3.8 3.36 3.8 7.16z'/><path d='M3.5 14.61c1.79 1.7 4.7 2.59 8.5 2.59s6.71 -0.89 8.5 -2.59c-2.46 -0.81 -5.37 -1.25 -8.5 -1.25s-6.04 0.45 -8.5 1.25z'/><path d='M8.42 11.7h7.16'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.2 13.94c0 -3.8 0.89 -7.16 3.8 -7.16s3.8 3.36 3.8 7.16z'/><path d='M3.5 14.61c1.79 1.7 4.7 2.59 8.5 2.59s6.71 -0.89 8.5 -2.59c-2.46 -0.81 -5.37 -1.25 -8.5 -1.25s-6.04 0.45 -8.5 1.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 11.7h7.16'/><path d='M7.97 13.72h8.05' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.2 13.94c0 -3.8 0.89 -7.16 3.8 -7.16s3.8 3.36 3.8 7.16z'/><path d='M3.5 14.61c1.79 1.7 4.7 2.59 8.5 2.59s6.71 -0.89 8.5 -2.59c-2.46 -0.81 -5.37 -1.25 -8.5 -1.25s-6.04 0.45 -8.5 1.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.2 13.94c0 -3.8 0.89 -7.16 3.8 -7.16s3.8 3.36 3.8 7.16z'/><path d='M3.5 14.61c1.79 1.7 4.7 2.59 8.5 2.59s6.71 -0.89 8.5 -2.59c-2.46 -0.81 -5.37 -1.25 -8.5 -1.25s-6.04 0.45 -8.5 1.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.2 13.94c0 -3.8 0.89 -7.16 3.8 -7.16s3.8 3.36 3.8 7.16z'/><path d='M3.5 14.61c1.79 1.7 4.7 2.59 8.5 2.59s6.71 -0.89 8.5 -2.59c-2.46 -0.81 -5.37 -1.25 -8.5 -1.25s-6.04 0.45 -8.5 1.25z'/><path d='M8.42 11.7h7.16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
