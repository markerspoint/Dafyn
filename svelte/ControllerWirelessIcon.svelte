<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6h9a5 5 0 0 1 4.9 4l.85 4.75a2.9 2.9 0 0 1-5.05 2.45L15.5 15.5h-7l-1.7 1.7a2.9 2.9 0 0 1-5.05-2.45L2.6 10a5 5 0 0 1 4.9-4z' transform='translate(0 3.5)'/><path d='M6.75 10.75h3M8.25 9.25v3' transform='translate(0 3.5)'/><circle cx='15.75' cy='14.6' r='1.05' fill='currentColor' stroke='none'/><path d='M9.75 4.75a3.5 3.5 0 0 1 4.5 0M7.75 2.75a6.5 6.5 0 0 1 8.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 10.75h3M8.25 9.25v3' transform='translate(0 3.5)' stroke-width='1.8'/><circle cx='15.75' cy='14.6' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6h9a5 5 0 0 1 4.9 4l.85 4.75a2.9 2.9 0 0 1-5.05 2.45L15.5 15.5h-7l-1.7 1.7a2.9 2.9 0 0 1-5.05-2.45L2.6 10a5 5 0 0 1 4.9-4z' transform='translate(0 3.5)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 4.75a3.5 3.5 0 0 1 4.5 0M7.75 2.75a6.5 6.5 0 0 1 8.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M7.5 6h9a5 5 0 0 1 4.9 4l.85 4.75a2.9 2.9 0 0 1-5.05 2.45L15.5 15.5h-7l-1.7 1.7a2.9 2.9 0 0 1-5.05-2.45L2.6 10a5 5 0 0 1 4.9-4z' transform='translate(0 3.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6h9a5 5 0 0 1 4.9 4l.85 4.75a2.9 2.9 0 0 1-5.05 2.45L15.5 15.5h-7l-1.7 1.7a2.9 2.9 0 0 1-5.05-2.45L2.6 10a5 5 0 0 1 4.9-4z' transform='translate(0 3.5)'/><path d='M6.75 10.75h3M8.25 9.25v3' transform='translate(0 3.5)'/><circle cx='15.75' cy='14.6' r='1.05' fill='currentColor' stroke='none'/><path d='M9.75 4.75a3.5 3.5 0 0 1 4.5 0M7.75 2.75a6.5 6.5 0 0 1 8.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
