<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.67' width='10.25' height='9.78' rx='3.03'/><path d='M6.06 9.67V7.11a2.56 2.56 0 0 1 5.12 0v2.56'/><rect x='15.14' y='8.28' width='5.36' height='10.25' rx='1.86'/><path d='M8.62 13.4v2.1'/><path d='M17.84 11.3h0.01M17.24 15.26h1.16'/><path d='M11.18 6.65c2.79 0 4.89 1.16 6.66 3.96'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.62 13.4v2.1' stroke-width='2.2'/><path d='M17.84 11.3h0.01' stroke-width='2.4'/><path d='M17.24 15.26h1.16' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.67' width='10.25' height='9.78' rx='3.03'/><rect x='15.14' y='8.28' width='5.36' height='10.25' rx='1.86'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.06 9.67V7.11a2.56 2.56 0 0 1 5.12 0v2.56'/><path d='M11.18 6.65c2.79 0 4.89 1.16 6.66 3.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.67' width='10.25' height='9.78' rx='3.03'/><rect x='15.14' y='8.28' width='5.36' height='10.25' rx='1.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.67' width='10.25' height='9.78' rx='3.03'/><path d='M6.06 9.67V7.11a2.56 2.56 0 0 1 5.12 0v2.56'/><rect x='15.14' y='8.28' width='5.36' height='10.25' rx='1.86'/><path d='M8.62 13.4v2.1'/><path d='M17.84 11.3h0.01M17.24 15.26h1.16'/><path d='M11.18 6.65c2.79 0 4.89 1.16 6.66 3.96'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
