<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h10a2.5 2.5 0 0 1 2.5 2.5v14.9c0 .8-.9 1.25-1.55.8L12 16.75 6.05 20.95c-.65.45-1.55 0-1.55-.8V5.25A2.5 2.5 0 0 1 7 2.75z'/><path d='M12 13c-2.1-1.4-3.15-2.55-3.15-3.8 0-1 .75-1.7 1.65-1.7.65 0 1.15.35 1.5.9.35-.55.85-.9 1.5-.9.9 0 1.65.7 1.65 1.7 0 1.25-1.05 2.4-3.15 3.8z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13c-2.1-1.4-3.15-2.55-3.15-3.8 0-1 .75-1.7 1.65-1.7.65 0 1.15.35 1.5.9.35-.55.85-.9 1.5-.9.9 0 1.65.7 1.65 1.7 0 1.25-1.05 2.4-3.15 3.8z' fill='black' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h10a2.5 2.5 0 0 1 2.5 2.5v14.9c0 .8-.9 1.25-1.55.8L12 16.75 6.05 20.95c-.65.45-1.55 0-1.55-.8V5.25A2.5 2.5 0 0 1 7 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 2.75h10a2.5 2.5 0 0 1 2.5 2.5v14.9c0 .8-.9 1.25-1.55.8L12 16.75 6.05 20.95c-.65.45-1.55 0-1.55-.8V5.25A2.5 2.5 0 0 1 7 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h10a2.5 2.5 0 0 1 2.5 2.5v14.9c0 .8-.9 1.25-1.55.8L12 16.75 6.05 20.95c-.65.45-1.55 0-1.55-.8V5.25A2.5 2.5 0 0 1 7 2.75z'/><path d='M12 13c-2.1-1.4-3.15-2.55-3.15-3.8 0-1 .75-1.7 1.65-1.7.65 0 1.15.35 1.5.9.35-.55.85-.9 1.5-.9.9 0 1.65.7 1.65 1.7 0 1.25-1.05 2.4-3.15 3.8z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
