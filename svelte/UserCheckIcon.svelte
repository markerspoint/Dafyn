<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24'/><path d='M16.56 11.28l1.69 1.69 2.88 -3.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.54' cy='7.97' r='3.58'/><path d='M3.5 19.61v-0.22A5.37 5.37 0 0 1 8.87 14.01h1.34a5.37 5.37 0 0 1 5.37 5.37v0.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 11.33l1.57 1.57 2.68 -2.91' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24'/><path d='M16.56 11.28l1.69 1.69 2.88 -3.12'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.54' cy='7.97' r='3.58'/><path d='M3.5 19.61v-0.22A5.37 5.37 0 0 1 8.87 14.01h1.34a5.37 5.37 0 0 1 5.37 5.37v0.22z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 11.33l1.57 1.57 2.68 -2.91' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
