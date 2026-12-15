<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 3 5.5 5.5 5.5 8.5a5.5 5.5 0 0 1-11 0c0-1.75.75-3.25 2-4.5.25 1.5 1 2.5 2 3 0-2.5.5-4.75 1.5-7z'/><path d='M12 16.75a2 2 0 0 1-2-2c0-1.25 1-2.5 2-3.5 1 1 2 2.25 2 3.5a2 2 0 0 1-2 2z'/><path d='M4.5 18.25l15 3M19.5 18.25l-15 3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.75a2 2 0 0 1-2-2c0-1.25 1-2.5 2-3.5 1 1 2 2.25 2 3.5a2 2 0 0 1-2 2z' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 3 5.5 5.5 5.5 8.5a5.5 5.5 0 0 1-11 0c0-1.75.75-3.25 2-4.5.25 1.5 1 2.5 2 3 0-2.5.5-4.75 1.5-7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 18.25l15 3M19.5 18.25l-15 3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3.5 3 5.5 5.5 5.5 8.5a5.5 5.5 0 0 1-11 0c0-1.75.75-3.25 2-4.5.25 1.5 1 2.5 2 3 0-2.5.5-4.75 1.5-7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 3 5.5 5.5 5.5 8.5a5.5 5.5 0 0 1-11 0c0-1.75.75-3.25 2-4.5.25 1.5 1 2.5 2 3 0-2.5.5-4.75 1.5-7z'/><path d='M12 16.75a2 2 0 0 1-2-2c0-1.25 1-2.5 2-3.5 1 1 2 2.25 2 3.5a2 2 0 0 1-2 2z'/><path d='M4.5 18.25l15 3M19.5 18.25l-15 3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
