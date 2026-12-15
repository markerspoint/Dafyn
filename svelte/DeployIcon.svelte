<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 2 4.5 5.25 4.5 9.25v4.25h-9V12c0-4 1.5-7.25 4.5-9.25z'/><path d='M7.5 12.5 4.75 15.25v3.5l2.75-1.75zM16.5 12.5l2.75 2.75v3.5l-2.75-1.75z'/><circle cx='12' cy='9.25' r='1.75'/><path d='M10.5 19 12 21.25 13.5 19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 2 4.5 5.25 4.5 9.25v4.25h-9V12c0-4 1.5-7.25 4.5-9.25z'/><path d='M7.5 12.5 4.75 15.25v3.5l2.75-1.75zM16.5 12.5l2.75 2.75v3.5l-2.75-1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 19 12 21.25 13.5 19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3 2 4.5 5.25 4.5 9.25v4.25h-9V12c0-4 1.5-7.25 4.5-9.25z'/><path d='M7.5 12.5 4.75 15.25v3.5l2.75-1.75zM16.5 12.5l2.75 2.75v3.5l-2.75-1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 2 4.5 5.25 4.5 9.25v4.25h-9V12c0-4 1.5-7.25 4.5-9.25z'/><path d='M7.5 12.5 4.75 15.25v3.5l2.75-1.75zM16.5 12.5l2.75 2.75v3.5l-2.75-1.75z'/><circle cx='12' cy='9.25' r='1.75'/><path d='M10.5 19 12 21.25 13.5 19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
