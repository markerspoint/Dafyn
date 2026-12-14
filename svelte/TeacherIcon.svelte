<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='3' width='11.5' height='9.5' rx='2.5'/><circle cx='5.25' cy='10.5' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5'/><path d='M13.25 6.5h5M13.25 9.5h2.5'/><path d='M9.5 16.25l3.5-2.25M14.5 12.5l-.75 2.75M18.5 12.5l.75 2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 6.5h5M13.25 9.5h2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='3' width='11.5' height='9.5' rx='2.5'/><circle cx='5.25' cy='10.5' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 16.25l3.5-2.25M14.5 12.5l-.75 2.75M18.5 12.5l.75 2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='10' y='3' width='11.5' height='9.5' rx='2.5'/><circle cx='5.25' cy='10.5' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='3' width='11.5' height='9.5' rx='2.5'/><circle cx='5.25' cy='10.5' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5'/><path d='M13.25 6.5h5M13.25 9.5h2.5'/><path d='M9.5 16.25l3.5-2.25M14.5 12.5l-.75 2.75M18.5 12.5l.75 2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
