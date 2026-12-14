<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10h10a1.5 1.5 0 0 1 1.5 1.5v2.5a5.5 5.5 0 0 1-5.5 5.5h-2a5.5 5.5 0 0 1-5.5-5.5v-2.5A1.5 1.5 0 0 1 6 10z'/><path d='M7.75 10a3.25 3.25 0 0 1 6.5 0z'/><circle cx='11' cy='5.25' r='1'/><path d='M4.5 13c-1.25 0-2-.75-2-2.5'/><path d='M17.5 11.5h.5a2.5 2.5 0 0 1 0 5h-.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 10h12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10h10a1.5 1.5 0 0 1 1.5 1.5v2.5a5.5 5.5 0 0 1-5.5 5.5h-2a5.5 5.5 0 0 1-5.5-5.5v-2.5A1.5 1.5 0 0 1 6 10z'/><path d='M7.75 10a3.25 3.25 0 0 1 6.5 0z'/><circle cx='11' cy='5.25' r='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 13c-1.25 0-2-.75-2-2.5'/><path d='M17.5 11.5h.5a2.5 2.5 0 0 1 0 5h-.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M6 10h10a1.5 1.5 0 0 1 1.5 1.5v2.5a5.5 5.5 0 0 1-5.5 5.5h-2a5.5 5.5 0 0 1-5.5-5.5v-2.5A1.5 1.5 0 0 1 6 10z'/><path d='M7.75 10a3.25 3.25 0 0 1 6.5 0z'/><circle cx='11' cy='5.25' r='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10h10a1.5 1.5 0 0 1 1.5 1.5v2.5a5.5 5.5 0 0 1-5.5 5.5h-2a5.5 5.5 0 0 1-5.5-5.5v-2.5A1.5 1.5 0 0 1 6 10z'/><path d='M7.75 10a3.25 3.25 0 0 1 6.5 0z'/><circle cx='11' cy='5.25' r='1'/><path d='M4.5 13c-1.25 0-2-.75-2-2.5'/><path d='M17.5 11.5h.5a2.5 2.5 0 0 1 0 5h-.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
