<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.23Q12 1.98 20.25 6.23l-7.15 13a1.25 1.25 0 0 1 -2.2 0z'/><path d='M5.4 9.33Q12 6.23 18.6 9.33'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='10' cy='11.98' r='0.75' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='13.5' cy='14.23' r='0.75' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.75 6.23Q12 1.98 20.25 6.23l-7.15 13a1.25 1.25 0 0 1 -2.2 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.4 9.33Q12 6.23 18.6 9.33' stroke-width='1.6'/><circle cx='10' cy='11.98' r='1.3' fill='black' stroke='none'/><circle cx='13.5' cy='14.23' r='1.3' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.23Q12 1.98 20.25 6.23l-7.15 13a1.25 1.25 0 0 1 -2.2 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 6.23Q12 1.98 20.25 6.23l-7.15 13a1.25 1.25 0 0 1 -2.2 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.23Q12 1.98 20.25 6.23l-7.15 13a1.25 1.25 0 0 1 -2.2 0z'/><path d='M5.4 9.33Q12 6.23 18.6 9.33'/><circle cx='10' cy='11.98' r='0.75' fill='currentColor'/><circle cx='13.5' cy='14.23' r='0.75' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
