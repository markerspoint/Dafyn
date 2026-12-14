<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10.25' width='18.5' height='3' rx='1.5'/><path d='M13.5 13.25v5.75a1.75 1.75 0 0 0 1.75 1.75h3.5a1.75 1.75 0 0 0 1.75-1.75v-5.75'/><rect x='4.5' y='2.75' width='7.5' height='5' rx='1.75'/><path d='M5 13.25v7.5M8.25 7.75v2.5M15.75 16.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.75 16.5h2.5'/><path d='M13.5 13.25h7' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10.25' width='18.5' height='3' rx='1.5'/><rect x='13.5' y='13.25' width='7' height='7.5' rx='1.75'/><rect x='4.5' y='2.75' width='7.5' height='5' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 13.25v7.5M8.25 7.75v2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.75' y='10.25' width='18.5' height='3' rx='1.5'/><rect x='13.5' y='13.25' width='7' height='7.5' rx='1.75'/><rect x='4.5' y='2.75' width='7.5' height='5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10.25' width='18.5' height='3' rx='1.5'/><path d='M13.5 13.25v5.75a1.75 1.75 0 0 0 1.75 1.75h3.5a1.75 1.75 0 0 0 1.75-1.75v-5.75'/><rect x='4.5' y='2.75' width='7.5' height='5' rx='1.75'/><path d='M5 13.25v7.5M8.25 7.75v2.5M15.75 16.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
