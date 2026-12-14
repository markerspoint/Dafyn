<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0zM16.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0z'/><path d='M6.5 12.75a1 1 0 0 1 .55-.9l4.5-2.25a1 1 0 0 1 .9 0l4.5 2.25a1 1 0 0 1 .55.9v3.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z'/><path d='M7.25 6.5h9.5M12 6.5v3M12 17.25v3.25M8.5 20.5h7'/><path d='M9.5 14.5h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 14.5h5' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0zM16.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0z'/><path d='M6.5 12.75a1 1 0 0 1 .55-.9l4.5-2.25a1 1 0 0 1 .9 0l4.5 2.25a1 1 0 0 1 .55.9v3.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 6.5h9.5M12 6.5v3M12 17.25v3.25M8.5 20.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0zM16.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0z'/><path d='M6.5 12.75a1 1 0 0 1 .55-.9l4.5-2.25a1 1 0 0 1 .9 0l4.5 2.25a1 1 0 0 1 .55.9v3.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0zM16.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0z'/><path d='M6.5 12.75a1 1 0 0 1 .55-.9l4.5-2.25a1 1 0 0 1 .9 0l4.5 2.25a1 1 0 0 1 .55.9v3.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z'/><path d='M7.25 6.5h9.5M12 6.5v3M12 17.25v3.25M8.5 20.5h7'/><path d='M9.5 14.5h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
