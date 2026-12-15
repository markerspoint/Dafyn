<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M15.5 7.75a2.75 2.75 0 1 1 4 2.45c-.9.45-1.5 1.1-1.5 2.05v.75'/><circle cx='18' cy='17' r='1.1' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 7.75a2.75 2.75 0 1 1 4 2.45c-.9.45-1.5 1.1-1.5 2.05v.75'/><circle cx='18' cy='17' r='1.1' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M15.5 7.75a2.75 2.75 0 1 1 4 2.45c-.9.45-1.5 1.1-1.5 2.05v.75'/><circle cx='18' cy='17' r='1.1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
