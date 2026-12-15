<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/><path d='M18.14 8.57v4.72M15.78 10.94h4.72'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.14 8.57v4.72M15.78 10.94h4.72' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/><path d='M18.14 8.57v4.72M15.78 10.94h4.72'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.14 8.57v4.72M15.78 10.94h4.72' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
