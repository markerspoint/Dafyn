<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12.87' width='16' height='3.25' rx='1.62'/><rect x='10.5' y='2.88' width='3' height='4.74' rx='1.5'/><path d='M12 7.62v5.25'/><path d='M6 16.12v5M10 16.12v5M14 16.12v5M18 16.12v5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.55' y='12.81' width='14.9' height='3.03' rx='1.51'/><rect x='10.6' y='3.5' width='2.79' height='4.42' rx='1.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.92v4.89' stroke-width='1.5'/><path d='M6.41 15.84v4.66M10.14 15.84v4.66M13.86 15.84v4.66M17.59 15.84v4.66' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='12.87' width='16' height='3.25' rx='1.62'/><rect x='10.5' y='2.88' width='3' height='4.74' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12.87' width='16' height='3.25' rx='1.62'/><rect x='10.5' y='2.88' width='3' height='4.74' rx='1.5'/><path d='M12 7.62v5.25'/><path d='M6 16.12v5M10 16.12v5M14 16.12v5M18 16.12v5'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.55' y='12.81' width='14.9' height='3.03' rx='1.51'/><rect x='10.6' y='3.5' width='2.79' height='4.42' rx='1.4'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.92v4.89' stroke-width='1.5'/><path d='M6.41 15.84v4.66M10.14 15.84v4.66M13.86 15.84v4.66M17.59 15.84v4.66' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
