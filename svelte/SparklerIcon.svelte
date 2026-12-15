<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 2.75Q16 7.5 20.75 8.25Q16 9 15.25 13.75Q14.5 9 9.75 8.25Q14.5 7.5 15.25 2.75z'/><path d='M4 20l7.5-7.5'/><circle cx='8.5' cy='4' r='1' fill='currentColor' stroke='none'/><circle cx='20' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 2.75Q16 7.5 20.75 8.25Q16 9 15.25 13.75Q14.5 9 9.75 8.25Q14.5 7.5 15.25 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20l7.5-7.5'/><circle cx='8.5' cy='4' r='1' fill='currentColor' stroke='none'/><circle cx='20' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.25 2.75Q16 7.5 20.75 8.25Q16 9 15.25 13.75Q14.5 9 9.75 8.25Q14.5 7.5 15.25 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 2.75Q16 7.5 20.75 8.25Q16 9 15.25 13.75Q14.5 9 9.75 8.25Q14.5 7.5 15.25 2.75z'/><path d='M4 20l7.5-7.5'/><circle cx='8.5' cy='4' r='1' fill='currentColor' stroke='none'/><circle cx='20' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
