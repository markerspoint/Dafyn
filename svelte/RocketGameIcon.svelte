<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 2.1 4.25 5.25 4.25 8.75V16.5h-8.5v-5.25c0-3.5 1.35-6.65 4.25-8.75z'/><path d='M7.75 12.25 5 14.75V18l2.75-1.75zM16.25 12.25 19 14.75V18l-2.75-1.75z'/><path d='M10.25 18.25h3.5L12 21.5z'/><circle cx='12' cy='9.25' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 12v4.5M16.25 12v4.5' stroke-width='1.4'/><circle cx='12' cy='9.25' r='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 2.1 4.25 5.25 4.25 8.75V16.5h-8.5v-5.25c0-3.5 1.35-6.65 4.25-8.75z'/><path d='M7.75 12.25 5 14.75V18l2.75-1.75zM16.25 12.25 19 14.75V18l-2.75-1.75z'/><path d='M10.25 18.25h3.5L12 21.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c2.9 2.1 4.25 5.25 4.25 8.75V16.5h-8.5v-5.25c0-3.5 1.35-6.65 4.25-8.75z'/><path d='M7.75 12.25 5 14.75V18l2.75-1.75zM16.25 12.25 19 14.75V18l-2.75-1.75z'/><path d='M10.25 18.25h3.5L12 21.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 2.1 4.25 5.25 4.25 8.75V16.5h-8.5v-5.25c0-3.5 1.35-6.65 4.25-8.75z'/><path d='M7.75 12.25 5 14.75V18l2.75-1.75zM16.25 12.25 19 14.75V18l-2.75-1.75z'/><path d='M10.25 18.25h3.5L12 21.5z'/><circle cx='12' cy='9.25' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
