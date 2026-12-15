<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='10.39' rx='1.65'/><rect x='9.64' y='3.5' width='4.72' height='5.19' fill='currentColor' stroke='none'/><rect x='4.92' y='8.7' width='4.72' height='5.19' fill='currentColor' stroke='none'/><rect x='14.36' y='8.7' width='4.72' height='5.19' fill='currentColor' stroke='none'/><path d='M4.92 3.5v17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.92' y='3.5' width='14.17' height='10.39' rx='1.65'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='4.72' height='5.19' fill='black' stroke='none'/><rect x='14.36' y='3.5' width='4.72' height='5.19' fill='black' stroke='none'/><rect x='9.64' y='8.7' width='4.72' height='5.19' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='10.39' rx='1.65'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 3.5v17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.92' y='3.5' width='14.17' height='10.39' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='10.39' rx='1.65'/><rect x='9.64' y='3.5' width='4.72' height='5.19' fill='currentColor' stroke='none'/><rect x='4.92' y='8.7' width='4.72' height='5.19' fill='currentColor' stroke='none'/><rect x='14.36' y='8.7' width='4.72' height='5.19' fill='currentColor' stroke='none'/><path d='M4.92 3.5v17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
