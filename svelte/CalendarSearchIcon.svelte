<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.53 11.02V9.78a3.99 3.99 0 0 0 -3.99 -3.99H8.46a3.99 3.99 0 0 0 -3.99 3.99V15.76a3.99 3.99 0 0 0 3.99 3.99h2.35'/><path d='M4.47 10.23h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/><circle cx='15.54' cy='15.76' r='2.66'/><path d='M17.54 17.76l1.99 1.99'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.47 10.23h15.06' stroke-width='1.5'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1' stroke-width='3.75'/><circle cx='15.54' cy='15.76' r='2.66' stroke-width='5.5' fill='black'/><path d='M17.54 17.76l1.99 1.99' stroke-width='5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.54' cy='15.76' r='2.66'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/><path d='M17.54 17.76l1.99 1.99'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.53 11.02V9.78a3.99 3.99 0 0 0 -3.99 -3.99H8.46a3.99 3.99 0 0 0 -3.99 3.99V15.76a3.99 3.99 0 0 0 3.99 3.99h2.35'/><path d='M4.47 10.23h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/><circle cx='15.54' cy='15.76' r='2.66'/><path d='M17.54 17.76l1.99 1.99'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
