<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 7H5.25a2.25 2.25 0 0 0 0 4.5H9.5M14.5 7h4.25a2.25 2.25 0 0 1 0 4.5H14.5'/><rect x='9.5' y='5.5' width='5' height='7.5' rx='2'/><path d='M10.25 13 7.5 19.75l2.6 1 1.4-8M13.75 13l2.75 6.75-2.6 1-1.4-8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='5.5' width='5' height='7.5' rx='2' stroke-width='1.5'/><path d='M10.25 13.25 8.5 18M13.75 13.25 15.5 18' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7' width='18' height='4.5' rx='2.25'/><rect x='9.5' y='5.5' width='5' height='7.5' rx='2'/><path d='M10.25 13 7.5 19.75l2.6 1 1.4-8zM13.75 13l2.75 6.75-2.6 1-1.4-8z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3' y='7' width='18' height='4.5' rx='2.25'/><rect x='9.5' y='5.5' width='5' height='7.5' rx='2'/><path d='M10.25 13 7.5 19.75l2.6 1 1.4-8zM13.75 13l2.75 6.75-2.6 1-1.4-8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 7H5.25a2.25 2.25 0 0 0 0 4.5H9.5M14.5 7h4.25a2.25 2.25 0 0 1 0 4.5H14.5'/><rect x='9.5' y='5.5' width='5' height='7.5' rx='2'/><path d='M10.25 13 7.5 19.75l2.6 1 1.4-8M13.75 13l2.75 6.75-2.6 1-1.4-8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
