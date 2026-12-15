<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.25c0 -1.34 2.3 -2.39 5.03 -2.39s5.03 1.05 5.03 2.39v11.49c0 1.34 -2.3 2.39 -5.03 2.39S3.5 19.09 3.5 17.75z'/><path d='M3.5 6.25c0 1.34 2.3 2.39 5.03 2.39s5.03 -1.05 5.03 -2.39'/><path d='M15.23 12h4.79M17.87 9.37 20.5 12l-2.63 2.63'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 6.25c0 -1.34 2.3 -2.39 5.03 -2.39s5.03 1.05 5.03 2.39v11.49c0 1.34 -2.3 2.39 -5.03 2.39S3.5 19.09 3.5 17.75z'/><path d='M17.87 9.37 20.5 12l-2.63 2.63z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.25c0 1.34 2.3 2.39 5.03 2.39s5.03 -1.05 5.03 -2.39' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.25c0 -1.34 2.3 -2.39 5.03 -2.39s5.03 1.05 5.03 2.39v11.49c0 1.34 -2.3 2.39 -5.03 2.39S3.5 19.09 3.5 17.75z'/><path d='M17.87 9.37 20.5 12l-2.63 2.63z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.23 12h4.79M17.87 9.37 20.5 12l-2.63 2.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.25c0 -1.34 2.3 -2.39 5.03 -2.39s5.03 1.05 5.03 2.39v11.49c0 1.34 -2.3 2.39 -5.03 2.39S3.5 19.09 3.5 17.75z'/><path d='M17.87 9.37 20.5 12l-2.63 2.63z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.25c0 -1.34 2.3 -2.39 5.03 -2.39s5.03 1.05 5.03 2.39v11.49c0 1.34 -2.3 2.39 -5.03 2.39S3.5 19.09 3.5 17.75z'/><path d='M3.5 6.25c0 1.34 2.3 2.39 5.03 2.39s5.03 -1.05 5.03 -2.39'/><path d='M15.23 12h4.79M17.87 9.37 20.5 12l-2.63 2.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
