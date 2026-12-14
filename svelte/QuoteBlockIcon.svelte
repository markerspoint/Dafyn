<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11.25' width='6.5' height='6.5' rx='2.25'/><rect x='13.25' y='11.25' width='6.5' height='6.5' rx='2.25'/><path d='M4.25 13.25c-.2-3.6 1.55-6 4.75-7M13.75 13.25c-.2-3.6 1.55-6 4.75-7'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11.25' width='6.5' height='6.5' rx='2.25'/><rect x='13.25' y='11.25' width='6.5' height='6.5' rx='2.25'/><path d='M4.25 13.25c-.2-3.6 1.55-6 4.75-7M13.75 13.25c-.2-3.6 1.55-6 4.75-7' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.75' y='11.25' width='6.5' height='6.5' rx='2.25'/><rect x='13.25' y='11.25' width='6.5' height='6.5' rx='2.25'/><path d='M4.25 13.25c-.2-3.6 1.55-6 4.75-7M13.75 13.25c-.2-3.6 1.55-6 4.75-7' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11.25' width='6.5' height='6.5' rx='2.25'/><rect x='13.25' y='11.25' width='6.5' height='6.5' rx='2.25'/><path d='M4.25 13.25c-.2-3.6 1.55-6 4.75-7M13.75 13.25c-.2-3.6 1.55-6 4.75-7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
