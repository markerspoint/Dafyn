<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><circle cx='12' cy='12' r='6.25'/><path d='M12.00 10.25L12.00 7.00M13.52 11.12L16.33 9.50M13.52 12.88L16.33 14.50M12.00 13.75L12.00 17.00M10.48 12.88L7.67 14.50M10.48 11.12L7.67 9.50'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6.25' stroke-width='1.5'/><path d='M12.00 10.25L12.00 7.00M13.52 11.12L16.33 9.50M13.52 12.88L16.33 14.50M12.00 13.75L12.00 17.00M10.48 12.88L7.67 14.50M10.48 11.12L7.67 9.50' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='8.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><circle cx='12' cy='12' r='6.25'/><path d='M12.00 10.25L12.00 7.00M13.52 11.12L16.33 9.50M13.52 12.88L16.33 14.50M12.00 13.75L12.00 17.00M10.48 12.88L7.67 14.50M10.48 11.12L7.67 9.50'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
