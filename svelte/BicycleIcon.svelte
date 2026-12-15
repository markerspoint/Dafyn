<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='15.75' r='4'/><circle cx='18' cy='15.75' r='4'/><path d='M6 15.75 9.5 9.25h6.25L18 15.75M9.5 9.25l2.5 6.5H6M15.75 9.25 12 15.75M8 6.75h3M9.5 6.75v2.5M15 5.75h1.5l2.25 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='15.75' r='2' fill='black'/><circle cx='18' cy='15.75' r='2' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='15.75' r='4'/><circle cx='18' cy='15.75' r='4'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.75 9.5 9.25h6.25L18 15.75M9.5 9.25l2.5 6.5H6M15.75 9.25 12 15.75M8 6.75h3M9.5 6.75v2.5M15 5.75h1.5l2.25 4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6' cy='15.75' r='4'/><circle cx='18' cy='15.75' r='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='15.75' r='4'/><circle cx='18' cy='15.75' r='4'/><path d='M6 15.75 9.5 9.25h6.25L18 15.75M9.5 9.25l2.5 6.5H6M15.75 9.25 12 15.75M8 6.75h3M9.5 6.75v2.5M15 5.75h1.5l2.25 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
