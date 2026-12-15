<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.23 3.5 9.82 12 14.42l8.5 -4.59z'/><path d='M6.95 12.35v3.68c0 1.47 2.3 2.76 5.05 2.76s5.05 -1.29 5.05 -2.76v-3.68'/><path d='M19.58 10.28v4.59'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 5.23 3.5 9.82 12 14.42l8.5 -4.59z'/><path d='M6.95 12.35v3.68c0 1.47 2.3 2.76 5.05 2.76s5.05 -1.29 5.05 -2.76v-3.68L12 14.88z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.49 12.72 12 15.57l5.51 -2.85' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.23 3.5 9.82 12 14.42l8.5 -4.59z'/><path d='M6.95 12.35v3.68c0 1.47 2.3 2.76 5.05 2.76s5.05 -1.29 5.05 -2.76v-3.68L12 14.88z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.58 10.28v4.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 5.23 3.5 9.82 12 14.42l8.5 -4.59z'/><path d='M6.95 12.35v3.68c0 1.47 2.3 2.76 5.05 2.76s5.05 -1.29 5.05 -2.76v-3.68L12 14.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.23 3.5 9.82 12 14.42l8.5 -4.59z'/><path d='M6.95 12.35v3.68c0 1.47 2.3 2.76 5.05 2.76s5.05 -1.29 5.05 -2.76v-3.68'/><path d='M19.58 10.28v4.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
