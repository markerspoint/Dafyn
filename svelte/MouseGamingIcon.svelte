<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 0 5.37 2.33 5.37 5.59v5.82c0 3.13 -2.24 5.59 -5.37 5.59s-5.37 -2.46 -5.37 -5.59v-5.82C6.63 5.83 8.78 3.5 12 3.5z'/><path d='M6.63 12.22l2.01 1.34v2.68M17.37 12.22l-2.01 1.34v2.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 6.86v2.68'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5c3.22 0 5.37 2.33 5.37 5.59v5.82c0 3.13 -2.24 5.59 -5.37 5.59s-5.37 -2.46 -5.37 -5.59v-5.82C6.63 5.83 8.78 3.5 12 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.86v2.68'/><path d='M6.63 12.22l2.01 1.34v2.68M17.37 12.22l-2.01 1.34v2.68' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 0 5.37 2.33 5.37 5.59v5.82c0 3.13 -2.24 5.59 -5.37 5.59s-5.37 -2.46 -5.37 -5.59v-5.82C6.63 5.83 8.78 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.22 0 5.37 2.33 5.37 5.59v5.82c0 3.13 -2.24 5.59 -5.37 5.59s-5.37 -2.46 -5.37 -5.59v-5.82C6.63 5.83 8.78 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 0 5.37 2.33 5.37 5.59v5.82c0 3.13 -2.24 5.59 -5.37 5.59s-5.37 -2.46 -5.37 -5.59v-5.82C6.63 5.83 8.78 3.5 12 3.5z'/><path d='M12 6.86v2.68'/><path d='M6.63 12.22l2.01 1.34v2.68M17.37 12.22l-2.01 1.34v2.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
