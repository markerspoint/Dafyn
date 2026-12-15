<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.5c-5 0-8.25-3-8.25-8.25 5 0 8.25 3 8.25 8.25z'/><path d='M12 11.25c0-4.75 3-7.75 8.25-7.75 0 4.75-3 7.75-8.25 7.75z'/><path d='M12 20.75V11.25'/><path d='M12 15.5 7.75 11.25M12 11.25l4.25-4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 14.5 7.75 11.25M13 10.25l3.25-3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.5c-5 0-8.25-3-8.25-8.25 5 0 8.25 3 8.25 8.25z'/><path d='M12 11.25c0-4.75 3-7.75 8.25-7.75 0 4.75-3 7.75-8.25 7.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.75V15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 15.5c-5 0-8.25-3-8.25-8.25 5 0 8.25 3 8.25 8.25z'/><path d='M12 11.25c0-4.75 3-7.75 8.25-7.75 0 4.75-3 7.75-8.25 7.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.5c-5 0-8.25-3-8.25-8.25 5 0 8.25 3 8.25 8.25z'/><path d='M12 11.25c0-4.75 3-7.75 8.25-7.75 0 4.75-3 7.75-8.25 7.75z'/><path d='M12 20.75V11.25'/><path d='M12 15.5 7.75 11.25M12 11.25l4.25-4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
