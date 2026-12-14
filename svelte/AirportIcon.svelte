<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3.5h12.8a1 1 0 0 1 .95 1.3l-1.3 4.3a1.5 1.5 0 0 1-1.45 1.05h-9.2a1.5 1.5 0 0 1-1.45-1.05L4.65 4.8a1 1 0 0 1 .95-1.3z'/><path d='M9.5 10.15v10.35M14.5 10.15v10.35'/><path d='M5 20.5h14'/><path d='M8 6.75h8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6.75h8' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3.5h12.8a1 1 0 0 1 .95 1.3l-1.3 4.3a1.5 1.5 0 0 1-1.45 1.05h-9.2a1.5 1.5 0 0 1-1.45-1.05L4.65 4.8a1 1 0 0 1 .95-1.3z'/><rect x='9.5' y='10.15' width='5' height='10.35' rx='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 20.5h14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M5.6 3.5h12.8a1 1 0 0 1 .95 1.3l-1.3 4.3a1.5 1.5 0 0 1-1.45 1.05h-9.2a1.5 1.5 0 0 1-1.45-1.05L4.65 4.8a1 1 0 0 1 .95-1.3z'/><rect x='9.5' y='10.15' width='5' height='10.35' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3.5h12.8a1 1 0 0 1 .95 1.3l-1.3 4.3a1.5 1.5 0 0 1-1.45 1.05h-9.2a1.5 1.5 0 0 1-1.45-1.05L4.65 4.8a1 1 0 0 1 .95-1.3z'/><path d='M9.5 10.15v10.35M14.5 10.15v10.35'/><path d='M5 20.5h14'/><path d='M8 6.75h8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
