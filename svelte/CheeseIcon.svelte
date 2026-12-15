<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.1 17.63 4.45a2.15 2.15 0 0 1 2.87 2.01V17.29a2.39 2.39 0 0 1 -2.39 2.39H5.89A2.39 2.39 0 0 1 3.5 17.29z'/><path d='M3.5 10.1h17'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='8.77' cy='14.41' r='1.44'/><circle cx='14.99' cy='15.13' r='1.68'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 10.1 17.63 4.45a2.15 2.15 0 0 1 2.87 2.01V17.29a2.39 2.39 0 0 1 -2.39 2.39H5.89A2.39 2.39 0 0 1 3.5 17.29z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.54 10.1h18.92' stroke-width='1.5'/><circle cx='8.77' cy='14.41' r='1.44' stroke-width='1.6' fill='black'/><circle cx='14.99' cy='15.13' r='1.68' stroke-width='1.6' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.1 17.63 4.45a2.15 2.15 0 0 1 2.87 2.01V17.29a2.39 2.39 0 0 1 -2.39 2.39H5.89A2.39 2.39 0 0 1 3.5 17.29z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 10.1 17.63 4.45a2.15 2.15 0 0 1 2.87 2.01V17.29a2.39 2.39 0 0 1 -2.39 2.39H5.89A2.39 2.39 0 0 1 3.5 17.29z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.1 17.63 4.45a2.15 2.15 0 0 1 2.87 2.01V17.29a2.39 2.39 0 0 1 -2.39 2.39H5.89A2.39 2.39 0 0 1 3.5 17.29z'/><path d='M3.5 10.1h17'/><circle cx='8.77' cy='14.41' r='1.44'/><circle cx='14.99' cy='15.13' r='1.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
