<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7 16 4.5l3.25 11-10.75 3.75z'/><circle cx='4.75' cy='7' r='1.25' fill='currentColor'/><circle cx='16' cy='4.5' r='1.25' fill='currentColor'/><circle cx='19.25' cy='15.5' r='1.25' fill='currentColor'/><circle cx='8.5' cy='19.25' r='1.25' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7 16 4.5l3.25 11-10.75 3.75zM7.7 8.85l6.75-1.5 1.95 6.6-6.45 2.25z' fill-rule='evenodd'/><circle cx='4.75' cy='7' r='1.75'/><circle cx='16' cy='4.5' r='1.75'/><circle cx='19.25' cy='15.5' r='1.75'/><circle cx='8.5' cy='19.25' r='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.75 7 16 4.5l3.25 11-10.75 3.75zM7.7 8.85l6.75-1.5 1.95 6.6-6.45 2.25z' fill-rule='evenodd'/><circle cx='4.75' cy='7' r='1.75'/><circle cx='16' cy='4.5' r='1.75'/><circle cx='19.25' cy='15.5' r='1.75'/><circle cx='8.5' cy='19.25' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7 16 4.5l3.25 11-10.75 3.75z'/><circle cx='4.75' cy='7' r='1.25' fill='currentColor'/><circle cx='16' cy='4.5' r='1.25' fill='currentColor'/><circle cx='19.25' cy='15.5' r='1.25' fill='currentColor'/><circle cx='8.5' cy='19.25' r='1.25' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
