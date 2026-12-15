<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='17' rx='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.06 8.22h4.72M11.06 12h4.72M11.06 15.78h4.72'/><circle cx='8.22' cy='8.22' r='0.57' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='8.22' cy='12' r='0.57' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='8.22' cy='15.78' r='0.57' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.92' y='3.5' width='14.17' height='17' rx='3.31'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.06 8.22h4.72M11.06 12h4.72M11.06 15.78h4.72'/><circle cx='8.22' cy='8.22' r='1.04' fill='black' stroke='none'/><circle cx='8.22' cy='12' r='1.04' fill='black' stroke='none'/><circle cx='8.22' cy='15.78' r='1.04' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='17' rx='3.31'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.92' y='3.5' width='14.17' height='17' rx='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='17' rx='3.31'/><path d='M11.06 8.22h4.72M11.06 12h4.72M11.06 15.78h4.72'/><circle cx='8.22' cy='8.22' r='0.57' fill='currentColor'/><circle cx='8.22' cy='12' r='0.57' fill='currentColor'/><circle cx='8.22' cy='15.78' r='0.57' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
