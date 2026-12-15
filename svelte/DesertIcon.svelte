<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 19.83V16.47H5.74A2.24 2.24 0 0 1 3.5 14.23V12.44a1.12 1.12 0 0 1 2.24 0v1.79h2.01V9.76a2.01 2.01 0 0 1 4.03 0V12.89h2.01v-1.79a1.12 1.12 0 0 1 2.24 0v1.79A2.24 2.24 0 0 1 13.79 15.13H11.78V19.83'/><circle cx='17.59' cy='6.63' r='2.46'/><path d='M3.5 19.83h17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 19.83V16.47H5.74A2.24 2.24 0 0 1 3.5 14.23V12.44a1.12 1.12 0 0 1 2.24 0v1.79h2.01V9.76a2.01 2.01 0 0 1 4.03 0V12.89h2.01v-1.79a1.12 1.12 0 0 1 2.24 0v1.79A2.24 2.24 0 0 1 13.79 15.13H11.78V19.83z'/><circle cx='17.59' cy='6.63' r='2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.83h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 19.83V16.47H5.74A2.24 2.24 0 0 1 3.5 14.23V12.44a1.12 1.12 0 0 1 2.24 0v1.79h2.01V9.76a2.01 2.01 0 0 1 4.03 0V12.89h2.01v-1.79a1.12 1.12 0 0 1 2.24 0v1.79A2.24 2.24 0 0 1 13.79 15.13H11.78V19.83z'/><circle cx='17.59' cy='6.63' r='2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 19.83V16.47H5.74A2.24 2.24 0 0 1 3.5 14.23V12.44a1.12 1.12 0 0 1 2.24 0v1.79h2.01V9.76a2.01 2.01 0 0 1 4.03 0V12.89h2.01v-1.79a1.12 1.12 0 0 1 2.24 0v1.79A2.24 2.24 0 0 1 13.79 15.13H11.78V19.83'/><circle cx='17.59' cy='6.63' r='2.46'/><path d='M3.5 19.83h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
