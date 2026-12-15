<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='15.75' width='9' height='4.75' rx='2.25'/><rect x='6' y='12' width='2.5' height='3.75' rx='.75'/><path d='M19.75 12.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M16.5 15.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M7.25 12C8.5 6 15 3.5 19.75 9.5M7.25 12c2.25-3.25 7.25-3.75 9.25 1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='15.75' width='9' height='4.75' rx='2.25'/><rect x='6' y='12' width='2.5' height='3.75' rx='.75'/><path d='M19.75 12.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M16.5 15.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 12C8.5 6 15 3.5 19.75 9.5M7.25 12c2.25-3.25 7.25-3.75 9.25 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='15.75' width='9' height='4.75' rx='2.25'/><rect x='6' y='12' width='2.5' height='3.75' rx='.75'/><path d='M19.75 12.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M16.5 15.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='15.75' width='9' height='4.75' rx='2.25'/><rect x='6' y='12' width='2.5' height='3.75' rx='.75'/><path d='M19.75 12.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M16.5 15.0c1.1 1.4 2 2.5 2 3.4a2 2 0 0 1-4 0c0-.9.9-2 2-3.4z'/><path d='M7.25 12C8.5 6 15 3.5 19.75 9.5M7.25 12c2.25-3.25 7.25-3.75 9.25 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
