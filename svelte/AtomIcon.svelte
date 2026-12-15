<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.52'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3' transform='rotate(60 12 12)'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3' transform='rotate(120 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='8.5' ry='4.01' stroke-width='2.5'/><ellipse cx='12' cy='12' rx='8.5' ry='4.01' transform='rotate(60 12 12)' stroke-width='2.5'/><ellipse cx='12' cy='12' rx='8.5' ry='4.01' transform='rotate(120 12 12)' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='1.52'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.52'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3' transform='rotate(60 12 12)'/><ellipse cx='12' cy='12' rx='9.12' ry='4.3' transform='rotate(120 12 12)'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.42'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='8.5' ry='4.01' stroke-width='2.5'/><ellipse cx='12' cy='12' rx='8.5' ry='4.01' transform='rotate(60 12 12)' stroke-width='2.5'/><ellipse cx='12' cy='12' rx='8.5' ry='4.01' transform='rotate(120 12 12)' stroke-width='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
