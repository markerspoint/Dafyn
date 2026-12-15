<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14c0-2.75 2-4.5 5-4.5s5 1.75 5 4.5c0 2.25-2 3-2 4.75a3 3 0 0 1-6 0c0-1.75-2-2.5-2-4.75z'/><circle cx='7.25' cy='5.75' r='1.75' fill='currentColor' stroke='none'/><circle cx='10.9' cy='4.1' r='1.5' fill='currentColor' stroke='none'/><circle cx='14.25' cy='4.1' r='1.35' fill='currentColor' stroke='none'/><circle cx='17.1' cy='5.6' r='1.2' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14c0-2.75 2-4.5 5-4.5s5 1.75 5 4.5c0 2.25-2 3-2 4.75a3 3 0 0 1-6 0c0-1.75-2-2.5-2-4.75z'/><circle cx='7.25' cy='5.75' r='1.75' fill='currentColor' stroke='none'/><circle cx='10.9' cy='4.1' r='1.5' fill='currentColor' stroke='none'/><circle cx='14.25' cy='4.1' r='1.35' fill='currentColor' stroke='none'/><circle cx='17.1' cy='5.6' r='1.2' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 14c0-2.75 2-4.5 5-4.5s5 1.75 5 4.5c0 2.25-2 3-2 4.75a3 3 0 0 1-6 0c0-1.75-2-2.5-2-4.75z'/><circle cx='7.25' cy='5.75' r='1.75' fill='currentColor' stroke='none'/><circle cx='10.9' cy='4.1' r='1.5' fill='currentColor' stroke='none'/><circle cx='14.25' cy='4.1' r='1.35' fill='currentColor' stroke='none'/><circle cx='17.1' cy='5.6' r='1.2' fill='currentColor' stroke='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14c0-2.75 2-4.5 5-4.5s5 1.75 5 4.5c0 2.25-2 3-2 4.75a3 3 0 0 1-6 0c0-1.75-2-2.5-2-4.75z'/><circle cx='7.25' cy='5.75' r='1.75' fill='currentColor' stroke='none'/><circle cx='10.9' cy='4.1' r='1.5' fill='currentColor' stroke='none'/><circle cx='14.25' cy='4.1' r='1.35' fill='currentColor' stroke='none'/><circle cx='17.1' cy='5.6' r='1.2' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
