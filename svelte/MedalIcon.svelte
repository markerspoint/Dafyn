<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h3.59l2.63 4.79 2.63 -4.79h3.59l-3.83 6.94h-4.79z'/><circle cx='12' cy='14.99' r='5.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='14.99' r='2.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.77 3.5h3.59l2.63 4.79 2.63 -4.79h3.59l-3.83 6.94h-4.79z'/><circle cx='12' cy='14.99' r='5.51'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.99' r='2.15' stroke-width='1.6'/><path d='M8.17 9.73h7.66' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h3.59l2.63 4.79 2.63 -4.79h3.59l-3.83 6.94h-4.79z'/><circle cx='12' cy='14.99' r='5.51'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.77 3.5h3.59l2.63 4.79 2.63 -4.79h3.59l-3.83 6.94h-4.79z'/><circle cx='12' cy='14.99' r='5.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h3.59l2.63 4.79 2.63 -4.79h3.59l-3.83 6.94h-4.79z'/><circle cx='12' cy='14.99' r='5.51'/><circle cx='12' cy='14.99' r='2.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
