<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.03' y='2.88' width='3.36' height='18.25' rx='1.69'/><rect x='15.61' y='2.88' width='3.36' height='18.25' rx='1.69'/><path d='M8.39 7.67h7.2M8.39 12h7.2M8.39 16.33h7.2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.51' y='3.5' width='3.13' height='17' rx='1.57'/><rect x='15.36' y='3.5' width='3.13' height='17' rx='1.57'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.64 7.97h6.71M8.64 12h6.71M8.64 16.03h6.71' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.03' y='2.88' width='3.36' height='18.25' rx='1.69'/><rect x='15.61' y='2.88' width='3.36' height='18.25' rx='1.69'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.03' y='2.88' width='3.36' height='18.25' rx='1.69'/><rect x='15.61' y='2.88' width='3.36' height='18.25' rx='1.69'/><path d='M8.39 7.67h7.2M8.39 12h7.2M8.39 16.33h7.2'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.51' y='3.5' width='3.13' height='17' rx='1.57'/><rect x='15.36' y='3.5' width='3.13' height='17' rx='1.57'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.64 7.97h6.71M8.64 12h6.71M8.64 16.03h6.71' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.51' y='3.5' width='3.13' height='17' rx='1.57'/><rect x='15.36' y='3.5' width='3.13' height='17' rx='1.57'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.64 7.97h6.71M8.64 12h6.71M8.64 16.03h6.71' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
