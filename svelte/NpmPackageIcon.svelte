<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='17' height='4.96' rx='2.36'/><path d='M4.92 8.93v7.79A3.31 3.31 0 0 0 8.22 20.03h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.53v4.96M9.88 14.36 12 16.49l2.12 -2.12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.97' width='17' height='4.96' rx='2.36'/><path d='M4.92 8.93v7.79A3.31 3.31 0 0 0 8.22 20.03h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.93z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.53v4.96M9.88 14.36 12 16.49l2.12 -2.12'/><path d='M4.44 8.93h15.11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='17' height='4.96' rx='2.36'/><path d='M4.92 8.93v7.79A3.31 3.31 0 0 0 8.22 20.03h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.93z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.97' width='17' height='4.96' rx='2.36'/><path d='M4.92 8.93v7.79A3.31 3.31 0 0 0 8.22 20.03h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.93z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='17' height='4.96' rx='2.36'/><path d='M4.92 8.93v7.79A3.31 3.31 0 0 0 8.22 20.03h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.93'/><path d='M12 11.53v4.96M9.88 14.36 12 16.49l2.12 -2.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
