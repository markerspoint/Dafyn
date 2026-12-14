<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='7.25' width='14' height='14.25' rx='3.5'/><path d='M8 7.25V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5v2.75'/><rect x='8.5' y='10.5' width='7' height='3.25' rx='1'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 7.25h11' stroke-width='1.5'/><rect x='8.5' y='10.5' width='7' height='3.25' rx='1' fill='black'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='7.25' width='14' height='14.25' rx='3.5'/><rect x='8' y='3' width='8' height='5' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='5' y='7.25' width='14' height='14.25' rx='3.5'/><rect x='8' y='3' width='8' height='5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='7.25' width='14' height='14.25' rx='3.5'/><path d='M8 7.25V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5v2.75'/><rect x='8.5' y='10.5' width='7' height='3.25' rx='1'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
