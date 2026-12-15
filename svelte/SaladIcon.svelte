<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 12h17.5a8.75 8.5 0 0 1-17.5 0z'/><path d='M6.25 12c-.25-3.5 2-6.25 5.5-6.75.5 3.5-2 6.25-5.5 6.75z'/><circle cx='15.5' cy='9.25' r='2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 12h19' stroke-width='1.6'/><path d='M7.75 10.25l2.5-2.75' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 12h17.5a8.75 8.5 0 0 1-17.5 0z'/><path d='M6.25 12c-.25-3.5 2-6.25 5.5-6.75.5 3.5-2 6.25-5.5 6.75z'/><circle cx='15.5' cy='9.25' r='2.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 12h17.5a8.75 8.5 0 0 1-17.5 0z'/><path d='M6.25 12c-.25-3.5 2-6.25 5.5-6.75.5 3.5-2 6.25-5.5 6.75z'/><circle cx='15.5' cy='9.25' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 12h17.5a8.75 8.5 0 0 1-17.5 0z'/><path d='M6.25 12c-.25-3.5 2-6.25 5.5-6.75.5 3.5-2 6.25-5.5 6.75z'/><circle cx='15.5' cy='9.25' r='2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
