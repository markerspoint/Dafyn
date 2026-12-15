<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.67' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='13.05' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='4.25' y='16.39' width='15.5' height='2.31' rx='1.16'/><path d='M7.82 5.3V7.4M16.18 5.3V7.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.67' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='13.05' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='4.25' y='16.39' width='15.5' height='2.31' rx='1.16'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.82 5.3V7.4M16.18 5.3V7.4' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.67' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='13.05' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='4.25' y='16.39' width='15.5' height='2.31' rx='1.16'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.67' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='13.05' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='4.25' y='16.39' width='15.5' height='2.31' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.67' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='13.05' y='5.3' width='6.28' height='8.8' rx='1.68'/><rect x='4.25' y='16.39' width='15.5' height='2.31' rx='1.16'/><path d='M7.82 5.3V7.4M16.18 5.3V7.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
