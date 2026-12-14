<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7.5' width='3' height='8.25' rx='1.5'/><rect x='18.5' y='7.75' width='3' height='8.25' rx='1.5'/><path d='M5.5 9.25 9 8.1l2.6-1.3a2.5 2.5 0 0 1 2.15-.05L18.5 9v6.25l-4.6 3.5a1.75 1.75 0 0 1-2.35-.15L5.5 14z'/><path d='M18.5 9.75l-5.25 2.75M8.75 13.5l2 2M11 12.75l2.25 2.25M13.5 12.5l2 2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 9.75l-5.25 2.75M8.75 13.5l2 2M11 12.75l2.25 2.25M13.5 12.5l2 2' stroke-width='1.6'/><path d='M5.5 7v9.5M18.5 7v9.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7.5' width='3' height='8.25' rx='1.5'/><rect x='18.5' y='7.75' width='3' height='8.25' rx='1.5'/><path d='M5.5 9.25 9 8.1l2.6-1.3a2.5 2.5 0 0 1 2.15-.05L18.5 9v6.25l-4.6 3.5a1.75 1.75 0 0 1-2.35-.15L5.5 14z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.5' y='7.5' width='3' height='8.25' rx='1.5'/><rect x='18.5' y='7.75' width='3' height='8.25' rx='1.5'/><path d='M5.5 9.25 9 8.1l2.6-1.3a2.5 2.5 0 0 1 2.15-.05L18.5 9v6.25l-4.6 3.5a1.75 1.75 0 0 1-2.35-.15L5.5 14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7.5' width='3' height='8.25' rx='1.5'/><rect x='18.5' y='7.75' width='3' height='8.25' rx='1.5'/><path d='M5.5 9.25 9 8.1l2.6-1.3a2.5 2.5 0 0 1 2.15-.05L18.5 9v6.25l-4.6 3.5a1.75 1.75 0 0 1-2.35-.15L5.5 14z'/><path d='M18.5 9.75l-5.25 2.75M8.75 13.5l2 2M11 12.75l2.25 2.25M13.5 12.5l2 2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
