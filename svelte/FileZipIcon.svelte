<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/><path d='M8 5.25h1.5M9.5 7.5h1.5M8 9.75h1.5'/><rect x='8' y='12.5' width='3' height='5' rx='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19' stroke-width='1.75'/><path d='M8 5.25h1.5M9.5 7.5h1.5M8 9.75h1.5'/><rect x='8' y='12.5' width='3' height='5' rx='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/><path d='M8 5.25h1.5M9.5 7.5h1.5M8 9.75h1.5'/><rect x='8' y='12.5' width='3' height='5' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
