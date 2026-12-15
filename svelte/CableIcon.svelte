<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3.5' width='5.34' height='4.13' rx='0.97'/><rect x='5.56' y='7.63' width='9.71' height='7.77' rx='2.67'/><path d='M10.42 15.4v1.94A3.16 3.16 0 0 0 13.58 20.5h4.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.72 11.52h3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.75' y='3.5' width='5.34' height='4.13' rx='0.97'/><rect x='5.56' y='7.63' width='9.71' height='7.77' rx='2.67'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.72 11.52h3.4'/><path d='M7.75 7.63h5.34' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3.5' width='5.34' height='4.13' rx='0.97'/><rect x='5.56' y='7.63' width='9.71' height='7.77' rx='2.67'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.42 15.4v1.94A3.16 3.16 0 0 0 13.58 20.5h4.86'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.75' y='3.5' width='5.34' height='4.13' rx='0.97'/><rect x='5.56' y='7.63' width='9.71' height='7.77' rx='2.67'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3.5' width='5.34' height='4.13' rx='0.97'/><rect x='5.56' y='7.63' width='9.71' height='7.77' rx='2.67'/><path d='M10.42 15.4v1.94A3.16 3.16 0 0 0 13.58 20.5h4.86'/><path d='M8.72 11.52h3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
