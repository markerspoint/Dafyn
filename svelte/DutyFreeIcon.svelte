<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13l-.8 10.7a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z'/><path d='M9 8V6.5a3 3 0 0 1 6 0V8'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.25 11.75l-4.5 5.5'/><circle cx='9.75' cy='12' r='0.5' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='14.25' cy='17' r='0.5' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.5 8h13l-.8 10.7a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 11.75l-4.5 5.5' stroke-width='1.6'/><circle cx='9.75' cy='12' r='1.1' fill='black' stroke='none'/><circle cx='14.25' cy='17' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13l-.8 10.7a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 8V6.5a3 3 0 0 1 6 0V8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 8h13l-.8 10.7a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13l-.8 10.7a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z'/><path d='M9 8V6.5a3 3 0 0 1 6 0V8'/><path d='M14.25 11.75l-4.5 5.5'/><circle cx='9.75' cy='12' r='0.5' fill='currentColor'/><circle cx='14.25' cy='17' r='0.5' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
