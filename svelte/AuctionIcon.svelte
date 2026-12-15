<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.76' y='3.87' width='9.13' height='5' rx='1.96' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><path d='M11.32 8.87v8.26' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><rect x='3.5' y='17.13' width='8.26' height='2.61' rx='1.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.36 3.87v5M13.28 3.87v5' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.76' y='3.87' width='9.13' height='5' rx='1.96' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><rect x='3.5' y='17.13' width='8.26' height='2.61' rx='1.3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.32 8.87v8.26' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.76' y='3.87' width='9.13' height='5' rx='1.96' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><rect x='3.5' y='17.13' width='8.26' height='2.61' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.76' y='3.87' width='9.13' height='5' rx='1.96' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><path d='M11.32 8.87v8.26' transform='rotate(45 11.32 11.91) translate(1.09 -0.43)'/><rect x='3.5' y='17.13' width='8.26' height='2.61' rx='1.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
