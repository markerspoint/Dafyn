<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.25A3 3 0 0 1 3.5 13 3.25 3.25 0 0 1 6.75 8.25 3.5 3.5 0 0 1 12 5.5 3.5 3.5 0 0 1 17.25 8.25 3.25 3.25 0 0 1 20.5 13 3 3 0 0 1 18.5 18.25z'/><path d='M3.5 21h17'/><path d='M12 21v-4.5M12 18.25l-2-2M12 17.5l2-1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25v-1.75M12 18.25l-2-2M12 17.5l2-1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.25A3 3 0 0 1 3.5 13 3.25 3.25 0 0 1 6.75 8.25 3.5 3.5 0 0 1 12 5.5 3.5 3.5 0 0 1 17.25 8.25 3.25 3.25 0 0 1 20.5 13 3 3 0 0 1 18.5 18.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 21h17'/><path d='M12 21v-2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M5.5 18.25A3 3 0 0 1 3.5 13 3.25 3.25 0 0 1 6.75 8.25 3.5 3.5 0 0 1 12 5.5 3.5 3.5 0 0 1 17.25 8.25 3.25 3.25 0 0 1 20.5 13 3 3 0 0 1 18.5 18.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.25A3 3 0 0 1 3.5 13 3.25 3.25 0 0 1 6.75 8.25 3.5 3.5 0 0 1 12 5.5 3.5 3.5 0 0 1 17.25 8.25 3.25 3.25 0 0 1 20.5 13 3 3 0 0 1 18.5 18.25z'/><path d='M3.5 21h17'/><path d='M12 21v-4.5M12 18.25l-2-2M12 17.5l2-1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
