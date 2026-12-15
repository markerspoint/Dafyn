<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 13.42 6.81 20.03l2.83 -1.42 1.42 1.89 0.94 -5.19'/><path d='M15.54 13.42l1.65 6.61-2.83 -1.42-1.42 1.89-0.94 -5.19'/><circle cx='12' cy='9.4' r='5.9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='9.4' r='2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.46 13.42 6.81 20.03l2.83 -1.42 1.42 1.89 0.94 -5.19z'/><path d='M15.54 13.42l1.65 6.61-2.83 -1.42-1.42 1.89-0.94 -5.19z'/><circle cx='12' cy='9.4' r='5.9'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.4' r='2.36' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 13.42 6.81 20.03l2.83 -1.42 1.42 1.89 0.94 -5.19z'/><path d='M15.54 13.42l1.65 6.61-2.83 -1.42-1.42 1.89-0.94 -5.19z'/><circle cx='12' cy='9.4' r='5.9'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.46 13.42 6.81 20.03l2.83 -1.42 1.42 1.89 0.94 -5.19z'/><path d='M15.54 13.42l1.65 6.61-2.83 -1.42-1.42 1.89-0.94 -5.19z'/><circle cx='12' cy='9.4' r='5.9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 13.42 6.81 20.03l2.83 -1.42 1.42 1.89 0.94 -5.19'/><path d='M15.54 13.42l1.65 6.61-2.83 -1.42-1.42 1.89-0.94 -5.19'/><circle cx='12' cy='9.4' r='5.9'/><circle cx='12' cy='9.4' r='2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
