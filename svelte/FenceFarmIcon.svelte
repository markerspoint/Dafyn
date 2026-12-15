<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M10.12 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M17.37 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M6.63 9.19h3.49M13.88 9.19H17.37M6.63 14.82h3.49M13.88 14.82H17.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/><path d='M10.25 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/><path d='M17 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.38h3.25M13.75 9.38H17M7 14.63h3.25M13.75 14.63H17' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M10.12 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M17.37 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M10.12 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M17.37 20.19V6.5l1.88 -2.68 1.88 2.68V20.19z'/><path d='M6.63 9.19h3.49M13.88 9.19H17.37M6.63 14.82h3.49M13.88 14.82H17.37'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/><path d='M10.25 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/><path d='M17 19.63V6.88l1.75 -2.5 1.75 2.5V19.63z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.38h3.25M13.75 9.38H17M7 14.63h3.25M13.75 14.63H17' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
