<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.18A7.75 2.74 0 0 1 19.75 10.18V17.02A7.75 2.74 0 0 1 4.25 17.02z'/><path d='M4.25 10.18A7.75 2.74 0 0 0 19.75 10.18M8.35 14.51v4.1M12 14.97v4.33M15.65 14.51v4.1'/><path d='M9.72 9.04 6.07 4.25M14.28 9.04l3.65 -4.79'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 10.18A7.75 2.74 0 0 1 19.75 10.18V17.02A7.75 2.74 0 0 1 4.25 17.02z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.18A7.75 2.74 0 0 0 19.75 10.18M8.35 14.51v4.1M12 14.97v4.33M15.65 14.51v4.1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.18A7.75 2.74 0 0 1 19.75 10.18V17.02A7.75 2.74 0 0 1 4.25 17.02z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.72 9.04 6.07 4.25M14.28 9.04l3.65 -4.79'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 10.18A7.75 2.74 0 0 1 19.75 10.18V17.02A7.75 2.74 0 0 1 4.25 17.02z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.18A7.75 2.74 0 0 1 19.75 10.18V17.02A7.75 2.74 0 0 1 4.25 17.02z'/><path d='M4.25 10.18A7.75 2.74 0 0 0 19.75 10.18M8.35 14.51v4.1M12 14.97v4.33M15.65 14.51v4.1'/><path d='M9.72 9.04 6.07 4.25M14.28 9.04l3.65 -4.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
