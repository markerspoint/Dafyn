<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.02' width='15.06' height='13.73' rx='3.1'/><path d='M4.47 10.01h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.33L12.91 13.4L15.16 13.63L13.47 15.13L13.95 17.34L12 16.21L10.05 17.34L10.53 15.13L8.84 13.63L11.09 13.4z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.47' y='6.02' width='15.06' height='13.73' rx='3.1'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 10.01h13.29' stroke-width='1.5'/><path d='M12 11.33L12.91 13.4L15.16 13.63L13.47 15.13L13.95 17.34L12 16.21L10.05 17.34L10.53 15.13L8.84 13.63L11.09 13.4z' fill='black' stroke-width='1.4'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.02' width='15.06' height='13.73' rx='3.1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.47' y='6.02' width='15.06' height='13.73' rx='3.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.02' width='15.06' height='13.73' rx='3.1'/><path d='M4.47 10.01h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/><path d='M12 11.33L12.91 13.4L15.16 13.63L13.47 15.13L13.95 17.34L12 16.21L10.05 17.34L10.53 15.13L8.84 13.63L11.09 13.4z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
