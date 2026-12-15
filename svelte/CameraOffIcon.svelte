<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 6.5h1.25l1.2-1.85A1.5 1.5 0 0 1 10.7 4h2.6a1.5 1.5 0 0 1 1.25.65l1.2 1.85H17a4 4 0 0 1 4 4V16a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5.5a4 4 0 0 1 4-4z'/><circle cx='12' cy='13' r='3.5'/><path d='M4 4l16 16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='3.5' fill='black'/><path d='M4 4l16 16' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 6.5h1.25l1.2-1.85A1.5 1.5 0 0 1 10.7 4h2.6a1.5 1.5 0 0 1 1.25.65l1.2 1.85H17a4 4 0 0 1 4 4V16a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5.5a4 4 0 0 1 4-4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4l16 16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 6.5h1.25l1.2-1.85A1.5 1.5 0 0 1 10.7 4h2.6a1.5 1.5 0 0 1 1.25.65l1.2 1.85H17a4 4 0 0 1 4 4V16a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5.5a4 4 0 0 1 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 6.5h1.25l1.2-1.85A1.5 1.5 0 0 1 10.7 4h2.6a1.5 1.5 0 0 1 1.25.65l1.2 1.85H17a4 4 0 0 1 4 4V16a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5.5a4 4 0 0 1 4-4z'/><circle cx='12' cy='13' r='3.5'/><path d='M4 4l16 16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
