<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5l-1.6 6.25a2 2 0 0 1-1.95 1.5H6.8a2 2 0 0 1-1.95-1.5z'/><path d='M5.5 11 6.75 7.75l3-.75L11.5 9.5 11 11z'/><path d='M11 11l.75-3.25 3.25-2 3 1.75.25 3.5z'/><circle cx='8' cy='20.25' r='.75'/><circle cx='16' cy='20.25' r='.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11h18' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5l-1.6 6.25a2 2 0 0 1-1.95 1.5H6.8a2 2 0 0 1-1.95-1.5z'/><path d='M5.5 11 6.75 7.75l3-.75L11.5 9.5 11 11z'/><path d='M11 11l.75-3.25 3.25-2 3 1.75.25 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='20.25' r='.75'/><circle cx='16' cy='20.25' r='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.25 11h17.5l-1.6 6.25a2 2 0 0 1-1.95 1.5H6.8a2 2 0 0 1-1.95-1.5z'/><path d='M5.5 11 6.75 7.75l3-.75L11.5 9.5 11 11z'/><path d='M11 11l.75-3.25 3.25-2 3 1.75.25 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5l-1.6 6.25a2 2 0 0 1-1.95 1.5H6.8a2 2 0 0 1-1.95-1.5z'/><path d='M5.5 11 6.75 7.75l3-.75L11.5 9.5 11 11z'/><path d='M11 11l.75-3.25 3.25-2 3 1.75.25 3.5z'/><circle cx='8' cy='20.25' r='.75'/><circle cx='16' cy='20.25' r='.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
