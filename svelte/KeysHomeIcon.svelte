<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 7.93a1.48 1.48 0 0 1 0.54 -1.13l3.45 -2.96a1.48 1.48 0 0 1 1.87 0l3.45 2.96a1.48 1.48 0 0 1 0.54 1.13V11.13a1.48 1.48 0 0 1 -1.48 1.48h-6.9A1.48 1.48 0 0 1 7.07 11.13z'/><circle cx='12' cy='8.92' r='0.99'/><path d='M12 12.61v7.89M12 16.56h2.47M12 19.52h1.97'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.92' r='0.99' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 7.93a1.48 1.48 0 0 1 0.54 -1.13l3.45 -2.96a1.48 1.48 0 0 1 1.87 0l3.45 2.96a1.48 1.48 0 0 1 0.54 1.13V11.13a1.48 1.48 0 0 1 -1.48 1.48h-6.9A1.48 1.48 0 0 1 7.07 11.13z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.61v7.89M12 16.56h2.47M12 19.52h1.97'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.07 7.93a1.48 1.48 0 0 1 0.54 -1.13l3.45 -2.96a1.48 1.48 0 0 1 1.87 0l3.45 2.96a1.48 1.48 0 0 1 0.54 1.13V11.13a1.48 1.48 0 0 1 -1.48 1.48h-6.9A1.48 1.48 0 0 1 7.07 11.13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 7.93a1.48 1.48 0 0 1 0.54 -1.13l3.45 -2.96a1.48 1.48 0 0 1 1.87 0l3.45 2.96a1.48 1.48 0 0 1 0.54 1.13V11.13a1.48 1.48 0 0 1 -1.48 1.48h-6.9A1.48 1.48 0 0 1 7.07 11.13z'/><circle cx='12' cy='8.92' r='0.99'/><path d='M12 12.61v7.89M12 16.56h2.47M12 19.52h1.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
