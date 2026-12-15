<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.66' y='6.17' width='10.69' height='11.66' rx='3.4'/><path d='M9.09 6.17V3.5h5.83V6.17M9.09 17.83v2.67h5.83V17.83'/><path d='M8.84 12.49h1.7l0.97 -1.94 1.46 3.89 0.97 -1.94h1.21'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.66' y='6.17' width='10.69' height='11.66' rx='3.4'/><rect x='9.09' y='3.5' width='5.83' height='17' rx='0.97'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.84 12.49h1.7l0.97 -1.94 1.46 3.89 0.97 -1.94h1.21' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.66' y='6.17' width='10.69' height='11.66' rx='3.4'/><rect x='9.09' y='3.5' width='5.83' height='17' rx='0.97'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.66' y='6.17' width='10.69' height='11.66' rx='3.4'/><rect x='9.09' y='3.5' width='5.83' height='17' rx='0.97'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.66' y='6.17' width='10.69' height='11.66' rx='3.4'/><path d='M9.09 6.17V3.5h5.83V6.17M9.09 17.83v2.67h5.83V17.83'/><path d='M8.84 12.49h1.7l0.97 -1.94 1.46 3.89 0.97 -1.94h1.21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
