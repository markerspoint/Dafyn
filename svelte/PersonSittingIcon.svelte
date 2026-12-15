<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.93' cy='5.57' r='2.07'/><path d='M8.33 9.93a1.61 1.61 0 0 1 3.22 0v3.45h3.68a1.61 1.61 0 0 1 0 3.22H9.93A1.61 1.61 0 0 1 8.33 14.99z'/><path d='M16.6 15.91v4.59h1.84M5.57 9.93v10.57M5.57 18.2h7.81v2.3M11.31 11.08l2.99 1.38'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.93' cy='5.57' r='2.07'/><path d='M8.33 9.93a1.61 1.61 0 0 1 3.22 0v3.45h3.68a1.61 1.61 0 0 1 0 3.22H9.93A1.61 1.61 0 0 1 8.33 14.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.6 15.91v4.59h1.84M5.57 9.93v10.57M5.57 18.2h7.81v2.3M11.31 11.08l2.99 1.38' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.93' cy='5.57' r='2.07'/><path d='M8.33 9.93a1.61 1.61 0 0 1 3.22 0v3.45h3.68a1.61 1.61 0 0 1 0 3.22H9.93A1.61 1.61 0 0 1 8.33 14.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.93' cy='5.57' r='2.07'/><path d='M8.33 9.93a1.61 1.61 0 0 1 3.22 0v3.45h3.68a1.61 1.61 0 0 1 0 3.22H9.93A1.61 1.61 0 0 1 8.33 14.99z'/><path d='M16.6 15.91v4.59h1.84M5.57 9.93v10.57M5.57 18.2h7.81v2.3M11.31 11.08l2.99 1.38'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.93' cy='5.57' r='2.07'/><path d='M8.33 9.93a1.61 1.61 0 0 1 3.22 0v3.45h3.68a1.61 1.61 0 0 1 0 3.22H9.93A1.61 1.61 0 0 1 8.33 14.99z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.6 15.91v4.59h1.84M5.57 9.93v10.57M5.57 18.2h7.81v2.3M11.31 11.08l2.99 1.38' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
