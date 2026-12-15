<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.8 2.88 20.96 6.42 15.08 12.3 11.54 5.14z'/><rect x='3.05' y='18.45' width='9.63' height='2.67' rx='1.34'/><path d='M7.86 18.45 4.65 12.03l6.96 -5.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.68 3.5 20.35 6.8 14.87 12.28 11.57 5.61z'/><rect x='3.66' y='18.01' width='8.97' height='2.49' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 18.01 5.15 12.03l6.48 -5.48' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.8 2.88 20.96 6.42 15.08 12.3 11.54 5.14z'/><rect x='3.05' y='18.45' width='9.63' height='2.67' rx='1.34'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.8 2.88 20.96 6.42 15.08 12.3 11.54 5.14z'/><rect x='3.05' y='18.45' width='9.63' height='2.67' rx='1.34'/><path d='M7.86 18.45 4.65 12.03l6.96 -5.88'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.68 3.5 20.35 6.8 14.87 12.28 11.57 5.61z'/><rect x='3.66' y='18.01' width='8.97' height='2.49' rx='1.25'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 18.01 5.15 12.03l6.48 -5.48' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
