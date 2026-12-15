<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9A4.5 4.5 0 0 1 21 8v5a4.5 4.5 0 0 1-4.5 4.5H11l-3.25 2.85c-.4.35-1 .05-1-.45V17.5h-.25A4.5 4.5 0 0 1 3 13V8a4.5 4.5 0 0 1 4.5-4.5z'/><path d='M12 7v4.25'/><circle cx='12' cy='14' r='1.15' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7v4.25' stroke-width='2.2'/><circle cx='12' cy='14' r='1.45' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9A4.5 4.5 0 0 1 21 8v5a4.5 4.5 0 0 1-4.5 4.5H11l-3.25 2.85c-.4.35-1 .05-1-.45V17.5h-.25A4.5 4.5 0 0 1 3 13V8a4.5 4.5 0 0 1 4.5-4.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 3.5h9A4.5 4.5 0 0 1 21 8v5a4.5 4.5 0 0 1-4.5 4.5H11l-3.25 2.85c-.4.35-1 .05-1-.45V17.5h-.25A4.5 4.5 0 0 1 3 13V8a4.5 4.5 0 0 1 4.5-4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9A4.5 4.5 0 0 1 21 8v5a4.5 4.5 0 0 1-4.5 4.5H11l-3.25 2.85c-.4.35-1 .05-1-.45V17.5h-.25A4.5 4.5 0 0 1 3 13V8a4.5 4.5 0 0 1 4.5-4.5z'/><path d='M12 7v4.25'/><circle cx='12' cy='14' r='1.15' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
