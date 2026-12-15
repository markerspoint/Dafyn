<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3L11.1 8.15Q12 9.4 12.9 8.15L18.4 3A1.4 1.4 0 0 1 20.38 4.98L14.9 10.1 14.25 15.5V20A1.25 1.25 0 0 1 11.75 20V18.25L7.5 18.1A1.35 1.35 0 0 1 7.25 15.4L9.75 15.25 9.1 10.1 3.62 4.98A1.4 1.4 0 0 1 5.6 3z'/><circle cx='12' cy='4.25' r='1.6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3L11.1 8.15Q12 9.4 12.9 8.15L18.4 3A1.4 1.4 0 0 1 20.38 4.98L14.9 10.1 14.25 15.5V20A1.25 1.25 0 0 1 11.75 20V18.25L7.5 18.1A1.35 1.35 0 0 1 7.25 15.4L9.75 15.25 9.1 10.1 3.62 4.98A1.4 1.4 0 0 1 5.6 3z'/><circle cx='12' cy='4.25' r='1.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.6 3L11.1 8.15Q12 9.4 12.9 8.15L18.4 3A1.4 1.4 0 0 1 20.38 4.98L14.9 10.1 14.25 15.5V20A1.25 1.25 0 0 1 11.75 20V18.25L7.5 18.1A1.35 1.35 0 0 1 7.25 15.4L9.75 15.25 9.1 10.1 3.62 4.98A1.4 1.4 0 0 1 5.6 3z'/><circle cx='12' cy='4.25' r='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 3L11.1 8.15Q12 9.4 12.9 8.15L18.4 3A1.4 1.4 0 0 1 20.38 4.98L14.9 10.1 14.25 15.5V20A1.25 1.25 0 0 1 11.75 20V18.25L7.5 18.1A1.35 1.35 0 0 1 7.25 15.4L9.75 15.25 9.1 10.1 3.62 4.98A1.4 1.4 0 0 1 5.6 3z'/><circle cx='12' cy='4.25' r='1.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
