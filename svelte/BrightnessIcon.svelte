<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
