<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.65' y='4.01' width='3.5' height='6.5' rx='1.25' transform='rotate(-25 6.4 7.26)'/><circle cx='17.65' cy='6.26' r='2.5'/><rect x='15.65' y='13.76' width='3.5' height='6.5' rx='1.25' transform='rotate(30 17.4 17.01)'/><circle cx='12.15' cy='11.26' r='1.25'/><path d='M4.4 17.51q1.25 -2 2.5 0t2.5 0 2.5 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.65' y='4.01' width='3.5' height='6.5' rx='1.25' transform='rotate(-25 6.4 7.26)'/><circle cx='17.65' cy='6.26' r='2.5'/><rect x='15.65' y='13.76' width='3.5' height='6.5' rx='1.25' transform='rotate(30 17.4 17.01)'/><circle cx='12.15' cy='11.26' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.4 17.51q1.25 -2 2.5 0t2.5 0 2.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.65' y='4.01' width='3.5' height='6.5' rx='1.25' transform='rotate(-25 6.4 7.26)'/><circle cx='17.65' cy='6.26' r='2.5'/><rect x='15.65' y='13.76' width='3.5' height='6.5' rx='1.25' transform='rotate(30 17.4 17.01)'/><circle cx='12.15' cy='11.26' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.65' y='4.01' width='3.5' height='6.5' rx='1.25' transform='rotate(-25 6.4 7.26)'/><circle cx='17.65' cy='6.26' r='2.5'/><rect x='15.65' y='13.76' width='3.5' height='6.5' rx='1.25' transform='rotate(30 17.4 17.01)'/><circle cx='12.15' cy='11.26' r='1.25'/><path d='M4.4 17.51q1.25 -2 2.5 0t2.5 0 2.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
