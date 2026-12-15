<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M5 7.25h14M5 16.75h14'/><path d='M12 9.5c1 1.1 1.75 2 1.75 2.9a1.75 1.75 0 0 1-3.5 0c0-.9.75-1.8 1.75-2.9z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 7.25h14M5 16.75h14' stroke-width='1.5'/><path d='M12 9.5c1 1.1 1.75 2 1.75 2.9a1.75 1.75 0 0 1-3.5 0c0-.9.75-1.8 1.75-2.9z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M5 7.25h14M5 16.75h14'/><path d='M12 9.5c1 1.1 1.75 2 1.75 2.9a1.75 1.75 0 0 1-3.5 0c0-.9.75-1.8 1.75-2.9z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
