<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3.97h8.5A4.25 4.25 0 0 1 20.5 8.22v4.72a4.25 4.25 0 0 1 -4.25 4.25H11.06l-3.07 2.69c-0.38 0.33 -0.94 0.05 -0.94 -0.42V17.19h-0.24A4.25 4.25 0 0 1 3.5 12.94V8.22a4.25 4.25 0 0 1 4.25 -4.25z'/><path d='M12 7.28v4.01'/><circle cx='12' cy='13.89' r='1.09' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.28v4.01' stroke-width='2.2'/><circle cx='12' cy='13.89' r='1.37' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3.97h8.5A4.25 4.25 0 0 1 20.5 8.22v4.72a4.25 4.25 0 0 1 -4.25 4.25H11.06l-3.07 2.69c-0.38 0.33 -0.94 0.05 -0.94 -0.42V17.19h-0.24A4.25 4.25 0 0 1 3.5 12.94V8.22a4.25 4.25 0 0 1 4.25 -4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 3.97h8.5A4.25 4.25 0 0 1 20.5 8.22v4.72a4.25 4.25 0 0 1 -4.25 4.25H11.06l-3.07 2.69c-0.38 0.33 -0.94 0.05 -0.94 -0.42V17.19h-0.24A4.25 4.25 0 0 1 3.5 12.94V8.22a4.25 4.25 0 0 1 4.25 -4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3.97h8.5A4.25 4.25 0 0 1 20.5 8.22v4.72a4.25 4.25 0 0 1 -4.25 4.25H11.06l-3.07 2.69c-0.38 0.33 -0.94 0.05 -0.94 -0.42V17.19h-0.24A4.25 4.25 0 0 1 3.5 12.94V8.22a4.25 4.25 0 0 1 4.25 -4.25z'/><path d='M12 7.28v4.01'/><circle cx='12' cy='13.89' r='1.09' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
