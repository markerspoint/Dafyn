<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M1.82 13.32 4.57 12.5 C6.77 9.75 9.8 8.38 12.82 8.38 l2.75 -2.64 a0.55 0.55 0 0 1 0.94 0.44 l-0.22 2.86 c1.54 0.77 2.75 1.93 3.41 3.41 l0.99 -1.32 a0.66 0.66 0 0 1 1.16 0.5 l-0.5 3.35 0.5 3.35 a0.66 0.66 0 0 1 -1.16 0.5 l-1.21 -1.54 C18.16 18.39 16.4 18.82 14.2 18.82 c-3.85 0 -6.88 -1.93 -9.35 -4.68 z'/><path d='M10.35 15.53 l1.1 2.2'/><path d='M7.6 11.95 v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 15.53 l1.1 2.2'/><path d='M7.6 11.95 v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M1.82 13.32 4.57 12.5 C6.77 9.75 9.8 8.38 12.82 8.38 l2.75 -2.64 a0.55 0.55 0 0 1 0.94 0.44 l-0.22 2.86 c1.54 0.77 2.75 1.93 3.41 3.41 l0.99 -1.32 a0.66 0.66 0 0 1 1.16 0.5 l-0.5 3.35 0.5 3.35 a0.66 0.66 0 0 1 -1.16 0.5 l-1.21 -1.54 C18.16 18.39 16.4 18.82 14.2 18.82 c-3.85 0 -6.88 -1.93 -9.35 -4.68 z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M1.82 13.32 4.57 12.5 C6.77 9.75 9.8 8.38 12.82 8.38 l2.75 -2.64 a0.55 0.55 0 0 1 0.94 0.44 l-0.22 2.86 c1.54 0.77 2.75 1.93 3.41 3.41 l0.99 -1.32 a0.66 0.66 0 0 1 1.16 0.5 l-0.5 3.35 0.5 3.35 a0.66 0.66 0 0 1 -1.16 0.5 l-1.21 -1.54 C18.16 18.39 16.4 18.82 14.2 18.82 c-3.85 0 -6.88 -1.93 -9.35 -4.68 z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M1.82 13.32 4.57 12.5 C6.77 9.75 9.8 8.38 12.82 8.38 l2.75 -2.64 a0.55 0.55 0 0 1 0.94 0.44 l-0.22 2.86 c1.54 0.77 2.75 1.93 3.41 3.41 l0.99 -1.32 a0.66 0.66 0 0 1 1.16 0.5 l-0.5 3.35 0.5 3.35 a0.66 0.66 0 0 1 -1.16 0.5 l-1.21 -1.54 C18.16 18.39 16.4 18.82 14.2 18.82 c-3.85 0 -6.88 -1.93 -9.35 -4.68 z'/><path d='M10.35 15.53 l1.1 2.2'/><path d='M7.6 11.95 v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
