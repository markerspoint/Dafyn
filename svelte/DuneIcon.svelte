<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.9C6.63 11.33 10.21 10.88 12.89 12.67c2.24 -2.24 5.37 -2.46 7.61 -1.34v6.71a1.79 1.79 0 0 1 -1.79 1.79h-13.42a1.79 1.79 0 0 1 -1.79 -1.79z'/><circle cx='7.97' cy='6.63' r='2.46'/><path d='M8.42 19.83c2.24 -3.13 6.26 -4.47 12.08 -4.03'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 14.9C6.63 11.33 10.21 10.88 12.89 12.67c2.24 -2.24 5.37 -2.46 7.61 -1.34v6.71a1.79 1.79 0 0 1 -1.79 1.79h-13.42a1.79 1.79 0 0 1 -1.79 -1.79z'/><circle cx='7.97' cy='6.63' r='2.46'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 19.83c2.24 -3.13 6.26 -4.47 12.08 -4.03' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.9C6.63 11.33 10.21 10.88 12.89 12.67c2.24 -2.24 5.37 -2.46 7.61 -1.34v6.71a1.79 1.79 0 0 1 -1.79 1.79h-13.42a1.79 1.79 0 0 1 -1.79 -1.79z'/><circle cx='7.97' cy='6.63' r='2.46'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14.9C6.63 11.33 10.21 10.88 12.89 12.67c2.24 -2.24 5.37 -2.46 7.61 -1.34v6.71a1.79 1.79 0 0 1 -1.79 1.79h-13.42a1.79 1.79 0 0 1 -1.79 -1.79z'/><circle cx='7.97' cy='6.63' r='2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.9C6.63 11.33 10.21 10.88 12.89 12.67c2.24 -2.24 5.37 -2.46 7.61 -1.34v6.71a1.79 1.79 0 0 1 -1.79 1.79h-13.42a1.79 1.79 0 0 1 -1.79 -1.79z'/><circle cx='7.97' cy='6.63' r='2.46'/><path d='M8.42 19.83c2.24 -3.13 6.26 -4.47 12.08 -4.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
