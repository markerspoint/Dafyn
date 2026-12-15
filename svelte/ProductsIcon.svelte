<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='6.36' r='3.49'/><rect x='14.42' y='2.88' width='6.71' height='6.71' rx='2.15'/><rect x='2.88' y='14.42' width='6.71' height='6.71' rx='2.15'/><circle cx='17.64' cy='17.64' r='3.49'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.36' cy='6.36' r='3.49'/><rect x='14.42' y='2.88' width='6.71' height='6.71' rx='2.15'/><rect x='2.88' y='14.42' width='6.71' height='6.71' rx='2.15'/><circle cx='17.64' cy='17.64' r='3.49'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='6.36' r='3.49'/><rect x='14.42' y='2.88' width='6.71' height='6.71' rx='2.15'/><rect x='2.88' y='14.42' width='6.71' height='6.71' rx='2.15'/><circle cx='17.64' cy='17.64' r='3.49'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='3.25'/><rect x='14.25' y='3.5' width='6.25' height='6.25' rx='2'/><rect x='3.5' y='14.25' width='6.25' height='6.25' rx='2'/><circle cx='17.25' cy='17.25' r='3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
