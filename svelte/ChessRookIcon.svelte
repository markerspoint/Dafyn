<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.73' y='3.5' width='10.54' height='5.03' rx='1.44'/><path d='M8.65 8.53l0.72 8.38M15.35 8.53l-0.72 8.38'/><rect x='5.77' y='16.91' width='12.45' height='3.59' rx='1.8'/><path d='M10.32 3.5v2.15M13.68 3.5v2.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.73' y='3.5' width='10.54' height='5.03' rx='1.44'/><path d='M8.65 8.53h6.7l-0.72 8.38h-5.27z'/><rect x='5.77' y='16.91' width='12.45' height='3.59' rx='1.8'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.69 16.91h8.62' stroke-width='1.5'/><path d='M10.32 1.82v3.83M13.68 1.82v3.83' stroke-width='1.8'/><path d='M7.69 8.53h8.62' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.73' y='3.5' width='10.54' height='5.03' rx='1.44'/><path d='M8.65 8.53h6.7l-0.72 8.38h-5.27z'/><rect x='5.77' y='16.91' width='12.45' height='3.59' rx='1.8'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.73' y='3.5' width='10.54' height='5.03' rx='1.44'/><path d='M8.65 8.53h6.7l-0.72 8.38h-5.27z'/><rect x='5.77' y='16.91' width='12.45' height='3.59' rx='1.8'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.73' y='3.5' width='10.54' height='5.03' rx='1.44'/><path d='M8.65 8.53l0.72 8.38M15.35 8.53l-0.72 8.38'/><rect x='5.77' y='16.91' width='12.45' height='3.59' rx='1.8'/><path d='M10.32 3.5v2.15M13.68 3.5v2.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
