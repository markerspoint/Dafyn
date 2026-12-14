<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9.5V8.25A2.4 2.4 0 0 1 9.25 4.75a3 3 0 0 1 5.5 0 2.4 2.4 0 0 1 .75 3.5V9.5z'/><path d='M9.83 11.5a2.5 2.5 0 1 0 4.34 0'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10.6h8' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9.5V8.25A2.4 2.4 0 0 1 9.25 4.75a3 3 0 0 1 5.5 0 2.4 2.4 0 0 1 .75 3.5V9.5z'/><circle cx='12' cy='12.75' r='2.5'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M8.5 9.5V8.25A2.4 2.4 0 0 1 9.25 4.75a3 3 0 0 1 5.5 0 2.4 2.4 0 0 1 .75 3.5V9.5z'/><circle cx='12' cy='12.75' r='2.5'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9.5V8.25A2.4 2.4 0 0 1 9.25 4.75a3 3 0 0 1 5.5 0 2.4 2.4 0 0 1 .75 3.5V9.5z'/><path d='M9.83 11.5a2.5 2.5 0 1 0 4.34 0'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
