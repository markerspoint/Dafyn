<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06h10.2A2.91 2.91 0 1 0 10.78 7.15'/><path d='M3.5 13.95h14.09A2.91 2.91 0 1 1 14.67 16.86'/><path d='M3.5 17.83h5.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='13.7' cy='7.15' r='2.91'/><circle cx='17.58' cy='16.86' r='2.91'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.7' cy='7.15' r='0.97' fill='black'/><circle cx='17.58' cy='16.86' r='0.97' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.7' cy='7.15' r='2.91'/><circle cx='17.58' cy='16.86' r='2.91'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06h10.2A2.91 2.91 0 1 0 10.78 7.15'/><path d='M3.5 13.95h14.09A2.91 2.91 0 1 1 14.67 16.86'/><path d='M3.5 17.83h5.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='13.7' cy='7.15' r='2.91'/><circle cx='17.58' cy='16.86' r='2.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06h10.2A2.91 2.91 0 1 0 10.78 7.15'/><path d='M3.5 13.95h14.09A2.91 2.91 0 1 1 14.67 16.86'/><path d='M3.5 17.83h5.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
