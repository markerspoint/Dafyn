<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5C14.5 7.5 15.75 8.75 15.75 10.5C15.75 12 14.5 12.5 14.5 13.75C14.5 15 17.5 15.25 17.5 17.75C17.5 20 15 21 12 21C9 21 6.5 20 6.5 17.75C6.5 15.25 9.5 15 9.5 13.75C9.5 12.5 8.25 12 8.25 10.5C8.25 8.75 9.5 7.5 12 7.5z'/><circle cx='12' cy='3.25' r='1.5'/><path d='M12 7.5V4.75M12 21v1.25M10.25 15.25v2.75M13.75 15.25v2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 15.25v2.75M13.75 15.25v2.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5C14.5 7.5 15.75 8.75 15.75 10.5C15.75 12 14.5 12.5 14.5 13.75C14.5 15 17.5 15.25 17.5 17.75C17.5 20 15 21 12 21C9 21 6.5 20 6.5 17.75C6.5 15.25 9.5 15 9.5 13.75C9.5 12.5 8.25 12 8.25 10.5C8.25 8.75 9.5 7.5 12 7.5z'/><circle cx='12' cy='3.25' r='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5V4.75M12 21v1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 7.5C14.5 7.5 15.75 8.75 15.75 10.5C15.75 12 14.5 12.5 14.5 13.75C14.5 15 17.5 15.25 17.5 17.75C17.5 20 15 21 12 21C9 21 6.5 20 6.5 17.75C6.5 15.25 9.5 15 9.5 13.75C9.5 12.5 8.25 12 8.25 10.5C8.25 8.75 9.5 7.5 12 7.5z'/><circle cx='12' cy='3.25' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5C14.5 7.5 15.75 8.75 15.75 10.5C15.75 12 14.5 12.5 14.5 13.75C14.5 15 17.5 15.25 17.5 17.75C17.5 20 15 21 12 21C9 21 6.5 20 6.5 17.75C6.5 15.25 9.5 15 9.5 13.75C9.5 12.5 8.25 12 8.25 10.5C8.25 8.75 9.5 7.5 12 7.5z'/><circle cx='12' cy='3.25' r='1.5'/><path d='M12 7.5V4.75M12 21v1.25M10.25 15.25v2.75M13.75 15.25v2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
