<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5l8.14 3.35-8.14 3.35-8.14 -3.35z'/><path d='M9.46 10.92a2.63 2.63 0 1 0 5.08 0'/><path d='M5.78 20.5v-0.24A4.07 4.07 0 0 1 9.85 16.19h4.31a4.07 4.07 0 0 1 4.07 4.07v0.24'/><path d='M20.14 6.85v4.07'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5l8.14 3.35-8.14 3.35-8.14 -3.35z'/><circle cx='12' cy='11.64' r='2.63'/><path d='M5.78 20.5v-0.24A4.07 4.07 0 0 1 9.85 16.19h4.31a4.07 4.07 0 0 1 4.07 4.07v0.24z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 8.91 12 11.69l6.7 -2.78' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5l8.14 3.35-8.14 3.35-8.14 -3.35z'/><circle cx='12' cy='11.64' r='2.63'/><path d='M5.78 20.5v-0.24A4.07 4.07 0 0 1 9.85 16.19h4.31a4.07 4.07 0 0 1 4.07 4.07v0.24z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.14 6.85v4.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5l8.14 3.35-8.14 3.35-8.14 -3.35z'/><circle cx='12' cy='11.64' r='2.63'/><path d='M5.78 20.5v-0.24A4.07 4.07 0 0 1 9.85 16.19h4.31a4.07 4.07 0 0 1 4.07 4.07v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5l8.14 3.35-8.14 3.35-8.14 -3.35z'/><path d='M9.46 10.92a2.63 2.63 0 1 0 5.08 0'/><path d='M5.78 20.5v-0.24A4.07 4.07 0 0 1 9.85 16.19h4.31a4.07 4.07 0 0 1 4.07 4.07v0.24'/><path d='M20.14 6.85v4.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
