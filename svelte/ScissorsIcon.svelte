<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.65' cy='7.39' r='3.16'/><circle cx='6.65' cy='16.61' r='3.16'/><path d='M9.42 8.99 20.5 16.61M9.42 15.01 20.5 7.39'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.65 4.23a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/><path d='M6.65 13.46a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.65' cy='7.39' r='0.97' fill='black'/><circle cx='6.65' cy='16.61' r='0.97' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.65 4.23a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/><path d='M6.65 13.46a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 8.99 20.5 16.61M9.42 15.01 20.5 7.39'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.65 4.23a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/><path d='M6.65 13.46a3.16 3.16 0 1 1 0 6.31 3.16 3.16 0 0 1 0 -6.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.65' cy='7.39' r='3.16'/><circle cx='6.65' cy='16.61' r='3.16'/><path d='M9.42 8.99 20.5 16.61M9.42 15.01 20.5 7.39'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
