<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.9 4.25h2.05L12 8.81l2.05 -4.56h2.05l1.14 3.19L19.29 9.72v8.21a1.82 1.82 0 0 1 -1.82 1.82H6.53a1.82 1.82 0 0 1 -1.82 -1.82v-8.21l2.05 -2.28z'/><path d='M4.71 13.37h14.59M4.71 16.56h14.59'/><path d='M12 8.81v10.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.9 4.25h2.05L12 8.81l2.05 -4.56h2.05l1.14 3.19L19.29 9.72v8.21a1.82 1.82 0 0 1 -1.82 1.82H6.53a1.82 1.82 0 0 1 -1.82 -1.82v-8.21l2.05 -2.28z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.79 13.37h16.41M3.79 16.56h16.41' stroke-width='1.6'/><path d='M12 8.81v11.85' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.9 4.25h2.05L12 8.81l2.05 -4.56h2.05l1.14 3.19L19.29 9.72v8.21a1.82 1.82 0 0 1 -1.82 1.82H6.53a1.82 1.82 0 0 1 -1.82 -1.82v-8.21l2.05 -2.28z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.9 4.25h2.05L12 8.81l2.05 -4.56h2.05l1.14 3.19L19.29 9.72v8.21a1.82 1.82 0 0 1 -1.82 1.82H6.53a1.82 1.82 0 0 1 -1.82 -1.82v-8.21l2.05 -2.28z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.9 4.25h2.05L12 8.81l2.05 -4.56h2.05l1.14 3.19L19.29 9.72v8.21a1.82 1.82 0 0 1 -1.82 1.82H6.53a1.82 1.82 0 0 1 -1.82 -1.82v-8.21l2.05 -2.28z'/><path d='M4.71 13.37h14.59M4.71 16.56h14.59'/><path d='M12 8.81v10.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
