<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 10.65V9.25a4.5 4.5 0 0 0-4.5-4.5H8a4.5 4.5 0 0 0-4.5 4.5V16a4.5 4.5 0 0 0 4.5 4.5h2.65'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><circle cx='16' cy='16' r='3'/><path d='M18.25 18.25l2.25 2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.75h17' stroke-width='1.5'/><path d='M8 3v3.5M16 3v3.5' stroke-width='3.75'/><circle cx='16' cy='16' r='3' stroke-width='5.5' fill='black'/><path d='M18.25 18.25l2.25 2.25' stroke-width='5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16' cy='16' r='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 3v3.5M16 3v3.5'/><path d='M18.25 18.25l2.25 2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 10.65V9.25a4.5 4.5 0 0 0-4.5-4.5H8a4.5 4.5 0 0 0-4.5 4.5V16a4.5 4.5 0 0 0 4.5 4.5h2.65'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><circle cx='16' cy='16' r='3'/><path d='M18.25 18.25l2.25 2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
