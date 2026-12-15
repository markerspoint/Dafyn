<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2 1.9 3.25 3.35 3.25 4.75a3.25 3.25 0 0 1-6.5 0c0-1.4 1.25-2.85 3.25-4.75z'/><path d='M9.75 18.25v-4.5a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v4.5'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/><path d='M14.25 15.5h3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2 1.9 3.25 3.35 3.25 4.75a3.25 3.25 0 0 1-6.5 0c0-1.4 1.25-2.85 3.25-4.75z'/><rect x='9.75' y='12.75' width='4.5' height='5.5' rx='1'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 15.5h3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c2 1.9 3.25 3.35 3.25 4.75a3.25 3.25 0 0 1-6.5 0c0-1.4 1.25-2.85 3.25-4.75z'/><rect x='9.75' y='12.75' width='4.5' height='5.5' rx='1'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2 1.9 3.25 3.35 3.25 4.75a3.25 3.25 0 0 1-6.5 0c0-1.4 1.25-2.85 3.25-4.75z'/><path d='M9.75 18.25v-4.5a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v4.5'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/><path d='M14.25 15.5h3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
