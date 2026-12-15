<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25h17l-1.9 5.2a2.25 2.25 0 0 1-2.1 1.55H8.4a2.25 2.25 0 0 1-2.05-1.3z'/><path d='M6.5 9.25c.6-2.5 2.75-4 5.5-4s4.9 1.5 5.5 4z'/><circle cx='16.75' cy='18.5' r='2.25'/><path d='M16.5 18.25 15 16M6.5 14.5 3 18.5M8.75 16v4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 9.25h14' stroke-width='1.5'/><circle cx='16.75' cy='18.5' r='.8' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25h17l-1.9 5.2a2.25 2.25 0 0 1-2.1 1.55H8.4a2.25 2.25 0 0 1-2.05-1.3z'/><path d='M6.5 9.25c.6-2.5 2.75-4 5.5-4s4.9 1.5 5.5 4z'/><circle cx='16.75' cy='18.5' r='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 18.25 15 16M6.5 14.5 3 18.5M8.75 16v4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.25h17l-1.9 5.2a2.25 2.25 0 0 1-2.1 1.55H8.4a2.25 2.25 0 0 1-2.05-1.3z'/><path d='M6.5 9.25c.6-2.5 2.75-4 5.5-4s4.9 1.5 5.5 4z'/><circle cx='16.75' cy='18.5' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25h17l-1.9 5.2a2.25 2.25 0 0 1-2.1 1.55H8.4a2.25 2.25 0 0 1-2.05-1.3z'/><path d='M6.5 9.25c.6-2.5 2.75-4 5.5-4s4.9 1.5 5.5 4z'/><circle cx='16.75' cy='18.5' r='2.25'/><path d='M16.5 18.25 15 16M6.5 14.5 3 18.5M8.75 16v4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
