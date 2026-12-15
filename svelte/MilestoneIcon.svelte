<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 5.33h7.41a0.78 0.78 0 0 1 0.62 1.24L15.88 8.56l1.57 1.99a0.78 0.78 0 0 1 -0.62 1.24H9.42z'/><path d='M9.42 5.33v13.35M4.25 18.68h15.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.57 8.56l1.08 1.08 1.94 -2.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.42 5.33h7.41a0.78 0.78 0 0 1 0.62 1.24L15.88 8.56l1.57 1.99a0.78 0.78 0 0 1 -0.62 1.24H9.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.78 8.56l0.86 0.86 1.72 -1.94' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 5.33h7.41a0.78 0.78 0 0 1 0.62 1.24L15.88 8.56l1.57 1.99a0.78 0.78 0 0 1 -0.62 1.24H9.42z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 5.33v13.35M4.25 18.68h15.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.42 5.33h7.41a0.78 0.78 0 0 1 0.62 1.24L15.88 8.56l1.57 1.99a0.78 0.78 0 0 1 -0.62 1.24H9.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 5.33h7.41a0.78 0.78 0 0 1 0.62 1.24L15.88 8.56l1.57 1.99a0.78 0.78 0 0 1 -0.62 1.24H9.42z'/><path d='M9.42 5.33v13.35M4.25 18.68h15.5'/><path d='M11.57 8.56l1.08 1.08 1.94 -2.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
