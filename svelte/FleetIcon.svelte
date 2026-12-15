<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2v.75'/><rect x='6' y='8.5' width='9' height='8.5' rx='2'/><path d='M16.5 17v-5.5a1.5 1.5 0 0 1 1.5-1.5h.4a1.5 1.5 0 0 1 1.3.75l1.1 1.9c.13.23.2.49.2.75V17z'/><circle cx='9.25' cy='18.5' r='1.75'/><circle cx='18.5' cy='18.5' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='18.5' r='1.75' stroke-width='4.5' fill='black'/><circle cx='18.5' cy='18.5' r='1.75' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='8.5' width='9' height='8.5' rx='2'/><path d='M16.5 17v-5.5a1.5 1.5 0 0 1 1.5-1.5h.4a1.5 1.5 0 0 1 1.3.75l1.1 1.9c.13.23.2.49.2.75V17z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='18.5' r='1.75'/><circle cx='18.5' cy='18.5' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2v.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6' y='8.5' width='9' height='8.5' rx='2'/><path d='M16.5 17v-5.5a1.5 1.5 0 0 1 1.5-1.5h.4a1.5 1.5 0 0 1 1.3.75l1.1 1.9c.13.23.2.49.2.75V17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2v.75'/><rect x='6' y='8.5' width='9' height='8.5' rx='2'/><path d='M16.5 17v-5.5a1.5 1.5 0 0 1 1.5-1.5h.4a1.5 1.5 0 0 1 1.3.75l1.1 1.9c.13.23.2.49.2.75V17z'/><circle cx='9.25' cy='18.5' r='1.75'/><circle cx='18.5' cy='18.5' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
