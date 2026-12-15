<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 5.28h9.31a1.24 1.24 0 0 1 0.91 0.41l1.78 2.07-1.78 2.07a1.24 1.24 0 0 1 -0.91 0.41H6.21a0.83 0.83 0 0 1 -0.83 -0.83v-3.31a0.83 0.83 0 0 1 0.83 -0.83z'/><path d='M17.79 11.89H8.49a1.24 1.24 0 0 0 -0.91 0.41L5.8 14.37l1.78 2.07a1.24 1.24 0 0 0 0.91 0.41H17.79a0.83 0.83 0 0 0 0.83 -0.83v-3.31a0.83 0.83 0 0 0 -0.83 -0.83z'/><path d='M12 4.25v1.03M12 10.24v1.65M12 16.85v2.89'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 5.28h9.31a1.24 1.24 0 0 1 0.91 0.41l1.78 2.07-1.78 2.07a1.24 1.24 0 0 1 -0.91 0.41H6.21a0.83 0.83 0 0 1 -0.83 -0.83v-3.31a0.83 0.83 0 0 1 0.83 -0.83z'/><path d='M17.79 11.89H8.49a1.24 1.24 0 0 0 -0.91 0.41L5.8 14.37l1.78 2.07a1.24 1.24 0 0 0 0.91 0.41H17.79a0.83 0.83 0 0 0 0.83 -0.83v-3.31a0.83 0.83 0 0 0 -0.83 -0.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.25v1.03M12 10.24v1.65M12 16.85v2.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.21 5.28h9.31a1.24 1.24 0 0 1 0.91 0.41l1.78 2.07-1.78 2.07a1.24 1.24 0 0 1 -0.91 0.41H6.21a0.83 0.83 0 0 1 -0.83 -0.83v-3.31a0.83 0.83 0 0 1 0.83 -0.83z'/><path d='M17.79 11.89H8.49a1.24 1.24 0 0 0 -0.91 0.41L5.8 14.37l1.78 2.07a1.24 1.24 0 0 0 0.91 0.41H17.79a0.83 0.83 0 0 0 0.83 -0.83v-3.31a0.83 0.83 0 0 0 -0.83 -0.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 5.28h9.31a1.24 1.24 0 0 1 0.91 0.41l1.78 2.07-1.78 2.07a1.24 1.24 0 0 1 -0.91 0.41H6.21a0.83 0.83 0 0 1 -0.83 -0.83v-3.31a0.83 0.83 0 0 1 0.83 -0.83z'/><path d='M17.79 11.89H8.49a1.24 1.24 0 0 0 -0.91 0.41L5.8 14.37l1.78 2.07a1.24 1.24 0 0 0 0.91 0.41H17.79a0.83 0.83 0 0 0 0.83 -0.83v-3.31a0.83 0.83 0 0 0 -0.83 -0.83z'/><path d='M12 4.25v1.03M12 10.24v1.65M12 16.85v2.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
