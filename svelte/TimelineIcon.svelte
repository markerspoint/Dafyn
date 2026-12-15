<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.87' cy='5.23' r='2.35'/><circle cx='5.87' cy='12' r='2.35'/><circle cx='5.87' cy='18.77' r='2.35'/><path d='M5.87 7.57v2.08M5.87 14.35v2.08'/><path d='M11.09 5.23h9.38M11.09 12h6.26M11.09 18.77h8.34'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.29' cy='5.69' r='2.19'/><circle cx='6.29' cy='12' r='2.19'/><circle cx='6.29' cy='18.31' r='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.29 7.87v1.94M6.29 14.19v1.94' stroke-width='1.5'/><path d='M11.15 5.69h8.74M11.15 12h5.83M11.15 18.31h7.77' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.87' cy='5.23' r='2.35'/><circle cx='5.87' cy='12' r='2.35'/><circle cx='5.87' cy='18.77' r='2.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.87' cy='5.23' r='2.35'/><circle cx='5.87' cy='12' r='2.35'/><circle cx='5.87' cy='18.77' r='2.35'/><path d='M5.87 7.57v2.08M5.87 14.35v2.08'/><path d='M11.09 5.23h9.38M11.09 12h6.26M11.09 18.77h8.34'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.29' cy='5.69' r='2.19'/><circle cx='6.29' cy='12' r='2.19'/><circle cx='6.29' cy='18.31' r='2.19'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.29 7.87v1.94M6.29 14.19v1.94' stroke-width='1.5'/><path d='M11.15 5.69h8.74M11.15 12h5.83M11.15 18.31h7.77' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
