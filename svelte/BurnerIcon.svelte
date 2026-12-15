<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c2 1.9 3.25 3.35 3.25 4.74a3.25 3.25 0 0 1 -6.49 0c0 -1.4 1.25 -2.84 3.25 -4.74z'/><path d='M9.75 18.62v-4.5a1 1 0 0 1 1 -1h2.5a1 1 0 0 1 1 1v4.5'/><rect x='5' y='18.62' width='14' height='2.5' rx='1.25'/><path d='M14.25 15.88h3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><rect x='9.9' y='13.05' width='4.19' height='5.12' rx='0.93'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.1 15.61h3.26' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.88c2 1.9 3.25 3.35 3.25 4.74a3.25 3.25 0 0 1 -6.49 0c0 -1.4 1.25 -2.84 3.25 -4.74z'/><rect x='9.75' y='13.13' width='4.5' height='5.5' rx='1'/><rect x='5' y='18.62' width='14' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c2 1.9 3.25 3.35 3.25 4.74a3.25 3.25 0 0 1 -6.49 0c0 -1.4 1.25 -2.84 3.25 -4.74z'/><path d='M9.75 18.62v-4.5a1 1 0 0 1 1 -1h2.5a1 1 0 0 1 1 1v4.5'/><rect x='5' y='18.62' width='14' height='2.5' rx='1.25'/><path d='M14.25 15.88h3.5'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c1.86 1.77 3.03 3.12 3.03 4.42a3.03 3.03 0 0 1 -6.05 0c0 -1.3 1.16 -2.65 3.03 -4.42z'/><rect x='9.9' y='13.05' width='4.19' height='5.12' rx='0.93'/><rect x='5.48' y='18.17' width='13.04' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.1 15.61h3.26' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
