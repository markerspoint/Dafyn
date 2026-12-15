<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='8.5' rx='2.6'/><circle cx='7.75' cy='15.07' r='1.65'/><circle cx='16.25' cy='15.07' r='1.65'/><path d='M4.68 20.5a3.07 3.07 0 0 1 6.14 0M13.18 20.5a3.07 3.07 0 0 1 6.14 0'/><path d='M8.22 7.75h4.72'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 7.75h4.72'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='8.5' rx='2.6'/><circle cx='7.75' cy='15.07' r='1.65'/><circle cx='16.25' cy='15.07' r='1.65'/><path d='M4.68 20.5a3.07 3.07 0 0 1 6.14 0z'/><path d='M13.18 20.5a3.07 3.07 0 0 1 6.14 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.92' y='3.5' width='14.17' height='8.5' rx='2.6'/><circle cx='7.75' cy='15.07' r='1.65'/><circle cx='16.25' cy='15.07' r='1.65'/><path d='M4.68 20.5a3.07 3.07 0 0 1 6.14 0z'/><path d='M13.18 20.5a3.07 3.07 0 0 1 6.14 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='3.5' width='14.17' height='8.5' rx='2.6'/><circle cx='7.75' cy='15.07' r='1.65'/><circle cx='16.25' cy='15.07' r='1.65'/><path d='M4.68 20.5a3.07 3.07 0 0 1 6.14 0M13.18 20.5a3.07 3.07 0 0 1 6.14 0'/><path d='M8.22 7.75h4.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
