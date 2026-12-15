<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.55 17.18A6.89 6.89 0 1 1 17.18 11.55'/><circle cx='16.82' cy='16.82' r='3.67'/><path d='M16.82 15.22v1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.39 6.95v3.45l2.07 1.38'/><circle cx='16.82' cy='18.75' r='0.32' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.39' cy='10.39' r='6.89'/><circle cx='16.82' cy='16.82' r='3.67'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.82' cy='16.82' r='5.28' stroke-width='1.5'/><path d='M10.39 6.95v3.45l2.07 1.38'/><path d='M16.82 15.08v1.75' stroke-width='1.8'/><circle cx='16.82' cy='18.75' r='0.92' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.39' cy='10.39' r='6.89'/><circle cx='16.82' cy='16.82' r='3.67'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.39' cy='10.39' r='6.89'/><circle cx='16.82' cy='16.82' r='3.67'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.55 17.18A6.89 6.89 0 1 1 17.18 11.55'/><circle cx='16.82' cy='16.82' r='3.67'/><path d='M10.39 6.95v3.45l2.07 1.38'/><path d='M16.82 15.22v1.61'/><circle cx='16.82' cy='18.75' r='0.32' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
