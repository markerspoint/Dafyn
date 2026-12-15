<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.5' width='4.75' height='15' rx='2.25'/><rect x='16.5' y='4.5' width='4.75' height='15' rx='2.25'/><path d='M9.25 9.25h5.5M12.75 7 15 9.25l-2.25 2.25M14.75 14.75h-5.5M11.25 12.5 9 14.75 11.25 17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.5' width='4.75' height='15' rx='2.25'/><rect x='16.5' y='4.5' width='4.75' height='15' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 9.25h5.5M12.75 7 15 9.25l-2.25 2.25M14.75 14.75h-5.5M11.25 12.5 9 14.75 11.25 17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4.5' width='4.75' height='15' rx='2.25'/><rect x='16.5' y='4.5' width='4.75' height='15' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.5' width='4.75' height='15' rx='2.25'/><rect x='16.5' y='4.5' width='4.75' height='15' rx='2.25'/><path d='M9.25 9.25h5.5M12.75 7 15 9.25l-2.25 2.25M14.75 14.75h-5.5M11.25 12.5 9 14.75 11.25 17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
