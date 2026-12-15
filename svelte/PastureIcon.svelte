<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.4' y='4.4' width='3.04' height='12.68' rx='1.52'/><rect x='16.56' y='4.4' width='3.04' height='12.68' rx='1.52'/><path d='M7.44 7.95h9.12M7.44 12.52h9.12M2.88 19.61h18.25M10.99 19.61l-0.76 -2.53M13.01 19.61l0.76 -2.53'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='4.92' width='2.83' height='11.81' rx='1.42'/><rect x='16.25' y='4.92' width='2.83' height='11.81' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 8.23h8.5M7.75 12.48h8.5M3.5 19.09h17M11.06 19.09l-0.71 -2.36M12.94 19.09l0.71 -2.36' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.4' y='4.4' width='3.04' height='12.68' rx='1.52'/><rect x='16.56' y='4.4' width='3.04' height='12.68' rx='1.52'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.4' y='4.4' width='3.04' height='12.68' rx='1.52'/><rect x='16.56' y='4.4' width='3.04' height='12.68' rx='1.52'/><path d='M7.44 7.95h9.12M7.44 12.52h9.12M2.88 19.61h18.25M10.99 19.61l-0.76 -2.53M13.01 19.61l0.76 -2.53'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='4.92' width='2.83' height='11.81' rx='1.42'/><rect x='16.25' y='4.92' width='2.83' height='11.81' rx='1.42'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 8.23h8.5M7.75 12.48h8.5M3.5 19.09h17M11.06 19.09l-0.71 -2.36M12.94 19.09l0.71 -2.36' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
