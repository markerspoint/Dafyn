<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.38' cy='18.02' r='2.47'/><path d='M16.95 11.5c-1.89 -1.89 -3.15 -3.33 -3.15 -4.86a3.15 3.15 0 0 1 6.3 0c0 1.53 -1.26 2.97 -3.15 4.86z'/><circle cx='16.95' cy='6.64' r='0.9'/><path d='M8.85 18.02h6.97a2.47 2.47 0 0 0 0 -4.95h-7.65a2.47 2.47 0 0 1 0 -4.95H11.1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.95' cy='6.64' r='0.99' fill='black' stroke='none'/><circle cx='6.38' cy='18.02' r='0.81' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.38' cy='18.02' r='2.47'/><path d='M16.95 11.5c-1.89 -1.89 -3.15 -3.33 -3.15 -4.86a3.15 3.15 0 0 1 6.3 0c0 1.53 -1.26 2.97 -3.15 4.86z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.85 18.02h6.97a2.47 2.47 0 0 0 0 -4.95h-7.65a2.47 2.47 0 0 1 0 -4.95H11.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.38' cy='18.02' r='2.47'/><path d='M16.95 11.5c-1.89 -1.89 -3.15 -3.33 -3.15 -4.86a3.15 3.15 0 0 1 6.3 0c0 1.53 -1.26 2.97 -3.15 4.86z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.38' cy='18.02' r='2.47'/><path d='M16.95 11.5c-1.89 -1.89 -3.15 -3.33 -3.15 -4.86a3.15 3.15 0 0 1 6.3 0c0 1.53 -1.26 2.97 -3.15 4.86z'/><circle cx='16.95' cy='6.64' r='0.9'/><path d='M8.85 18.02h6.97a2.47 2.47 0 0 0 0 -4.95h-7.65a2.47 2.47 0 0 1 0 -4.95H11.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
