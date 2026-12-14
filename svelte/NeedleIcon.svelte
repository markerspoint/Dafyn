<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.5a1.75 1.75 0 0 1 1.75 1.75V15.5L12 22.5 10.25 15.5V3.25A1.75 1.75 0 0 1 12 1.5z' transform='rotate(45 12 12)'/><path d='M12 3.5v3' transform='rotate(45 12 12)'/><path d='M17.5 7c3 1.5 3.75 5.5 1.5 7.75s-5.5 1.5-5 5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v3' transform='rotate(45 12 12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.5a1.75 1.75 0 0 1 1.75 1.75V15.5L12 22.5 10.25 15.5V3.25A1.75 1.75 0 0 1 12 1.5z' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 7c3 1.5 3.75 5.5 1.5 7.75s-5.5 1.5-5 5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 1.5a1.75 1.75 0 0 1 1.75 1.75V15.5L12 22.5 10.25 15.5V3.25A1.75 1.75 0 0 1 12 1.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.5a1.75 1.75 0 0 1 1.75 1.75V15.5L12 22.5 10.25 15.5V3.25A1.75 1.75 0 0 1 12 1.5z' transform='rotate(45 12 12)'/><path d='M12 3.5v3' transform='rotate(45 12 12)'/><path d='M17.5 7c3 1.5 3.75 5.5 1.5 7.75s-5.5 1.5-5 5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
