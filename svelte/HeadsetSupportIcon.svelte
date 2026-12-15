<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.84' r='3.24'/><path d='M5.51 20.5v-0.23a3.94 3.94 0 0 1 3.94 -3.94h5.1A3.94 3.94 0 0 1 18.49 20.27V20.5z'/><rect x='5.05' y='9.15' width='2.55' height='4.4' rx='1.27'/><rect x='16.4' y='9.15' width='2.55' height='4.4' rx='1.27'/><path d='M6.35 9.38V9.15a5.65 5.65 0 0 1 11.3 0V9.38M17.65 13.55v0.23a1.62 1.62 0 0 1 -1.62 1.62H14.32'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.84' r='3.24'/><path d='M5.51 20.5v-0.23a3.94 3.94 0 0 1 3.94 -3.94h5.1A3.94 3.94 0 0 1 18.49 20.27V20.5z'/><rect x='5.05' y='9.15' width='2.55' height='4.4' rx='1.27'/><rect x='16.4' y='9.15' width='2.55' height='4.4' rx='1.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.35 9.38V9.15a5.65 5.65 0 0 1 11.3 0V9.38M17.65 13.55v0.23a1.62 1.62 0 0 1 -1.62 1.62H14.32'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.84' r='3.24'/><path d='M5.51 20.5v-0.23a3.94 3.94 0 0 1 3.94 -3.94h5.1A3.94 3.94 0 0 1 18.49 20.27V20.5z'/><rect x='5.05' y='9.15' width='2.55' height='4.4' rx='1.27'/><rect x='16.4' y='9.15' width='2.55' height='4.4' rx='1.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.84' r='3.24'/><path d='M5.51 20.5v-0.23a3.94 3.94 0 0 1 3.94 -3.94h5.1A3.94 3.94 0 0 1 18.49 20.27V20.5z'/><rect x='5.05' y='9.15' width='2.55' height='4.4' rx='1.27'/><rect x='16.4' y='9.15' width='2.55' height='4.4' rx='1.27'/><path d='M6.35 9.38V9.15a5.65 5.65 0 0 1 11.3 0V9.38M17.65 13.55v0.23a1.62 1.62 0 0 1 -1.62 1.62H14.32'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
