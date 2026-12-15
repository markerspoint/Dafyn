<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5v19M3.77 7.25l16.46 9.5M3.77 16.75l16.46-9.5'/><path d='M12 6.25l-1.59 -1.59M12 6.25l1.59 -1.59M16.98 9.12l0.58 -2.17M16.98 9.12l2.17 0.58M16.98 14.88l2.17 -0.58M16.98 14.88l0.58 2.17M12 17.75l1.59 1.59M12 17.75l-1.59 1.59M7.02 14.88l-0.58 2.17M7.02 14.88l-2.17 -0.58M7.02 9.12l-2.17 0.58M7.02 9.12l-0.58 -2.17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5l3.03 1.75v3.5L12 15.5l-3.03-1.75v-3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5v19M3.77 7.25l16.46 9.5M3.77 16.75l16.46-9.5'/><path d='M12 6.25l-1.59 -1.59M12 6.25l1.59 -1.59M16.98 9.12l0.58 -2.17M16.98 9.12l2.17 0.58M16.98 14.88l2.17 -0.58M16.98 14.88l0.58 2.17M12 17.75l1.59 1.59M12 17.75l-1.59 1.59M7.02 14.88l-0.58 2.17M7.02 14.88l-2.17 -0.58M7.02 9.12l-2.17 0.58M7.02 9.12l-0.58 -2.17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.5l3.03 1.75v3.5L12 15.5l-3.03-1.75v-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5v19M3.77 7.25l16.46 9.5M3.77 16.75l16.46-9.5'/><path d='M12 6.25l-1.59 -1.59M12 6.25l1.59 -1.59M16.98 9.12l0.58 -2.17M16.98 9.12l2.17 0.58M16.98 14.88l2.17 -0.58M16.98 14.88l0.58 2.17M12 17.75l1.59 1.59M12 17.75l-1.59 1.59M7.02 14.88l-0.58 2.17M7.02 14.88l-2.17 -0.58M7.02 9.12l-2.17 0.58M7.02 9.12l-0.58 -2.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
