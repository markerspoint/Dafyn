<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 12.5A5 5 0 1 0 15 12.5A3.75 3.75 0 1 0 9 12.5z'/><rect x='10.5' y='2' width='3' height='3' rx='1'/><circle cx='12' cy='15' r='1.6'/><path d='M12 6.5V5M10.5 18.75h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15' r='1.6' fill='black'/><path d='M10.5 18.75h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 12.5A5 5 0 1 0 15 12.5A3.75 3.75 0 1 0 9 12.5z'/><rect x='10.5' y='2' width='3' height='3' rx='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5V5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 12.5A5 5 0 1 0 15 12.5A3.75 3.75 0 1 0 9 12.5z'/><rect x='10.5' y='2' width='3' height='3' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 12.5A5 5 0 1 0 15 12.5A3.75 3.75 0 1 0 9 12.5z'/><rect x='10.5' y='2' width='3' height='3' rx='1'/><circle cx='12' cy='15' r='1.6'/><path d='M12 6.5V5M10.5 18.75h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
