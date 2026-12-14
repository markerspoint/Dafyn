<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='10' width='10.75' height='10.75' rx='3.25'/><path d='M12.9 18.6l2.475-6 2.475 6M13.6 16.9h3.55'/><path d='M14 7.5V6.75A3.25 3.25 0 0 0 10.75 3.5H6.5a3.25 3.25 0 0 0-3.25 3.25V11A3.25 3.25 0 0 0 6.5 14.25h.75'/><path d='M5.75 7h5M8.25 7c0 2-.75 3.5-2.25 4.25M8.5 8.75c.5.75 1.1 1.3 1.75 1.6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.9 18.6l2.475-6 2.475 6M13.6 16.9h3.55' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='10' width='10.75' height='10.75' rx='3.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 7.5V6.75A3.25 3.25 0 0 0 10.75 3.5H6.5a3.25 3.25 0 0 0-3.25 3.25V11A3.25 3.25 0 0 0 6.5 14.25h.75'/><path d='M5.75 7h5M8.25 7c0 2-.75 3.5-2.25 4.25M8.5 8.75c.5.75 1.1 1.3 1.75 1.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='10' y='10' width='10.75' height='10.75' rx='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='10' width='10.75' height='10.75' rx='3.25'/><path d='M12.9 18.6l2.475-6 2.475 6M13.6 16.9h3.55'/><path d='M14 7.5V6.75A3.25 3.25 0 0 0 10.75 3.5H6.5a3.25 3.25 0 0 0-3.25 3.25V11A3.25 3.25 0 0 0 6.5 14.25h.75'/><path d='M5.75 7h5M8.25 7c0 2-.75 3.5-2.25 4.25M8.5 8.75c.5.75 1.1 1.3 1.75 1.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
