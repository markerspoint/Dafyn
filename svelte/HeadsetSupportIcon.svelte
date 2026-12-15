<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.5' r='3.5'/><path d='M5 21v-.25a4.25 4.25 0 0 1 4.25-4.25h5.5A4.25 4.25 0 0 1 19 20.75V21z'/><rect x='4.5' y='8.75' width='2.75' height='4.75' rx='1.375'/><rect x='16.75' y='8.75' width='2.75' height='4.75' rx='1.375'/><path d='M5.9 9V8.75a6.1 6.1 0 0 1 12.2 0V9M18.1 13.5v.25a1.75 1.75 0 0 1-1.75 1.75H14.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.5' r='3.5'/><path d='M5 21v-.25a4.25 4.25 0 0 1 4.25-4.25h5.5A4.25 4.25 0 0 1 19 20.75V21z'/><rect x='4.5' y='8.75' width='2.75' height='4.75' rx='1.375'/><rect x='16.75' y='8.75' width='2.75' height='4.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.9 9V8.75a6.1 6.1 0 0 1 12.2 0V9M18.1 13.5v.25a1.75 1.75 0 0 1-1.75 1.75H14.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.5' r='3.5'/><path d='M5 21v-.25a4.25 4.25 0 0 1 4.25-4.25h5.5A4.25 4.25 0 0 1 19 20.75V21z'/><rect x='4.5' y='8.75' width='2.75' height='4.75' rx='1.375'/><rect x='16.75' y='8.75' width='2.75' height='4.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.5' r='3.5'/><path d='M5 21v-.25a4.25 4.25 0 0 1 4.25-4.25h5.5A4.25 4.25 0 0 1 19 20.75V21z'/><rect x='4.5' y='8.75' width='2.75' height='4.75' rx='1.375'/><rect x='16.75' y='8.75' width='2.75' height='4.75' rx='1.375'/><path d='M5.9 9V8.75a6.1 6.1 0 0 1 12.2 0V9M18.1 13.5v.25a1.75 1.75 0 0 1-1.75 1.75H14.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
