<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5h13l-1.4 15a3 3 0 0 1-3 2.75H9.9a3 3 0 0 1-3-2.75z'/><path d='M6.25 9.25c2-1 3.75 1 5.75 0s3.75-1 5.75 0'/><path d='M12 12.25c-.9 1.1-1.9 2.15-1.9 3.3a1.9 1.9 0 0 0 3.8 0c0-1.15-1-2.2-1.9-3.3z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 9.25c2-1 3.75 1 5.75 0s3.75-1 5.75 0' stroke-width='1.8'/><path d='M12 12.25c-.9 1.1-1.9 2.15-1.9 3.3a1.9 1.9 0 0 0 3.8 0c0-1.15-1-2.2-1.9-3.3z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5h13l-1.4 15a3 3 0 0 1-3 2.75H9.9a3 3 0 0 1-3-2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 3.5h13l-1.4 15a3 3 0 0 1-3 2.75H9.9a3 3 0 0 1-3-2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5h13l-1.4 15a3 3 0 0 1-3 2.75H9.9a3 3 0 0 1-3-2.75z'/><path d='M6.25 9.25c2-1 3.75 1 5.75 0s3.75-1 5.75 0'/><path d='M12 12.25c-.9 1.1-1.9 2.15-1.9 3.3a1.9 1.9 0 0 0 3.8 0c0-1.15-1-2.2-1.9-3.3z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
