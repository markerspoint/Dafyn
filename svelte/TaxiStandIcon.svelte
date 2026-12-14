<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='14' height='11.5' rx='3.5'/><path d='M8.5 10V8.6a1 1 0 0 1 .4-.8l1-2.3h4.2l1 2.3a1 1 0 0 1 .4.8V10z'/><path d='M8.9 10.5v.75M15.1 10.5v.75'/><path d='M12 14v6.5M9 20.5h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 10V8.6a1 1 0 0 1 .4-.8l1-2.3h4.2l1 2.3a1 1 0 0 1 .4.8V10z' fill='black' stroke-width='1.4'/><path d='M8.9 10.5v.75M15.1 10.5v.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='14' height='11.5' rx='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14v6.5M9 20.5h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='5' y='2.5' width='14' height='11.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='14' height='11.5' rx='3.5'/><path d='M8.5 10V8.6a1 1 0 0 1 .4-.8l1-2.3h4.2l1 2.3a1 1 0 0 1 .4.8V10z'/><path d='M8.9 10.5v.75M15.1 10.5v.75'/><path d='M12 14v6.5M9 20.5h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
