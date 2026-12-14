<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C4 8.75 6.75 6.75 9.75 6.75c3 0 5.25 1.75 6.75 4.25l3.25-2.6a.6.6 0 0 1 1 .45v6.3a.6.6 0 0 1-1 .45l-3.25-2.6c-1.5 2.5-3.75 4.25-6.75 4.25-3 0-5.75-2-7-5.25z'/><path d='M10.5 9.5c.75 1.5.75 3.5 0 5'/><circle cx='6.75' cy='11.25' r='.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 9.5c.75 1.5.75 3.5 0 5' stroke-width='1.6'/><circle cx='6.75' cy='11.25' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C4 8.75 6.75 6.75 9.75 6.75c3 0 5.25 1.75 6.75 4.25l3.25-2.6a.6.6 0 0 1 1 .45v6.3a.6.6 0 0 1-1 .45l-3.25-2.6c-1.5 2.5-3.75 4.25-6.75 4.25-3 0-5.75-2-7-5.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M2.75 12C4 8.75 6.75 6.75 9.75 6.75c3 0 5.25 1.75 6.75 4.25l3.25-2.6a.6.6 0 0 1 1 .45v6.3a.6.6 0 0 1-1 .45l-3.25-2.6c-1.5 2.5-3.75 4.25-6.75 4.25-3 0-5.75-2-7-5.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C4 8.75 6.75 6.75 9.75 6.75c3 0 5.25 1.75 6.75 4.25l3.25-2.6a.6.6 0 0 1 1 .45v6.3a.6.6 0 0 1-1 .45l-3.25-2.6c-1.5 2.5-3.75 4.25-6.75 4.25-3 0-5.75-2-7-5.25z'/><path d='M10.5 9.5c.75 1.5.75 3.5 0 5'/><circle cx='6.75' cy='11.25' r='.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
