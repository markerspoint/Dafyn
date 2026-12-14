<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='11' width='3.5' height='10' rx='1.75' transform='rotate(45 7.75 16)'/><path d='M11.25 12.5l4-4'/><path d='M17.5 6.25l2.25-2.25M18 9.25h2.75M14.75 5.75v-2.5'/><path d='M5.5 17l1.5 1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 17l1.5 1.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='11' width='3.5' height='10' rx='1.75' transform='rotate(45 7.75 16)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.5l4-4'/><path d='M17.5 6.25l2.25-2.25M18 9.25h2.75M14.75 5.75v-2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='6' y='11' width='3.5' height='10' rx='1.75' transform='rotate(45 7.75 16)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='11' width='3.5' height='10' rx='1.75' transform='rotate(45 7.75 16)'/><path d='M11.25 12.5l4-4'/><path d='M17.5 6.25l2.25-2.25M18 9.25h2.75M14.75 5.75v-2.5'/><path d='M5.5 17l1.5 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
