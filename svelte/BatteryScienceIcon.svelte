<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.11' y='5.6' width='9.78' height='14.9' rx='2.79'/><path d='M10.6 5.36V4.43a0.93 0.93 0 0 1 0.93 -0.93h0.93a0.93 0.93 0 0 1 0.93 0.93v0.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 8.86v3.26M10.37 10.49h3.26M10.37 16.54h3.26'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.11' y='5.6' width='9.78' height='14.9' rx='2.79'/><rect x='10.14' y='3.5' width='3.73' height='2.56' rx='0.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.86v3.26M10.37 10.49h3.26M10.37 16.54h3.26'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.11' y='5.6' width='9.78' height='14.9' rx='2.79'/><rect x='10.14' y='3.5' width='3.73' height='2.56' rx='0.93'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.11' y='5.6' width='9.78' height='14.9' rx='2.79'/><rect x='10.14' y='3.5' width='3.73' height='2.56' rx='0.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.11' y='5.6' width='9.78' height='14.9' rx='2.79'/><path d='M10.6 5.36V4.43a0.93 0.93 0 0 1 0.93 -0.93h0.93a0.93 0.93 0 0 1 0.93 0.93v0.93'/><path d='M12 8.86v3.26M10.37 10.49h3.26M10.37 16.54h3.26'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
