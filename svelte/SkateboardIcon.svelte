<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.63c0.55 1.38 1.61 2.07 2.99 2.07h11.03c1.38 0 2.44 -0.69 2.99 -2.07'/><circle cx='7.64' cy='13.84' r='2.53'/><circle cx='16.36' cy='13.84' r='2.53'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='7.64' cy='13.84' r='2.53'/><circle cx='16.36' cy='13.84' r='2.53'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.64' cy='13.84' r='0.83' fill='black' stroke='none'/><circle cx='16.36' cy='13.84' r='0.83' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.64' cy='13.84' r='2.53'/><circle cx='16.36' cy='13.84' r='2.53'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.63c0.55 1.38 1.61 2.07 2.99 2.07h11.03c1.38 0 2.44 -0.69 2.99 -2.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.64' cy='13.84' r='2.53'/><circle cx='16.36' cy='13.84' r='2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.63c0.55 1.38 1.61 2.07 2.99 2.07h11.03c1.38 0 2.44 -0.69 2.99 -2.07'/><circle cx='7.64' cy='13.84' r='2.53'/><circle cx='16.36' cy='13.84' r='2.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
