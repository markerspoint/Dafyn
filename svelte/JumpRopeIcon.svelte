<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(-20 5.5 6.5)'/><rect x='16.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(20 18.5 6.5)'/><path d='M6.75 10.25c-1.75 4.75-.75 10.25 5.25 10.25s7-5.5 5.25-10.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(-20 5.5 6.5)'/><rect x='16.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(20 18.5 6.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 10.25c-1.75 4.75-.75 10.25 5.25 10.25s7-5.5 5.25-10.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(-20 5.5 6.5)'/><rect x='16.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(20 18.5 6.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(-20 5.5 6.5)'/><rect x='16.75' y='2.75' width='3.5' height='7.5' rx='1.75' transform='rotate(20 18.5 6.5)'/><path d='M6.75 10.25c-1.75 4.75-.75 10.25 5.25 10.25s7-5.5 5.25-10.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
