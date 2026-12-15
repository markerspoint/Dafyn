<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.06 11.7l-2.46 -2.03a1.23 1.23 0 0 0 -1.56 0l-3.07 2.55c-0.28 0.24 -0.47 0.61 -0.47 0.99v5.01h7.56'/><path d='M11.06 18.22v-8.12c0 -0.47 0.19 -0.9 0.57 -1.18l3.4 -2.83a1.32 1.32 0 0 1 1.7 0l3.21 2.69c0.38 0.28 0.57 0.76 0.57 1.23v8.22z'/><path d='M14.36 18.22v-2.83a1.42 1.42 0 0 1 2.83 0v2.83M7.04 18.22v-2.12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 18.22v-2.83a1.42 1.42 0 0 1 2.83 0v2.83z' fill='black'/><path d='M7.04 18.22v-2.12'/><path d='M11.06 10.19v8.03' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.06 11.7l-2.46 -2.03a1.23 1.23 0 0 0 -1.56 0l-3.07 2.55c-0.28 0.24 -0.47 0.61 -0.47 0.99v5.01h7.56z'/><path d='M11.06 18.22v-8.12c0 -0.47 0.19 -0.9 0.57 -1.18l3.4 -2.83a1.32 1.32 0 0 1 1.7 0l3.21 2.69c0.38 0.28 0.57 0.76 0.57 1.23v8.22z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.06 11.7l-2.46 -2.03a1.23 1.23 0 0 0 -1.56 0l-3.07 2.55c-0.28 0.24 -0.47 0.61 -0.47 0.99v5.01h7.56z'/><path d='M11.06 18.22v-8.12c0 -0.47 0.19 -0.9 0.57 -1.18l3.4 -2.83a1.32 1.32 0 0 1 1.7 0l3.21 2.69c0.38 0.28 0.57 0.76 0.57 1.23v8.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.06 11.7l-2.46 -2.03a1.23 1.23 0 0 0 -1.56 0l-3.07 2.55c-0.28 0.24 -0.47 0.61 -0.47 0.99v5.01h7.56'/><path d='M11.06 18.22v-8.12c0 -0.47 0.19 -0.9 0.57 -1.18l3.4 -2.83a1.32 1.32 0 0 1 1.7 0l3.21 2.69c0.38 0.28 0.57 0.76 0.57 1.23v8.22z'/><path d='M14.36 18.22v-2.83a1.42 1.42 0 0 1 2.83 0v2.83M7.04 18.22v-2.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
