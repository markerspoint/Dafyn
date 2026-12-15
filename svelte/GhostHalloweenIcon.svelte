<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 19.5V10.75a7 7 0 0 1 14 0v8.75q-1.17 1.5 -2.33 0t-2.33 0-2.34 0-2.33 0-2.33 0-2.34 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><ellipse cx='9.5' cy='10.75' rx='1.1' ry='1.5' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><ellipse cx='14.5' cy='10.75' rx='1.1' ry='1.5' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5 19.5V10.75a7 7 0 0 1 14 0v8.75q-1.17 1.5 -2.33 0t-2.33 0-2.34 0-2.33 0-2.33 0-2.34 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.5' cy='10.75' rx='1.3' ry='1.7' fill='black' stroke='none'/><ellipse cx='14.5' cy='10.75' rx='1.3' ry='1.7' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 19.5V10.75a7 7 0 0 1 14 0v8.75q-1.17 1.5 -2.33 0t-2.33 0-2.34 0-2.33 0-2.33 0-2.34 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 19.5V10.75a7 7 0 0 1 14 0v8.75q-1.17 1.5 -2.33 0t-2.33 0-2.34 0-2.33 0-2.33 0-2.34 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 19.5V10.75a7 7 0 0 1 14 0v8.75q-1.17 1.5 -2.33 0t-2.33 0-2.34 0-2.33 0-2.33 0-2.34 0z'/><ellipse cx='9.5' cy='10.75' rx='1.1' ry='1.5' fill='currentColor' stroke='none'/><ellipse cx='14.5' cy='10.75' rx='1.1' ry='1.5' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
