<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.75c0-2.5 4-4.5 9-4.5s9 2 9 4.5v5.75c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/><path d='M3 9.75c0 2.5 4 4.5 9 4.5s9-2 9-4.5'/><path d='M12 5.25V2.5l2.75 1.25L12 5'/><ellipse cx='12' cy='9.75' rx='4.25' ry='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.75c0 2.5 4 4.5 9 4.5s9-2 9-4.5'/><ellipse cx='12' cy='9.75' rx='4.25' ry='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.75c0-2.5 4-4.5 9-4.5s9 2 9 4.5v5.75c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.25V2.5l2.75 1.25L12 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 9.75c0-2.5 4-4.5 9-4.5s9 2 9 4.5v5.75c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.75c0-2.5 4-4.5 9-4.5s9 2 9 4.5v5.75c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/><path d='M3 9.75c0 2.5 4 4.5 9 4.5s9-2 9-4.5'/><path d='M12 5.25V2.5l2.75 1.25L12 5'/><ellipse cx='12' cy='9.75' rx='4.25' ry='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
