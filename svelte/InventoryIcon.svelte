<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.63c0 -0.68 0.36 -1.32 0.96 -1.64l5.74 -3.28a2.1 2.1 0 0 1 2.1 0l5.74 3.28c0.59 0.32 0.96 0.96 0.96 1.64V17.29a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.29z'/><path d='M8.35 19.57V13.19c0 -0.5 0.41 -0.91 0.91 -0.91h5.47c0.5 0 0.91 0.41 0.91 0.91v6.38'/><path d='M8.35 15.92h7.29'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 19.57V13.19c0 -0.5 0.41 -0.91 0.91 -0.91h5.47c0.5 0 0.91 0.41 0.91 0.91v6.38z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.63c0 -0.68 0.36 -1.32 0.96 -1.64l5.74 -3.28a2.1 2.1 0 0 1 2.1 0l5.74 3.28c0.59 0.32 0.96 0.96 0.96 1.64V17.29a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.29z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.49 15.92h5.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.63c0 -0.68 0.36 -1.32 0.96 -1.64l5.74 -3.28a2.1 2.1 0 0 1 2.1 0l5.74 3.28c0.59 0.32 0.96 0.96 0.96 1.64V17.29a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.29z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.63c0 -0.68 0.36 -1.32 0.96 -1.64l5.74 -3.28a2.1 2.1 0 0 1 2.1 0l5.74 3.28c0.59 0.32 0.96 0.96 0.96 1.64V17.29a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.29z'/><path d='M8.35 19.57V13.19c0 -0.5 0.41 -0.91 0.91 -0.91h5.47c0.5 0 0.91 0.41 0.91 0.91v6.38'/><path d='M8.35 15.92h7.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
