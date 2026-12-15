<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.06' cy='12.94' r='7.56'/><path d='M4.68 10.58c2.83 1.18 9.92 1.18 12.75 0M4.21 15.07c3.07 -1.18 10.62 -1.18 13.69 0'/><circle cx='18.85' cy='5.15' r='1.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='11.06' cy='12.94' r='7.56'/><circle cx='18.85' cy='5.15' r='1.65'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 10.58c2.83 1.18 9.92 1.18 12.75 0M4.21 15.07c3.07 -1.18 10.62 -1.18 13.69 0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.06' cy='12.94' r='7.56'/><circle cx='18.85' cy='5.15' r='1.65'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.06' cy='12.94' r='7.56'/><circle cx='18.85' cy='5.15' r='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.06' cy='12.94' r='7.56'/><path d='M4.68 10.58c2.83 1.18 9.92 1.18 12.75 0M4.21 15.07c3.07 -1.18 10.62 -1.18 13.69 0'/><circle cx='18.85' cy='5.15' r='1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
