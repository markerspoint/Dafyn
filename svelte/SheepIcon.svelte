<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.25a2.75 2.75 0 0 1-2.25-4.25 2.75 2.75 0 0 1 1.75-4.5A2.75 2.75 0 0 1 10 5.75a2.75 2.75 0 0 1 4.5 1.5 2.75 2.75 0 0 1 2 4.25 2.75 2.75 0 0 1-2 4.75z'/><ellipse cx='19' cy='8.25' rx='2.5' ry='2.25'/><path d='M19.5 7.75v0.01'/><path d='M7.5 16.25v3.75M13 16.25v3.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 6.3A2.5 2.25 0 0 0 17.75 10.2' stroke-width='1.5'/><path d='M19.5 7.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.25a2.75 2.75 0 0 1-2.25-4.25 2.75 2.75 0 0 1 1.75-4.5A2.75 2.75 0 0 1 10 5.75a2.75 2.75 0 0 1 4.5 1.5 2.75 2.75 0 0 1 2 4.25 2.75 2.75 0 0 1-2 4.75z'/><ellipse cx='19' cy='8.25' rx='2.5' ry='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 16.25v3.75M13 16.25v3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M6 16.25a2.75 2.75 0 0 1-2.25-4.25 2.75 2.75 0 0 1 1.75-4.5A2.75 2.75 0 0 1 10 5.75a2.75 2.75 0 0 1 4.5 1.5 2.75 2.75 0 0 1 2 4.25 2.75 2.75 0 0 1-2 4.75z'/><ellipse cx='19' cy='8.25' rx='2.5' ry='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.25a2.75 2.75 0 0 1-2.25-4.25 2.75 2.75 0 0 1 1.75-4.5A2.75 2.75 0 0 1 10 5.75a2.75 2.75 0 0 1 4.5 1.5 2.75 2.75 0 0 1 2 4.25 2.75 2.75 0 0 1-2 4.75z'/><ellipse cx='19' cy='8.25' rx='2.5' ry='2.25'/><path d='M19.5 7.75v0.01'/><path d='M7.5 16.25v3.75M13 16.25v3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
