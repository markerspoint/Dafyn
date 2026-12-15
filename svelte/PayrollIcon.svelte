<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='3.5' width='13.42' height='17' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.46 7.62a2.15 1.88 0 0 0 -2.15 -1.43h-0.54a1.79 1.79 0 0 0 0 3.58h0.45a1.79 1.79 0 0 1 0 3.58h-0.54a2.15 1.88 0 0 1 -2.15 -1.43M12 5.29v0.89M12 13.34v0.89'/><path d='M8.87 17.14h6.26'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.29' y='3.5' width='13.42' height='17' rx='3.13'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.46 7.62a2.15 1.88 0 0 0 -2.15 -1.43h-0.54a1.79 1.79 0 0 0 0 3.58h0.45a1.79 1.79 0 0 1 0 3.58h-0.54a2.15 1.88 0 0 1 -2.15 -1.43M12 5.29v0.89M12 13.34v0.89'/><path d='M8.87 17.14h6.26'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='3.5' width='13.42' height='17' rx='3.13'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.29' y='3.5' width='13.42' height='17' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='3.5' width='13.42' height='17' rx='3.13'/><path d='M14.46 7.62a2.15 1.88 0 0 0 -2.15 -1.43h-0.54a1.79 1.79 0 0 0 0 3.58h0.45a1.79 1.79 0 0 1 0 3.58h-0.54a2.15 1.88 0 0 1 -2.15 -1.43M12 5.29v0.89M12 13.34v0.89'/><path d='M8.87 17.14h6.26'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
