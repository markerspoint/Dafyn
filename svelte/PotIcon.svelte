<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.97 10.06h12.06v6.03a3.01 3.01 0 0 1 -3.01 3.01h-6.03A3.01 3.01 0 0 1 5.97 16.09z'/><path d='M5.54 10.06a6.46 3.44 0 0 1 12.92 0z'/><path d='M12 6.61V4.89M5.97 12.64H4.25M18.03 12.64h1.72'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.97 10.06h12.06v6.03a3.01 3.01 0 0 1 -3.01 3.01h-6.03A3.01 3.01 0 0 1 5.97 16.09z'/><path d='M5.54 10.06a6.46 3.44 0 0 1 12.92 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.06h15.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.97 10.06h12.06v6.03a3.01 3.01 0 0 1 -3.01 3.01h-6.03A3.01 3.01 0 0 1 5.97 16.09z'/><path d='M5.54 10.06a6.46 3.44 0 0 1 12.92 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.61V4.89M5.97 12.64H4.25M18.03 12.64h1.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.97 10.06h12.06v6.03a3.01 3.01 0 0 1 -3.01 3.01h-6.03A3.01 3.01 0 0 1 5.97 16.09z'/><path d='M5.54 10.06a6.46 3.44 0 0 1 12.92 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.97 10.06h12.06v6.03a3.01 3.01 0 0 1 -3.01 3.01h-6.03A3.01 3.01 0 0 1 5.97 16.09z'/><path d='M5.54 10.06a6.46 3.44 0 0 1 12.92 0z'/><path d='M12 6.61V4.89M5.97 12.64H4.25M18.03 12.64h1.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
