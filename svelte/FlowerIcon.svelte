<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.04 4.92A3 3 0 0 1 14.96 4.92A3 3 0 0 1 16.79 10.56A3 3 0 0 1 12 14.04A3 3 0 0 1 7.21 10.56A3 3 0 0 1 9.04 4.92z'/><circle cx='12' cy='9' r='1.75'/><path d='M12 15.25V21.25'/><path d='M12 19.25c0-2.25 1.75-3.75 4.5-3.75 0 2.25-1.75 3.75-4.5 3.75z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9' r='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.04 4.92A3 3 0 0 1 14.96 4.92A3 3 0 0 1 16.79 10.56A3 3 0 0 1 12 14.04A3 3 0 0 1 7.21 10.56A3 3 0 0 1 9.04 4.92z'/><path d='M12 19.25c0-2.25 1.75-3.75 4.5-3.75 0 2.25-1.75 3.75-4.5 3.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.25V21.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.04 4.92A3 3 0 0 1 14.96 4.92A3 3 0 0 1 16.79 10.56A3 3 0 0 1 12 14.04A3 3 0 0 1 7.21 10.56A3 3 0 0 1 9.04 4.92z'/><path d='M12 19.25c0-2.25 1.75-3.75 4.5-3.75 0 2.25-1.75 3.75-4.5 3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.04 4.92A3 3 0 0 1 14.96 4.92A3 3 0 0 1 16.79 10.56A3 3 0 0 1 12 14.04A3 3 0 0 1 7.21 10.56A3 3 0 0 1 9.04 4.92z'/><circle cx='12' cy='9' r='1.75'/><path d='M12 15.25V21.25'/><path d='M12 19.25c0-2.25 1.75-3.75 4.5-3.75 0 2.25-1.75 3.75-4.5 3.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
