<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.25'/><path d='M18.9 12L20.75 12M16.88 16.88L18.19 18.19M12 18.9L12 20.75M7.12 16.88L5.81 18.19M5.1 12L3.25 12M7.12 7.12L5.81 5.81M12 5.1L12 3.25M16.88 7.12L18.19 5.81'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.9 12L20.75 12M16.88 16.88L18.19 18.19M12 18.9L12 20.75M7.12 16.88L5.81 18.19M5.1 12L3.25 12M7.12 7.12L5.81 5.81M12 5.1L12 3.25M16.88 7.12L18.19 5.81'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='4.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.25'/><path d='M18.9 12L20.75 12M16.88 16.88L18.19 18.19M12 18.9L12 20.75M7.12 16.88L5.81 18.19M5.1 12L3.25 12M7.12 7.12L5.81 5.81M12 5.1L12 3.25M16.88 7.12L18.19 5.81'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
