<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h12.45l-1.34 14.37a2.87 2.87 0 0 1 -2.87 2.63H9.99a2.87 2.87 0 0 1 -2.87 -2.63z'/><path d='M6.49 9.01c1.92 -0.96 3.59 0.96 5.51 0s3.59 -0.96 5.51 0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.88c-0.86 1.05 -1.82 2.06 -1.82 3.16a1.82 1.82 0 0 0 3.64 0c0 -1.1 -0.96 -2.11 -1.82 -3.16z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.77 3.5h12.45l-1.34 14.37a2.87 2.87 0 0 1 -2.87 2.63H9.99a2.87 2.87 0 0 1 -2.87 -2.63z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.49 9.01c1.92 -0.96 3.59 0.96 5.51 0s3.59 -0.96 5.51 0' stroke-width='1.8'/><path d='M12 11.88c-0.86 1.05 -1.82 2.06 -1.82 3.16a1.82 1.82 0 0 0 3.64 0c0 -1.1 -0.96 -2.11 -1.82 -3.16z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h12.45l-1.34 14.37a2.87 2.87 0 0 1 -2.87 2.63H9.99a2.87 2.87 0 0 1 -2.87 -2.63z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.77 3.5h12.45l-1.34 14.37a2.87 2.87 0 0 1 -2.87 2.63H9.99a2.87 2.87 0 0 1 -2.87 -2.63z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.5h12.45l-1.34 14.37a2.87 2.87 0 0 1 -2.87 2.63H9.99a2.87 2.87 0 0 1 -2.87 -2.63z'/><path d='M6.49 9.01c1.92 -0.96 3.59 0.96 5.51 0s3.59 -0.96 5.51 0'/><path d='M12 11.88c-0.86 1.05 -1.82 2.06 -1.82 3.16a1.82 1.82 0 0 0 3.64 0c0 -1.1 -0.96 -2.11 -1.82 -3.16z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
