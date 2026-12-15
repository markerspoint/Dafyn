<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 10.44Q12 10 12.61 10.44L19.53 15.38Q20.75 16.25 20.13 17.62L20.02 17.86Q19.5 19 18.25 19L5.75 19Q4.5 19 3.98 17.86L3.87 17.62Q3.25 16.25 4.47 15.38z'/><path d='M9.5 5.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.45V10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 16.5h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 10.44Q12 10 12.61 10.44L19.53 15.38Q20.75 16.25 20.13 17.62L20.02 17.86Q19.5 19 18.25 19L5.75 19Q4.5 19 3.98 17.86L3.87 17.62Q3.25 16.25 4.47 15.38z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 5.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.45V10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.39 10.44Q12 10 12.61 10.44L19.53 15.38Q20.75 16.25 20.13 17.62L20.02 17.86Q19.5 19 18.25 19L5.75 19Q4.5 19 3.98 17.86L3.87 17.62Q3.25 16.25 4.47 15.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 10.44Q12 10 12.61 10.44L19.53 15.38Q20.75 16.25 20.13 17.62L20.02 17.86Q19.5 19 18.25 19L5.75 19Q4.5 19 3.98 17.86L3.87 17.62Q3.25 16.25 4.47 15.38z'/><path d='M9.5 5.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.45V10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
