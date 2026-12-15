<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.63 0 6.12 2.81 6.12 6.21 0 3.85 -3.08 6.94 -6.12 6.94S5.88 13.57 5.88 9.71C5.88 6.31 8.37 3.5 12 3.5z'/><path d='M12 16.65l1.13 1.59h-2.27z'/><path d='M8.83 9.17a3.4 3.4 0 0 1 2.27 -2.95'/><path d='M12 18.24c-0.68 0.91 0.45 1.36 0 2.27'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.83 9.17a3.4 3.4 0 0 1 2.27 -2.95' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.63 0 6.12 2.81 6.12 6.21 0 3.85 -3.08 6.94 -6.12 6.94S5.88 13.57 5.88 9.71C5.88 6.31 8.37 3.5 12 3.5z'/><path d='M12 16.65l1.13 1.59h-2.27z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.24c-0.68 0.91 0.45 1.36 0 2.27'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.63 0 6.12 2.81 6.12 6.21 0 3.85 -3.08 6.94 -6.12 6.94S5.88 13.57 5.88 9.71C5.88 6.31 8.37 3.5 12 3.5z'/><path d='M12 16.65l1.13 1.59h-2.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.63 0 6.12 2.81 6.12 6.21 0 3.85 -3.08 6.94 -6.12 6.94S5.88 13.57 5.88 9.71C5.88 6.31 8.37 3.5 12 3.5z'/><path d='M12 16.65l1.13 1.59h-2.27z'/><path d='M8.83 9.17a3.4 3.4 0 0 1 2.27 -2.95'/><path d='M12 18.24c-0.68 0.91 0.45 1.36 0 2.27'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
