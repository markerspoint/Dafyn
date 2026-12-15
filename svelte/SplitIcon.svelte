<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='18.75' r='2'/><circle cx='18' cy='18.75' r='2'/><path d='M6 16.75v-1.5a4 4 0 0 1 1.5-3.1L12 8.5M18 16.75v-1.5a4 4 0 0 0-1.5-3.1L12 8.5V6'/><path d='M9 6.5l3-3 3 3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='18.75' r='2'/><circle cx='18' cy='18.75' r='2'/><path d='M9 6.5h6l-3-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.75v-1.5a4 4 0 0 1 1.5-3.1L12 8.5M18 16.75v-1.5a4 4 0 0 0-1.5-3.1L12 8.5V6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6' cy='18.75' r='2'/><circle cx='18' cy='18.75' r='2'/><path d='M9 6.5h6l-3-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='18.75' r='2'/><circle cx='18' cy='18.75' r='2'/><path d='M6 16.75v-1.5a4 4 0 0 1 1.5-3.1L12 8.5M18 16.75v-1.5a4 4 0 0 0-1.5-3.1L12 8.5V6'/><path d='M9 6.5l3-3 3 3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
