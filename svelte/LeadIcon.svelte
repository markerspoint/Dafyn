<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 9.54h4.03v3.36a3.58 3.58 0 0 0 7.16 0V9.54h4.03v3.36a7.61 7.61 0 0 1 -15.21 0z'/><circle cx='12' cy='5.51' r='2.01'/><path d='M4.39 12.44h4.03M15.58 12.44h4.03'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.39 9.54h4.03v3.36a3.58 3.58 0 0 0 7.16 0V9.54h4.03v3.36a7.61 7.61 0 0 1 -15.21 0z'/><circle cx='12' cy='5.51' r='2.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 12.44h4.03M15.58 12.44h4.03' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 9.54h4.03v3.36a3.58 3.58 0 0 0 7.16 0V9.54h4.03v3.36a7.61 7.61 0 0 1 -15.21 0z'/><circle cx='12' cy='5.51' r='2.01'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.39 9.54h4.03v3.36a3.58 3.58 0 0 0 7.16 0V9.54h4.03v3.36a7.61 7.61 0 0 1 -15.21 0z'/><circle cx='12' cy='5.51' r='2.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 9.54h4.03v3.36a3.58 3.58 0 0 0 7.16 0V9.54h4.03v3.36a7.61 7.61 0 0 1 -15.21 0z'/><circle cx='12' cy='5.51' r='2.01'/><path d='M4.39 12.44h4.03M15.58 12.44h4.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
