<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 3H11a5 5 0 0 1 5 5v9.5h-5.5V9.5a1.5 1.5 0 0 0-1.5-1.5H2.5z'/><path d='M2.5 11h4a1.5 1.5 0 0 1 1.5 1.5v9h-3.5a2 2 0 0 1-2-2z'/><path d='M13.25 11v3.5'/><path d='M9.5 20.75c1.25-.75 2.5-.75 3.75 0s2.5.75 3.75 0 2.5-.75 3.75 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 11v3.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 3H11a5 5 0 0 1 5 5v9.5h-5.5V9.5a1.5 1.5 0 0 0-1.5-1.5H2.5z'/><path d='M2.5 11h4a1.5 1.5 0 0 1 1.5 1.5v9h-3.5a2 2 0 0 1-2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 20.75c1.25-.75 2.5-.75 3.75 0s2.5.75 3.75 0 2.5-.75 3.75 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M2.5 3H11a5 5 0 0 1 5 5v9.5h-5.5V9.5a1.5 1.5 0 0 0-1.5-1.5H2.5z'/><path d='M2.5 11h4a1.5 1.5 0 0 1 1.5 1.5v9h-3.5a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 3H11a5 5 0 0 1 5 5v9.5h-5.5V9.5a1.5 1.5 0 0 0-1.5-1.5H2.5z'/><path d='M2.5 11h4a1.5 1.5 0 0 1 1.5 1.5v9h-3.5a2 2 0 0 1-2-2z'/><path d='M13.25 11v3.5'/><path d='M9.5 20.75c1.25-.75 2.5-.75 3.75 0s2.5.75 3.75 0 2.5-.75 3.75 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
