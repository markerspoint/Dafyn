<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.13' y='3' width='7.75' height='7.25' rx='2'/><rect x='3' y='13' width='7.75' height='7.5' rx='2'/><rect x='13.25' y='13' width='7.75' height='7.5' rx='2'/><path d='M12 3v2.5M6.88 13v2.5M17.13 13v2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3v2.5M6.88 13v2.5M17.13 13v2.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.13' y='3' width='7.75' height='7.25' rx='2'/><rect x='3' y='13' width='7.75' height='7.5' rx='2'/><rect x='13.25' y='13' width='7.75' height='7.5' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='8.13' y='3' width='7.75' height='7.25' rx='2'/><rect x='3' y='13' width='7.75' height='7.5' rx='2'/><rect x='13.25' y='13' width='7.75' height='7.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.13' y='3' width='7.75' height='7.25' rx='2'/><rect x='3' y='13' width='7.75' height='7.5' rx='2'/><rect x='13.25' y='13' width='7.75' height='7.5' rx='2'/><path d='M12 3v2.5M6.88 13v2.5M17.13 13v2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
