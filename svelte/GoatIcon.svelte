<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.5h5.5a2 2 0 0 1 2 2v5.75c0 2.6-1.75 4.6-4 5L12 21.25l-.75-2C9 18.85 7.25 16.85 7.25 14.25V8.5a2 2 0 0 1 2-2z'/><path d='M7.25 9.25 4.5 10.5a.9.9 0 0 0 .35 1.75h2.4M16.75 9.25l2.75 1.25a.9.9 0 0 1-.35 1.75h-2.4'/><path d='M11.25 15.75h1.5'/><path d='M10 11v0.5M14 11v0.5'/><path d='M9.5 6.5C9.25 4.75 8 3.5 6 3.25M14.5 6.5c.25-1.75 1.5-3 3.5-3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 15.75h1.5'/><path d='M10 11v0.5M14 11v0.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.5h5.5a2 2 0 0 1 2 2v5.75c0 2.6-1.75 4.6-4 5L12 21.25l-.75-2C9 18.85 7.25 16.85 7.25 14.25V8.5a2 2 0 0 1 2-2z'/><path d='M7.25 9.25 4.5 10.5a.9.9 0 0 0 .35 1.75h2.4z'/><path d='M16.75 9.25l2.75 1.25a.9.9 0 0 1-.35 1.75h-2.4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 6.5C9.25 4.75 8 3.5 6 3.25M14.5 6.5c.25-1.75 1.5-3 3.5-3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M9.25 6.5h5.5a2 2 0 0 1 2 2v5.75c0 2.6-1.75 4.6-4 5L12 21.25l-.75-2C9 18.85 7.25 16.85 7.25 14.25V8.5a2 2 0 0 1 2-2z'/><path d='M7.25 9.25 4.5 10.5a.9.9 0 0 0 .35 1.75h2.4z'/><path d='M16.75 9.25l2.75 1.25a.9.9 0 0 1-.35 1.75h-2.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.5h5.5a2 2 0 0 1 2 2v5.75c0 2.6-1.75 4.6-4 5L12 21.25l-.75-2C9 18.85 7.25 16.85 7.25 14.25V8.5a2 2 0 0 1 2-2z'/><path d='M7.25 9.25 4.5 10.5a.9.9 0 0 0 .35 1.75h2.4M16.75 9.25l2.75 1.25a.9.9 0 0 1-.35 1.75h-2.4'/><path d='M11.25 15.75h1.5'/><path d='M10 11v0.5M14 11v0.5'/><path d='M9.5 6.5C9.25 4.75 8 3.5 6 3.25M14.5 6.5c.25-1.75 1.5-3 3.5-3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
