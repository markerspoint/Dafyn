<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.54 5.33h12.92v2.37a3.23 3.23 0 0 1 -3.23 3.23h-6.46A3.23 3.23 0 0 1 5.54 7.7z'/><path d='M4.25 5.33h15.5'/><path d='M8.56 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M12 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M15.44 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.54 5.33h12.92v2.37a3.23 3.23 0 0 1 -3.23 3.23h-6.46A3.23 3.23 0 0 1 5.54 7.7z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.28 8.13h3.44' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.54 5.33h12.92v2.37a3.23 3.23 0 0 1 -3.23 3.23h-6.46A3.23 3.23 0 0 1 5.54 7.7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.33h15.5'/><path d='M8.56 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M12 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M15.44 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.54 5.33h12.92v2.37a3.23 3.23 0 0 1 -3.23 3.23h-6.46A3.23 3.23 0 0 1 5.54 7.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.54 5.33h12.92v2.37a3.23 3.23 0 0 1 -3.23 3.23h-6.46A3.23 3.23 0 0 1 5.54 7.7z'/><path d='M4.25 5.33h15.5'/><path d='M8.56 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M12 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58M15.44 13.51c-0.86 0.86 -0.86 1.72 0 2.58s0.86 1.72 0 2.58'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
