<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.59 1.68 2.49 2.81 2.49 3.85a2.49 2.49 0 0 1 -4.99 0c0 -1.04 0.91 -2.18 2.49 -3.85z'/><rect x='7.47' y='11.66' width='9.07' height='8.84' rx='2.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.41 14.15v3.17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5c1.59 1.68 2.49 2.81 2.49 3.85a2.49 2.49 0 0 1 -4.99 0c0 -1.04 0.91 -2.18 2.49 -3.85z'/><rect x='7.47' y='11.66' width='9.07' height='8.84' rx='2.72'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.41 14.15v3.17' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.59 1.68 2.49 2.81 2.49 3.85a2.49 2.49 0 0 1 -4.99 0c0 -1.04 0.91 -2.18 2.49 -3.85z'/><rect x='7.47' y='11.66' width='9.07' height='8.84' rx='2.72'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c1.59 1.68 2.49 2.81 2.49 3.85a2.49 2.49 0 0 1 -4.99 0c0 -1.04 0.91 -2.18 2.49 -3.85z'/><rect x='7.47' y='11.66' width='9.07' height='8.84' rx='2.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.59 1.68 2.49 2.81 2.49 3.85a2.49 2.49 0 0 1 -4.99 0c0 -1.04 0.91 -2.18 2.49 -3.85z'/><rect x='7.47' y='11.66' width='9.07' height='8.84' rx='2.72'/><path d='M10.41 14.15v3.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
