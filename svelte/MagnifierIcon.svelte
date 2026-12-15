<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.65' cy='9.65' r='6.15'/><rect x='15.66' y='13.69' width='3.45' height='7.39' rx='1.72' transform='rotate(-45 17.38 17.38)'/><path d='M14.04 14.04l1.08 1.08'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.7 9.41a2.95 2.95 0 0 1 2.71 -2.71'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.65' cy='9.65' r='6.15'/><rect x='15.66' y='13.69' width='3.45' height='7.39' rx='1.72' transform='rotate(-45 17.38 17.38)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.7 9.41a2.95 2.95 0 0 1 2.71 -2.71'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.65' cy='9.65' r='6.15'/><rect x='15.66' y='13.69' width='3.45' height='7.39' rx='1.72' transform='rotate(-45 17.38 17.38)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.04 14.04l1.08 1.08'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.65' cy='9.65' r='6.15'/><rect x='15.66' y='13.69' width='3.45' height='7.39' rx='1.72' transform='rotate(-45 17.38 17.38)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.65' cy='9.65' r='6.15'/><rect x='15.66' y='13.69' width='3.45' height='7.39' rx='1.72' transform='rotate(-45 17.38 17.38)'/><path d='M14.04 14.04l1.08 1.08'/><path d='M6.7 9.41a2.95 2.95 0 0 1 2.71 -2.71'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
