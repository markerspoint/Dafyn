<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 6.69c0 -1.42 2.97 -2.44 6.64 -2.44S18.64 5.27 18.64 6.69v10.63c0 1.42 -2.97 2.44 -6.64 2.44S5.36 18.73 5.36 17.31z'/><path d='M5.36 6.69c0 1.42 2.97 2.44 6.64 2.44S18.64 8.1 18.64 6.69'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12.89 10.89 10.45 14.21h3.1l-2.44 3.32'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.36 6.69c0 -1.42 2.97 -2.44 6.64 -2.44S18.64 5.27 18.64 6.69v10.63c0 1.42 -2.97 2.44 -6.64 2.44S5.36 18.73 5.36 17.31z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 6.69c0 1.42 2.97 2.44 6.64 2.44S18.64 8.1 18.64 6.69' stroke-width='1.5'/><path d='M12.89 10.89 10.45 14.21h3.1l-2.44 3.32'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 6.69c0 -1.42 2.97 -2.44 6.64 -2.44S18.64 5.27 18.64 6.69v10.63c0 1.42 -2.97 2.44 -6.64 2.44S5.36 18.73 5.36 17.31z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.36 6.69c0 -1.42 2.97 -2.44 6.64 -2.44S18.64 5.27 18.64 6.69v10.63c0 1.42 -2.97 2.44 -6.64 2.44S5.36 18.73 5.36 17.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 6.69c0 -1.42 2.97 -2.44 6.64 -2.44S18.64 5.27 18.64 6.69v10.63c0 1.42 -2.97 2.44 -6.64 2.44S5.36 18.73 5.36 17.31z'/><path d='M5.36 6.69c0 1.42 2.97 2.44 6.64 2.44S18.64 8.1 18.64 6.69'/><path d='M12.89 10.89 10.45 14.21h3.1l-2.44 3.32'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
