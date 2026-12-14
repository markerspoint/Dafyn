<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='7.5' r='3.75'/><path d='M3 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h1.25a5.5 5.5 0 0 1 1 .1'/><path d='M14.25 13.5h5.5a1 1 0 0 1 1 1.1l-.45 4.35a1.75 1.75 0 0 1-1.74 1.55h-3.12a1.75 1.75 0 0 1-1.74-1.55l-.45-4.35a1 1 0 0 1 1-1.1z'/><path d='M15.5 13.5v-.75a1.5 1.5 0 0 1 3 0v.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='7.5' r='3.75'/><path d='M3 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h1.25a5.5 5.5 0 0 1 1 .1V20.5z'/><path d='M14.25 13.5h5.5a1 1 0 0 1 1 1.1l-.45 4.35a1.75 1.75 0 0 1-1.74 1.55h-3.12a1.75 1.75 0 0 1-1.74-1.55l-.45-4.35a1 1 0 0 1 1-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 13.5v-.75a1.5 1.5 0 0 1 3 0v.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='9.75' cy='7.5' r='3.75'/><path d='M3 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h1.25a5.5 5.5 0 0 1 1 .1V20.5z'/><path d='M14.25 13.5h5.5a1 1 0 0 1 1 1.1l-.45 4.35a1.75 1.75 0 0 1-1.74 1.55h-3.12a1.75 1.75 0 0 1-1.74-1.55l-.45-4.35a1 1 0 0 1 1-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='7.5' r='3.75'/><path d='M3 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h1.25a5.5 5.5 0 0 1 1 .1'/><path d='M14.25 13.5h5.5a1 1 0 0 1 1 1.1l-.45 4.35a1.75 1.75 0 0 1-1.74 1.55h-3.12a1.75 1.75 0 0 1-1.74-1.55l-.45-4.35a1 1 0 0 1 1-1.1z'/><path d='M15.5 13.5v-.75a1.5 1.5 0 0 1 3 0v.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
