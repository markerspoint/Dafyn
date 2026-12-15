<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.13 14.07H16.38A3.47 3.47 0 1 0 15.64 7.22A4.39 4.39 0 0 0 6.91 8.07A3.01 3.01 0 0 0 7.13 14.07z'/><circle cx='7.83' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='11.99' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='16.15' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='9.91' cy='20.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='14.07' cy='20.31' r='1.11' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.13 14.07H16.38A3.47 3.47 0 1 0 15.64 7.22A4.39 4.39 0 0 0 6.91 8.07A3.01 3.01 0 0 0 7.13 14.07z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.83' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='11.99' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='16.15' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='9.91' cy='20.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='14.07' cy='20.31' r='1.11' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.13 14.07H16.38A3.47 3.47 0 1 0 15.64 7.22A4.39 4.39 0 0 0 6.91 8.07A3.01 3.01 0 0 0 7.13 14.07z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.13 14.07H16.38A3.47 3.47 0 1 0 15.64 7.22A4.39 4.39 0 0 0 6.91 8.07A3.01 3.01 0 0 0 7.13 14.07z'/><circle cx='7.83' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='11.99' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='16.15' cy='17.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='9.91' cy='20.31' r='1.11' fill='currentColor' stroke='none'/><circle cx='14.07' cy='20.31' r='1.11' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
