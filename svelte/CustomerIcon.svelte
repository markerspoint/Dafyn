<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.48' cy='7.92' r='3.4'/><path d='M3.5 19.47v-0.45a4.31 4.31 0 0 1 4.31 -4.31h1.36A4.31 4.31 0 0 1 13.47 19.02v0.45z'/><path d='M15.74 12.22h3.85a0.91 0.91 0 0 1 0.91 1l-0.45 4.89a1.59 1.59 0 0 1 -1.58 1.36h-2.28a1.59 1.59 0 0 1 -1.58 -1.36l-0.45 -4.89a0.91 0.91 0 0 1 0.91 -1z'/><path d='M16.28 12.22v-0.54a1.36 1.36 0 0 1 2.72 0v0.54'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.48' cy='7.92' r='3.4'/><path d='M3.5 19.47v-0.45a4.31 4.31 0 0 1 4.31 -4.31h1.36A4.31 4.31 0 0 1 13.47 19.02v0.45z'/><path d='M15.74 12.22h3.85a0.91 0.91 0 0 1 0.91 1l-0.45 4.89a1.59 1.59 0 0 1 -1.58 1.36h-2.28a1.59 1.59 0 0 1 -1.58 -1.36l-0.45 -4.89a0.91 0.91 0 0 1 0.91 -1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.28 12.22v-0.54a1.36 1.36 0 0 1 2.72 0v0.54'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.48' cy='7.92' r='3.4'/><path d='M3.5 19.47v-0.45a4.31 4.31 0 0 1 4.31 -4.31h1.36A4.31 4.31 0 0 1 13.47 19.02v0.45z'/><path d='M15.74 12.22h3.85a0.91 0.91 0 0 1 0.91 1l-0.45 4.89a1.59 1.59 0 0 1 -1.58 1.36h-2.28a1.59 1.59 0 0 1 -1.58 -1.36l-0.45 -4.89a0.91 0.91 0 0 1 0.91 -1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.48' cy='7.92' r='3.4'/><path d='M3.5 19.47v-0.45a4.31 4.31 0 0 1 4.31 -4.31h1.36A4.31 4.31 0 0 1 13.47 19.02v0.45z'/><path d='M15.74 12.22h3.85a0.91 0.91 0 0 1 0.91 1l-0.45 4.89a1.59 1.59 0 0 1 -1.58 1.36h-2.28a1.59 1.59 0 0 1 -1.58 -1.36l-0.45 -4.89a0.91 0.91 0 0 1 0.91 -1z'/><path d='M16.28 12.22v-0.54a1.36 1.36 0 0 1 2.72 0v0.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
