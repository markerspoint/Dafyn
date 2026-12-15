<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 9.25c3-1.5 6.25-1 9.25.75 3-1.75 6.25-2.25 9.25-.75 0 4-2 7-4.75 7-2 0-3.25-1.25-4.5-2.75-1.25 1.5-2.5 2.75-4.5 2.75-2.75 0-4.75-3-4.75-7z'/><ellipse cx='7.75' cy='11.75' rx='2' ry='1.25'/><ellipse cx='16.25' cy='11.75' rx='2' ry='1.25'/><path d='M17.5 16.5l2.25 5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='11.75' rx='2' ry='1.25' fill='black'/><ellipse cx='16.25' cy='11.75' rx='2' ry='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 9.25c3-1.5 6.25-1 9.25.75 3-1.75 6.25-2.25 9.25-.75 0 4-2 7-4.75 7-2 0-3.25-1.25-4.5-2.75-1.25 1.5-2.5 2.75-4.5 2.75-2.75 0-4.75-3-4.75-7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 16.5l2.25 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 9.25c3-1.5 6.25-1 9.25.75 3-1.75 6.25-2.25 9.25-.75 0 4-2 7-4.75 7-2 0-3.25-1.25-4.5-2.75-1.25 1.5-2.5 2.75-4.5 2.75-2.75 0-4.75-3-4.75-7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 9.25c3-1.5 6.25-1 9.25.75 3-1.75 6.25-2.25 9.25-.75 0 4-2 7-4.75 7-2 0-3.25-1.25-4.5-2.75-1.25 1.5-2.5 2.75-4.5 2.75-2.75 0-4.75-3-4.75-7z'/><ellipse cx='7.75' cy='11.75' rx='2' ry='1.25'/><ellipse cx='16.25' cy='11.75' rx='2' ry='1.25'/><path d='M17.5 16.5l2.25 5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
