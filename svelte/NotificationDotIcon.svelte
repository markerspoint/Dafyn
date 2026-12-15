<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H4.56a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/><path d='M9.33 20.5h3.22M10.94 3.5v1.84'/><circle cx='18.75' cy='5.57' r='1.61' fill='currentColor'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.2 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H4.56a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='18.75' cy='5.57' r='4.14' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H4.56a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='18.75' cy='5.57' r='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.33 20.5h3.22M10.94 3.5v1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.2 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H4.56a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H4.56a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/><path d='M9.33 20.5h3.22M10.94 3.5v1.84'/><circle cx='18.75' cy='5.57' r='1.61' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
