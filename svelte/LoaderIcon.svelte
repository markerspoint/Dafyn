<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.0' cy='4.5' r='1.5' fill='currentColor'/><circle cx='17.3' cy='6.7' r='1.37' fill='currentColor'/><circle cx='19.5' cy='12.0' r='1.24' fill='currentColor'/><circle cx='17.3' cy='17.3' r='1.11' fill='currentColor'/><circle cx='12.0' cy='19.5' r='0.98' fill='currentColor'/><circle cx='6.7' cy='17.3' r='0.85' fill='currentColor'/><circle cx='4.5' cy='12.0' r='0.72' fill='currentColor'/><circle cx='6.7' cy='6.7' r='0.59' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.0' cy='4.5' r='1.5'/><circle cx='17.3' cy='6.7' r='1.37'/><circle cx='19.5' cy='12.0' r='1.24'/><circle cx='17.3' cy='17.3' r='1.11'/><circle cx='12.0' cy='19.5' r='0.98'/><circle cx='6.7' cy='17.3' r='0.85'/><circle cx='4.5' cy='12.0' r='0.72'/><circle cx='6.7' cy='6.7' r='0.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12.0' cy='4.5' r='1.5'/><circle cx='17.3' cy='6.7' r='1.37'/><circle cx='19.5' cy='12.0' r='1.24'/><circle cx='17.3' cy='17.3' r='1.11'/><circle cx='12.0' cy='19.5' r='0.98'/><circle cx='6.7' cy='17.3' r='0.85'/><circle cx='4.5' cy='12.0' r='0.72'/><circle cx='6.7' cy='6.7' r='0.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.0' cy='4.5' r='1.5' fill='currentColor'/><circle cx='17.3' cy='6.7' r='1.37' fill='currentColor'/><circle cx='19.5' cy='12.0' r='1.24' fill='currentColor'/><circle cx='17.3' cy='17.3' r='1.11' fill='currentColor'/><circle cx='12.0' cy='19.5' r='0.98' fill='currentColor'/><circle cx='6.7' cy='17.3' r='0.85' fill='currentColor'/><circle cx='4.5' cy='12.0' r='0.72' fill='currentColor'/><circle cx='6.7' cy='6.7' r='0.59' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
