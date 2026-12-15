<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5V11a7.5 7.5 0 0 1 15 0v.5'/><rect x='3.25' y='11' width='5' height='7.5' rx='2.5'/><rect x='16.75' y='11.5' width='3.75' height='5' rx='1.875'/><path d='M5.75 18.5v.25a1.5 1.5 0 0 0 1.5 1.5H11'/><rect x='11' y='18.75' width='4' height='2.75' rx='1.375'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='11' width='5' height='7.5' rx='2.5'/><rect x='16.75' y='11.5' width='3.75' height='5' rx='1.875'/><rect x='11' y='18.75' width='4' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5V11a7.5 7.5 0 0 1 15 0v.5'/><path d='M5.75 18.5v.25a1.5 1.5 0 0 0 1.5 1.5H11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.25' y='11' width='5' height='7.5' rx='2.5'/><rect x='16.75' y='11.5' width='3.75' height='5' rx='1.875'/><rect x='11' y='18.75' width='4' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5V11a7.5 7.5 0 0 1 15 0v.5'/><rect x='3.25' y='11' width='5' height='7.5' rx='2.5'/><rect x='16.75' y='11.5' width='3.75' height='5' rx='1.875'/><path d='M5.75 18.5v.25a1.5 1.5 0 0 0 1.5 1.5H11'/><rect x='11' y='18.75' width='4' height='2.75' rx='1.375'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
