<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='15' height='11' rx='1.75'/><rect x='10' y='3.5' width='5' height='5.5' fill='currentColor' stroke='none'/><rect x='5' y='9' width='5' height='5.5' fill='currentColor' stroke='none'/><rect x='15' y='9' width='5' height='5.5' fill='currentColor' stroke='none'/><path d='M5 3.5v18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='5' height='5.5' fill='black' stroke='none'/><rect x='15' y='3.5' width='5' height='5.5' fill='black' stroke='none'/><rect x='10' y='9' width='5' height='5.5' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='15' height='11' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.5v18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='3.5' width='15' height='11' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='15' height='11' rx='1.75'/><rect x='10' y='3.5' width='5' height='5.5' fill='currentColor' stroke='none'/><rect x='5' y='9' width='5' height='5.5' fill='currentColor' stroke='none'/><rect x='15' y='9' width='5' height='5.5' fill='currentColor' stroke='none'/><path d='M5 3.5v18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
