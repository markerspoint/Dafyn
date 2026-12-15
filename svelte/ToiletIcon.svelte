<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75h2.75A1.75 1.75 0 0 1 11 4.5V11h8.25a1 1 0 0 1 1 1v.5a6 6 0 0 1-4.5 5.8l.5 2.2h-8l.5-2.2a6 6 0 0 1-5-5.8V4.5A1.75 1.75 0 0 1 6.5 2.75z'/><path d='M4.75 11H11M4.75 13.75h15.5M7.25 5.75h1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 11h7M4 13.75h17' stroke-width='1.5'/><path d='M7.25 5.75h1.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75h2.75A1.75 1.75 0 0 1 11 4.5V11h8.25a1 1 0 0 1 1 1v.5a6 6 0 0 1-4.5 5.8l.5 2.2h-8l.5-2.2a6 6 0 0 1-5-5.8V4.5A1.75 1.75 0 0 1 6.5 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 2.75h2.75A1.75 1.75 0 0 1 11 4.5V11h8.25a1 1 0 0 1 1 1v.5a6 6 0 0 1-4.5 5.8l.5 2.2h-8l.5-2.2a6 6 0 0 1-5-5.8V4.5A1.75 1.75 0 0 1 6.5 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75h2.75A1.75 1.75 0 0 1 11 4.5V11h8.25a1 1 0 0 1 1 1v.5a6 6 0 0 1-4.5 5.8l.5 2.2h-8l.5-2.2a6 6 0 0 1-5-5.8V4.5A1.75 1.75 0 0 1 6.5 2.75z'/><path d='M4.75 11H11M4.75 13.75h15.5M7.25 5.75h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
