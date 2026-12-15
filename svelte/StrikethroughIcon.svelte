<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15'/><path d='M3.75 12h16.5'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15' fill='none' stroke-width='3'/><path d='M3.75 12h16.5' fill='none' stroke-width='3'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15' fill='none' stroke-width='3'/><path d='M3.75 12h16.5' fill='none' stroke-width='3'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15'/><path d='M3.75 12h16.5'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15' fill='none' stroke-width='3'/><path d='M3.75 12h16.5' fill='none' stroke-width='3'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
