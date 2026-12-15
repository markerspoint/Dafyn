<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 9.17V6.33a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v6.14a2.83 2.83 0 0 0 2.83 2.83h2.83'/><path d='M9.4 3.5v3.31'/><circle cx='15.78' cy='15.78' r='4.72'/><path d='M15.78 13.42V15.78l1.65 1.18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.78' cy='15.78' r='6.38' stroke-width='1.5'/><path d='M9.4 3.5v3.31' stroke-width='1.8'/><path d='M15.78 13.42V15.78l1.65 1.18' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 9.17V6.33a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v6.14a2.83 2.83 0 0 0 2.83 2.83h2.83A6.61 6.61 0 0 1 15.31 9.17z'/><circle cx='15.78' cy='15.78' r='4.72'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.31 9.17V6.33a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v6.14a2.83 2.83 0 0 0 2.83 2.83h2.83A6.61 6.61 0 0 1 15.31 9.17z'/><circle cx='15.78' cy='15.78' r='4.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 9.17V6.33a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v6.14a2.83 2.83 0 0 0 2.83 2.83h2.83'/><path d='M9.4 3.5v3.31'/><circle cx='15.78' cy='15.78' r='4.72'/><path d='M15.78 13.42V15.78l1.65 1.18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
