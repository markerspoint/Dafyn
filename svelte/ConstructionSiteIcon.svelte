<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='12.25' y='13' width='8.25' height='7.5' rx='2'/><path d='M3.5 5.5h17M17.25 5.5v4.5M8.5 20.5H3'/><path d='M15 16.75h2.75'/><path d='M5 8.5l3.5 3.5M5 13.5 8.5 17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5l3.5 3.5M5 13.5 8.5 17' stroke-width='1.5'/><path d='M15 16.75h2.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='12.25' y='13' width='8.25' height='7.5' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 5.5h12M17.25 5.5v4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='5' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='12.25' y='13' width='8.25' height='7.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='12.25' y='13' width='8.25' height='7.5' rx='2'/><path d='M3.5 5.5h17M17.25 5.5v4.5M8.5 20.5H3'/><path d='M15 16.75h2.75'/><path d='M5 8.5l3.5 3.5M5 13.5 8.5 17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
