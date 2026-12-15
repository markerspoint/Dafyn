<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='17' height='10.39' rx='2.83'/><rect x='12.47' y='3.97' width='6.61' height='3.78' rx='1.42'/><path d='M15.78 7.75v1.89'/><path d='M3.5 16.25h17'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.28 12.94h0.01M10.58 12.94h0.01M13.89 12.94h0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='9.64' width='17' height='10.39' rx='2.83'/><rect x='12.47' y='3.97' width='6.61' height='3.78' rx='1.42'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 12.94h0.01M10.58 12.94h0.01M13.89 12.94h0.01' stroke-width='2.4'/><path d='M3.5 16.25h17'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='17' height='10.39' rx='2.83'/><rect x='12.47' y='3.97' width='6.61' height='3.78' rx='1.42'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.78 7.75v1.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.64' width='17' height='10.39' rx='2.83'/><rect x='12.47' y='3.97' width='6.61' height='3.78' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='17' height='10.39' rx='2.83'/><rect x='12.47' y='3.97' width='6.61' height='3.78' rx='1.42'/><path d='M15.78 7.75v1.89'/><path d='M7.28 12.94h0.01M10.58 12.94h0.01M13.89 12.94h0.01'/><path d='M3.5 16.25h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
