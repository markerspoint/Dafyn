<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.42 11.56V8.24a3.99 3.99 0 0 0 -3.99 -3.99H8.35A3.99 3.99 0 0 0 4.36 8.24v7.53A3.99 3.99 0 0 0 8.35 19.75h3.76'/><path d='M17.2 14.66v4.87M14.77 17.1h4.87'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='14.33' cy='8.68' r='1.55'/><path d='M5.25 16.65l3.45 -3.32a1.42 1.42 0 0 1 1.95 0l2.13 2.04'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.36' y='4.25' width='15.06' height='15.5' rx='3.99'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.2' cy='17.1' r='4.43' fill='black' stroke='none'/><circle cx='14.33' cy='8.68' r='1.55' fill='black'/><path d='M5.25 16.65l3.45 -3.32a1.42 1.42 0 0 1 1.95 0l2.13 2.04'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.36' y='4.25' width='15.06' height='15.5' rx='3.99'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.2 14.66v4.87M14.77 17.1h4.87'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.36' y='4.25' width='15.06' height='15.5' rx='3.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.42 11.56V8.24a3.99 3.99 0 0 0 -3.99 -3.99H8.35A3.99 3.99 0 0 0 4.36 8.24v7.53A3.99 3.99 0 0 0 8.35 19.75h3.76'/><circle cx='14.33' cy='8.68' r='1.55'/><path d='M5.25 16.65l3.45 -3.32a1.42 1.42 0 0 1 1.95 0l2.13 2.04'/><path d='M17.2 14.66v4.87M14.77 17.1h4.87'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
