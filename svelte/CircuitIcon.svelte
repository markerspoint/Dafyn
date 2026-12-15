<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.26 8.35h2.28l2.51 2.51h0.91M9.26 15.65h5.24'/><circle cx='8.12' cy='8.35' r='1.14'/><circle cx='16.1' cy='10.86' r='1.14'/><circle cx='8.12' cy='15.65' r='1.14'/><circle cx='15.65' cy='15.65' r='1.14'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.26 8.35h2.28l2.51 2.51h0.91M9.26 15.65h5.24' stroke-width='1.8'/><circle cx='8.12' cy='8.35' r='1.14' stroke-width='1.8'/><circle cx='16.1' cy='10.86' r='1.14' stroke-width='1.8'/><circle cx='8.12' cy='15.65' r='1.14' stroke-width='1.8'/><circle cx='15.65' cy='15.65' r='1.14' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/><path d='M9.26 8.35h2.28l2.51 2.51h0.91M9.26 15.65h5.24'/><circle cx='8.12' cy='8.35' r='1.14'/><circle cx='16.1' cy='10.86' r='1.14'/><circle cx='8.12' cy='15.65' r='1.14'/><circle cx='15.65' cy='15.65' r='1.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
