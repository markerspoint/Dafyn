<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3.5h3.25l1.5 3 1.5-3h3.25l-3.1 6h-3.3z'/><circle cx='12' cy='14.75' r='5.75'/><path d='M12 12.15L12.73 13.89L14.62 14.05L13.19 15.29L13.62 17.12L12 16.15L10.38 17.12L10.81 15.29L9.38 14.05L11.27 13.89z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.15L12.73 13.89L14.62 14.05L13.19 15.29L13.62 17.12L12 16.15L10.38 17.12L10.81 15.29L9.38 14.05L11.27 13.89z' fill='black' stroke-width='1.2'/><path d='M8 9h8' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3.5h3.25l1.5 3 1.5-3h3.25l-3.1 6h-3.3z'/><circle cx='12' cy='14.75' r='5.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7.25 3.5h3.25l1.5 3 1.5-3h3.25l-3.1 6h-3.3z'/><circle cx='12' cy='14.75' r='5.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3.5h3.25l1.5 3 1.5-3h3.25l-3.1 6h-3.3z'/><circle cx='12' cy='14.75' r='5.75'/><path d='M12 12.15L12.73 13.89L14.62 14.05L13.19 15.29L13.62 17.12L12 16.15L10.38 17.12L10.81 15.29L9.38 14.05L11.27 13.89z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
