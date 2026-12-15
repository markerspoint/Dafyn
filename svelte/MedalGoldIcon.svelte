<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11l-3.25 6.75h-4.5z'/><circle cx='12' cy='15' r='5.75'/><path d='M12.00 12.40 12.68 14.07 14.47 14.20 13.09 15.36 13.53 17.10 12.00 16.15 10.47 17.10 10.91 15.36 9.53 14.20 11.32 14.07z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v4.5' stroke-width='1.5'/><path d='M9 9.75h6' stroke-width='1.5'/><path d='M12.00 12.40 12.68 14.07 14.47 14.20 13.09 15.36 13.53 17.10 12.00 16.15 10.47 17.10 10.91 15.36 9.53 14.20 11.32 14.07z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11l-3.25 6.75h-4.5z'/><circle cx='12' cy='15' r='5.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 3h11l-3.25 6.75h-4.5z'/><circle cx='12' cy='15' r='5.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11l-3.25 6.75h-4.5z'/><circle cx='12' cy='15' r='5.75'/><path d='M12.00 12.40 12.68 14.07 14.47 14.20 13.09 15.36 13.53 17.10 12.00 16.15 10.47 17.10 10.91 15.36 9.53 14.20 11.32 14.07z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
