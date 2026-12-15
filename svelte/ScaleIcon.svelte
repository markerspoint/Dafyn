<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='3.5' width='14.57' height='3.16' rx='1.55'/><path d='M12 6.65V9.81'/><path d='M5.44 9.81h13.11c1.17 0 2.04 1.02 1.89 2.19l-0.78 6.41a2.43 2.43 0 0 1 -2.43 2.09H6.75a2.43 2.43 0 0 1 -2.43 -2.09l-0.78 -6.41C3.4 10.83 4.28 9.81 5.44 9.81z'/><circle cx='12' cy='15.15' r='2.91'/><path d='M12 15.15l1.46 -1.46'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.15' r='2.91' stroke-width='1.8'/><path d='M12 15.15l1.46 -1.46' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='3.5' width='14.57' height='3.16' rx='1.55'/><path d='M5.44 9.81h13.11c1.17 0 2.04 1.02 1.89 2.19l-0.78 6.41a2.43 2.43 0 0 1 -2.43 2.09H6.75a2.43 2.43 0 0 1 -2.43 -2.09l-0.78 -6.41C3.4 10.83 4.28 9.81 5.44 9.81z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.65V9.81'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.71' y='3.5' width='14.57' height='3.16' rx='1.55'/><path d='M5.44 9.81h13.11c1.17 0 2.04 1.02 1.89 2.19l-0.78 6.41a2.43 2.43 0 0 1 -2.43 2.09H6.75a2.43 2.43 0 0 1 -2.43 -2.09l-0.78 -6.41C3.4 10.83 4.28 9.81 5.44 9.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='3.5' width='14.57' height='3.16' rx='1.55'/><path d='M12 6.65V9.81'/><path d='M5.44 9.81h13.11c1.17 0 2.04 1.02 1.89 2.19l-0.78 6.41a2.43 2.43 0 0 1 -2.43 2.09H6.75a2.43 2.43 0 0 1 -2.43 -2.09l-0.78 -6.41C3.4 10.83 4.28 9.81 5.44 9.81z'/><circle cx='12' cy='15.15' r='2.91'/><path d='M12 15.15l1.46 -1.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
