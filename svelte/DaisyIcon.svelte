<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.37 8.07C8.71 1.24 15.29 1.24 13.63 8.07C17.28 2.07 21.93 6.72 15.93 10.37C22.76 8.71 22.76 15.29 15.93 13.63C21.93 17.28 17.28 21.93 13.63 15.93C15.29 22.76 8.71 22.76 10.37 15.93C6.72 21.93 2.07 17.28 8.07 13.63C1.24 15.29 1.24 8.71 8.07 10.37C2.07 6.72 6.72 2.07 10.37 8.07z'/><circle cx='12' cy='12' r='2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.37 8.07C8.71 1.24 15.29 1.24 13.63 8.07C17.28 2.07 21.93 6.72 15.93 10.37C22.76 8.71 22.76 15.29 15.93 13.63C21.93 17.28 17.28 21.93 13.63 15.93C15.29 22.76 8.71 22.76 10.37 15.93C6.72 21.93 2.07 17.28 8.07 13.63C1.24 15.29 1.24 8.71 8.07 10.37C2.07 6.72 6.72 2.07 10.37 8.07z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M10.37 8.07C8.71 1.24 15.29 1.24 13.63 8.07C17.28 2.07 21.93 6.72 15.93 10.37C22.76 8.71 22.76 15.29 15.93 13.63C21.93 17.28 17.28 21.93 13.63 15.93C15.29 22.76 8.71 22.76 10.37 15.93C6.72 21.93 2.07 17.28 8.07 13.63C1.24 15.29 1.24 8.71 8.07 10.37C2.07 6.72 6.72 2.07 10.37 8.07z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.37 8.07C8.71 1.24 15.29 1.24 13.63 8.07C17.28 2.07 21.93 6.72 15.93 10.37C22.76 8.71 22.76 15.29 15.93 13.63C21.93 17.28 17.28 21.93 13.63 15.93C15.29 22.76 8.71 22.76 10.37 15.93C6.72 21.93 2.07 17.28 8.07 13.63C1.24 15.29 1.24 8.71 8.07 10.37C2.07 6.72 6.72 2.07 10.37 8.07z'/><circle cx='12' cy='12' r='2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
