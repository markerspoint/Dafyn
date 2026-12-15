<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 2.88v13.96a4.29 4.29 0 0 0 4.29 4.29h13.96'/><circle cx='7.97' cy='15.76' r='1.88'/><circle cx='10.93' cy='9.58' r='1.88'/><circle cx='14.68' cy='13.34' r='1.88'/><circle cx='17.64' cy='6.36' r='1.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.25' cy='15.5' r='1.75'/><circle cx='11' cy='9.75' r='1.75'/><circle cx='14.5' cy='13.25' r='1.75'/><circle cx='17.25' cy='6.75' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.97' cy='15.76' r='1.88'/><circle cx='10.93' cy='9.58' r='1.88'/><circle cx='14.68' cy='13.34' r='1.88'/><circle cx='17.64' cy='6.36' r='1.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 2.88v13.96a4.29 4.29 0 0 0 4.29 4.29h13.96'/><circle cx='7.97' cy='15.76' r='1.88'/><circle cx='10.93' cy='9.58' r='1.88'/><circle cx='14.68' cy='13.34' r='1.88'/><circle cx='17.64' cy='6.36' r='1.88'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.25' cy='15.5' r='1.75'/><circle cx='11' cy='9.75' r='1.75'/><circle cx='14.5' cy='13.25' r='1.75'/><circle cx='17.25' cy='6.75' r='1.75'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
