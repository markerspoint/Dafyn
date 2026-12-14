<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='5' r='2.25'/><path d='M9.5 8.75h2.25c1.4 0 2.4.9 2.7 2.15.2.9.85 1.45 1.65 1.95 1.6 1 2.4 2.3 2.4 3.85 0 2.05-1.5 3.3-3.5 3.55l-.4 1H9.5c-.75-3-1.5-5-1.5-8.1v-2.4a2 2 0 0 1 1.5-2z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='5' r='2.25'/><path d='M9.5 8.75h2.25c1.4 0 2.4.9 2.7 2.15.2.9.85 1.45 1.65 1.95 1.6 1 2.4 2.3 2.4 3.85 0 2.05-1.5 3.3-3.5 3.55l-.4 1H9.5c-.75-3-1.5-5-1.5-8.1v-2.4a2 2 0 0 1 1.5-2z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='11' cy='5' r='2.25'/><path d='M9.5 8.75h2.25c1.4 0 2.4.9 2.7 2.15.2.9.85 1.45 1.65 1.95 1.6 1 2.4 2.3 2.4 3.85 0 2.05-1.5 3.3-3.5 3.55l-.4 1H9.5c-.75-3-1.5-5-1.5-8.1v-2.4a2 2 0 0 1 1.5-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='5' r='2.25'/><path d='M9.5 8.75h2.25c1.4 0 2.4.9 2.7 2.15.2.9.85 1.45 1.65 1.95 1.6 1 2.4 2.3 2.4 3.85 0 2.05-1.5 3.3-3.5 3.55l-.4 1H9.5c-.75-3-1.5-5-1.5-8.1v-2.4a2 2 0 0 1 1.5-2z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
