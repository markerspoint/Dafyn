<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5c1.25.75 2.6 1.75 3.6 2.5h5.8c1-.75 2.35-1.75 3.6-2.5a.6.6 0 0 1 .9.5v9.75a7.4 7.4 0 0 1-14.8 0V4a.6.6 0 0 1 .9-.5z'/><circle cx='9' cy='11' r='2.5'/><circle cx='15' cy='11' r='2.5'/><path d='M11.25 15 12 16.25 12.75 15z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='11' r='2.5'/><circle cx='15' cy='11' r='2.5'/><path d='M11.25 15 12 16.25 12.75 15z'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5c1.25.75 2.6 1.75 3.6 2.5h5.8c1-.75 2.35-1.75 3.6-2.5a.6.6 0 0 1 .9.5v9.75a7.4 7.4 0 0 1-14.8 0V4a.6.6 0 0 1 .9-.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 3.5c1.25.75 2.6 1.75 3.6 2.5h5.8c1-.75 2.35-1.75 3.6-2.5a.6.6 0 0 1 .9.5v9.75a7.4 7.4 0 0 1-14.8 0V4a.6.6 0 0 1 .9-.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5c1.25.75 2.6 1.75 3.6 2.5h5.8c1-.75 2.35-1.75 3.6-2.5a.6.6 0 0 1 .9.5v9.75a7.4 7.4 0 0 1-14.8 0V4a.6.6 0 0 1 .9-.5z'/><circle cx='9' cy='11' r='2.5'/><circle cx='15' cy='11' r='2.5'/><path d='M11.25 15 12 16.25 12.75 15z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
