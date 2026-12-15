<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><path d='M9.9 18.17v-4.19a0.93 0.93 0 0 1 0.93 -0.93h2.33a0.93 0.93 0 0 1 0.93 0.93v4.19'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/><path d='M14.1 15.61h3.26'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><rect x='9.9' y='13.05' width='4.19' height='5.12' rx='0.93'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.1 15.61h3.26'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><rect x='9.9' y='13.05' width='4.19' height='5.12' rx='0.93'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><path d='M9.9 18.17v-4.19a0.93 0.93 0 0 1 0.93 -0.93h2.33a0.93 0.93 0 0 1 0.93 0.93v4.19'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/><path d='M14.1 15.61h3.26'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><rect x='9.9' y='13.05' width='4.19' height='5.12' rx='0.93'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.1 15.61h3.26'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
