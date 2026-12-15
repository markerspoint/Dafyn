<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.89 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.69z'/><path d='M13.89 3.5v3.31a1.89 1.89 0 0 0 1.89 1.89h3.31'/><path d='M8.22 7.99h2.83'/><path d='M7.99 14.36h8.03l-1.23 2.46a0.94 0.94 0 0 1 -0.85 0.52H10.06a0.94 0.94 0 0 1 -0.85 -0.52z'/><rect x='9.88' y='11.29' width='4.25' height='3.07' rx='0.71'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.89 3.5v3.31a1.89 1.89 0 0 0 1.89 1.89h3.31' stroke-width='1.6'/><path d='M8.22 7.99h2.83'/><path d='M7.99 14.36h8.03l-1.23 2.46a0.94 0.94 0 0 1 -0.85 0.52H10.06a0.94 0.94 0 0 1 -0.85 -0.52z' fill='black' stroke-width='1.6'/><rect x='9.88' y='11.29' width='4.25' height='3.07' rx='0.71' fill='black' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.89 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.69z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.89 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.69z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.89 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.69z'/><path d='M13.89 3.5v3.31a1.89 1.89 0 0 0 1.89 1.89h3.31'/><path d='M8.22 7.99h2.83'/><path d='M7.99 14.36h8.03l-1.23 2.46a0.94 0.94 0 0 1 -0.85 0.52H10.06a0.94 0.94 0 0 1 -0.85 -0.52z'/><rect x='9.88' y='11.29' width='4.25' height='3.07' rx='0.71'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
