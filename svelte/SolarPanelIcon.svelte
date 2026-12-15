<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 4.99h9.23a1.24 1.24 0 0 1 1.2 0.92l1.9 7.01A1.24 1.24 0 0 1 18.51 14.47H5.49a1.24 1.24 0 0 1 -1.2 -1.55l1.9 -7.01A1.24 1.24 0 0 1 7.38 4.99z'/><path d='M5.2 9.73h13.6M9.94 4.99 9.11 14.47M14.06 4.99l0.82 9.48'/><path d='M12 14.47v4.53M9.11 19.01h5.77'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.38 4.99h9.23a1.24 1.24 0 0 1 1.2 0.92l1.9 7.01A1.24 1.24 0 0 1 18.51 14.47H5.49a1.24 1.24 0 0 1 -1.2 -1.55l1.9 -7.01A1.24 1.24 0 0 1 7.38 4.99z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 9.73h13.6M9.94 4.99 9.11 14.47M14.06 4.99l0.82 9.48' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 4.99h9.23a1.24 1.24 0 0 1 1.2 0.92l1.9 7.01A1.24 1.24 0 0 1 18.51 14.47H5.49a1.24 1.24 0 0 1 -1.2 -1.55l1.9 -7.01A1.24 1.24 0 0 1 7.38 4.99z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.47v4.53M9.11 19.01h5.77'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.38 4.99h9.23a1.24 1.24 0 0 1 1.2 0.92l1.9 7.01A1.24 1.24 0 0 1 18.51 14.47H5.49a1.24 1.24 0 0 1 -1.2 -1.55l1.9 -7.01A1.24 1.24 0 0 1 7.38 4.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 4.99h9.23a1.24 1.24 0 0 1 1.2 0.92l1.9 7.01A1.24 1.24 0 0 1 18.51 14.47H5.49a1.24 1.24 0 0 1 -1.2 -1.55l1.9 -7.01A1.24 1.24 0 0 1 7.38 4.99z'/><path d='M5.2 9.73h13.6M9.94 4.99 9.11 14.47M14.06 4.99l0.82 9.48'/><path d='M12 14.47v4.53M9.11 19.01h5.77'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
