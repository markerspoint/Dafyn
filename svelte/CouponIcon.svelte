<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 5.5h13A2.5 2.5 0 0 1 21 8v2a2 2 0 0 0 0 4v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16v-2a2 2 0 0 0 0-4V8a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M15.5 8.5v1M15.5 14.5v1'/><path d='M6.75 15l5-6'/><circle cx='7.25' cy='9.5' r='0.4'/><circle cx='11.25' cy='14.5' r='0.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 8.5v1M15.5 14.5v1' stroke-width='1.8'/><path d='M6.75 15l5-6' stroke-width='1.8'/><circle cx='7.25' cy='9.5' r='1.4' fill='black' stroke='none'/><circle cx='11.25' cy='14.5' r='1.4' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 5.5h13A2.5 2.5 0 0 1 21 8v2a2 2 0 0 0 0 4v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16v-2a2 2 0 0 0 0-4V8a2.5 2.5 0 0 1 2.5-2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M5.5 5.5h13A2.5 2.5 0 0 1 21 8v2a2 2 0 0 0 0 4v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16v-2a2 2 0 0 0 0-4V8a2.5 2.5 0 0 1 2.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 5.5h13A2.5 2.5 0 0 1 21 8v2a2 2 0 0 0 0 4v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16v-2a2 2 0 0 0 0-4V8a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M15.5 8.5v1M15.5 14.5v1'/><path d='M6.75 15l5-6'/><circle cx='7.25' cy='9.5' r='0.4'/><circle cx='11.25' cy='14.5' r='0.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
