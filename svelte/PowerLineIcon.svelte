<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='5.5' height='2.5' rx='1.25'/><rect x='15.75' y='5' width='5.5' height='2.5' rx='1.25'/><path d='M5.5 7.5V21M18.5 7.5V21M5.5 9.5c4.25 3.5 8.75 3.5 13 0M5.5 14c4.25 3 8.75 3 13 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='5.5' height='2.5' rx='1.25'/><rect x='15.75' y='5' width='5.5' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.5V21M18.5 7.5V21M5.5 9.5c4.25 3.5 8.75 3.5 13 0M5.5 14c4.25 3 8.75 3 13 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.75' y='5' width='5.5' height='2.5' rx='1.25'/><rect x='15.75' y='5' width='5.5' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='5.5' height='2.5' rx='1.25'/><rect x='15.75' y='5' width='5.5' height='2.5' rx='1.25'/><path d='M5.5 7.5V21M18.5 7.5V21M5.5 9.5c4.25 3.5 8.75 3.5 13 0M5.5 14c4.25 3 8.75 3 13 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
