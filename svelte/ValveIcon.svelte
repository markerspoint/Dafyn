<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.5H8.5V12a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v.5h4.75A1.25 1.25 0 0 1 21.5 13.75v4.5a1.25 1.25 0 0 1-1.25 1.25H15.5v.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-.5H3.75A1.25 1.25 0 0 1 2.5 18.25v-4.5A1.25 1.25 0 0 1 3.75 12.5z'/><rect x='7' y='3' width='10' height='3' rx='1.5'/><path d='M12 6v4'/><path d='M8.5 12.5v7M15.5 12.5v7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 12.5v7M15.5 12.5v7' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.5H8.5V12a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v.5h4.75A1.25 1.25 0 0 1 21.5 13.75v4.5a1.25 1.25 0 0 1-1.25 1.25H15.5v.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-.5H3.75A1.25 1.25 0 0 1 2.5 18.25v-4.5A1.25 1.25 0 0 1 3.75 12.5z'/><rect x='7' y='3' width='10' height='3' rx='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6v4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.75 12.5H8.5V12a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v.5h4.75A1.25 1.25 0 0 1 21.5 13.75v4.5a1.25 1.25 0 0 1-1.25 1.25H15.5v.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-.5H3.75A1.25 1.25 0 0 1 2.5 18.25v-4.5A1.25 1.25 0 0 1 3.75 12.5z'/><rect x='7' y='3' width='10' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.5H8.5V12a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v.5h4.75A1.25 1.25 0 0 1 21.5 13.75v4.5a1.25 1.25 0 0 1-1.25 1.25H15.5v.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-.5H3.75A1.25 1.25 0 0 1 2.5 18.25v-4.5A1.25 1.25 0 0 1 3.75 12.5z'/><rect x='7' y='3' width='10' height='3' rx='1.5'/><path d='M12 6v4'/><path d='M8.5 12.5v7M15.5 12.5v7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
