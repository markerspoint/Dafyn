<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c.4 0 .75.2.95.55l4.6 9.2c.4.85-.5 1.7-1.35 1.3l-3.55-1.75a1.5 1.5 0 0 0-1.3 0L7.8 13.8c-.85.4-1.75-.45-1.35-1.3l4.6-9.2c.2-.35.55-.55.95-.55z'/><path d='M9.5 21.25v-4.5l5 4.5v-4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c.4 0 .75.2.95.55l4.6 9.2c.4.85-.5 1.7-1.35 1.3l-3.55-1.75a1.5 1.5 0 0 0-1.3 0L7.8 13.8c-.85.4-1.75-.45-1.35-1.3l4.6-9.2c.2-.35.55-.55.95-.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 21.25v-4.5l5 4.5v-4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c.4 0 .75.2.95.55l4.6 9.2c.4.85-.5 1.7-1.35 1.3l-3.55-1.75a1.5 1.5 0 0 0-1.3 0L7.8 13.8c-.85.4-1.75-.45-1.35-1.3l4.6-9.2c.2-.35.55-.55.95-.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c.4 0 .75.2.95.55l4.6 9.2c.4.85-.5 1.7-1.35 1.3l-3.55-1.75a1.5 1.5 0 0 0-1.3 0L7.8 13.8c-.85.4-1.75-.45-1.35-1.3l4.6-9.2c.2-.35.55-.55.95-.55z'/><path d='M9.5 21.25v-4.5l5 4.5v-4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
