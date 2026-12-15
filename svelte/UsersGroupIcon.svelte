<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.32' cy='8.08' r='3.36'/><path d='M3.5 19.27v-0.22A5.14 5.14 0 0 1 8.64 13.9h1.34a5.14 5.14 0 0 1 5.14 5.14v0.22'/><path d='M14.68 5.04a3.13 3.13 0 0 1 0 6.08'/><path d='M16.92 14.12a5.14 5.14 0 0 1 3.58 4.92v0.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.32' cy='8.08' r='3.36'/><path d='M3.5 19.27v-0.22A5.14 5.14 0 0 1 8.64 13.9h1.34a5.14 5.14 0 0 1 5.14 5.14v0.22z'/><path d='M14.68 5.04a3.13 3.13 0 0 1 0 6.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.92 14.12a5.14 5.14 0 0 1 3.58 4.92v0.22' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.32' cy='8.08' r='3.36'/><path d='M3.5 19.27v-0.22A5.14 5.14 0 0 1 8.64 13.9h1.34a5.14 5.14 0 0 1 5.14 5.14v0.22z'/><path d='M14.68 5.04a3.13 3.13 0 0 1 0 6.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.32' cy='8.08' r='3.36'/><path d='M3.5 19.27v-0.22A5.14 5.14 0 0 1 8.64 13.9h1.34a5.14 5.14 0 0 1 5.14 5.14v0.22'/><path d='M14.68 5.04a3.13 3.13 0 0 1 0 6.08'/><path d='M16.92 14.12a5.14 5.14 0 0 1 3.58 4.92v0.22'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.32' cy='8.08' r='3.36'/><path d='M3.5 19.27v-0.22A5.14 5.14 0 0 1 8.64 13.9h1.34a5.14 5.14 0 0 1 5.14 5.14v0.22z'/><path d='M14.68 5.04a3.13 3.13 0 0 1 0 6.08z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.92 14.12a5.14 5.14 0 0 1 3.58 4.92v0.22' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
