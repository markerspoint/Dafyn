<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75c2.6 3.25 3.9 7.5 3.9 11.5 0 3.6-1.5 6.6-3.9 8.25-2.4-1.65-3.9-4.65-3.9-8.25 0-4 1.3-8.25 3.9-11.5z' transform='rotate(45 12 12)'/><path d='M9.25 15.5h5.5M12 6v6' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 15.5h5.5M12 6v6' stroke-width='1.6' transform='rotate(45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75c2.6 3.25 3.9 7.5 3.9 11.5 0 3.6-1.5 6.6-3.9 8.25-2.4-1.65-3.9-4.65-3.9-8.25 0-4 1.3-8.25 3.9-11.5z' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 1.75c2.6 3.25 3.9 7.5 3.9 11.5 0 3.6-1.5 6.6-3.9 8.25-2.4-1.65-3.9-4.65-3.9-8.25 0-4 1.3-8.25 3.9-11.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75c2.6 3.25 3.9 7.5 3.9 11.5 0 3.6-1.5 6.6-3.9 8.25-2.4-1.65-3.9-4.65-3.9-8.25 0-4 1.3-8.25 3.9-11.5z' transform='rotate(45 12 12)'/><path d='M9.25 15.5h5.5M12 6v6' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
