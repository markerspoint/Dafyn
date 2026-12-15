<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.22' cy='9.73' r='6.44' transform='rotate(-45 12.22 12.95)'/><path d='M10.61 16.08v4.23a1.61 1.61 0 0 0 3.22 0v-4.23' transform='rotate(-45 12.22 12.95)'/><circle cx='18.89' cy='6.28' r='1.61'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12.22' cy='9.73' r='6.44' transform='rotate(-45 12.22 12.95)'/><rect x='10.61' y='14.79' width='3.22' height='7.13' rx='1.61' transform='rotate(-45 12.22 12.95)'/><circle cx='18.89' cy='6.28' r='1.61'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.38 16.4h3.68' stroke-width='1.5' transform='rotate(-45 12.22 12.95)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.22' cy='9.73' r='6.44' transform='rotate(-45 12.22 12.95)'/><rect x='10.61' y='14.79' width='3.22' height='7.13' rx='1.61' transform='rotate(-45 12.22 12.95)'/><circle cx='18.89' cy='6.28' r='1.61'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12.22' cy='9.73' r='6.44' transform='rotate(-45 12.22 12.95)'/><rect x='10.61' y='14.79' width='3.22' height='7.13' rx='1.61' transform='rotate(-45 12.22 12.95)'/><circle cx='18.89' cy='6.28' r='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.22' cy='9.73' r='6.44' transform='rotate(-45 12.22 12.95)'/><path d='M10.61 16.08v4.23a1.61 1.61 0 0 0 3.22 0v-4.23' transform='rotate(-45 12.22 12.95)'/><circle cx='18.89' cy='6.28' r='1.61'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
