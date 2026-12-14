<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25Q15.2 6.25 12 2.25L12 8.25z'/><path d='M13.52 10.88Q13.65 14.65 18.71 13.88L13.52 10.88z'/><path d='M10.48 10.88Q7.15 9.1 5.29 13.88L10.48 10.88z'/><circle cx='12' cy='10' r='1.75'/><path d='M11.1 12.5h1.8l1.1 8.5h-4z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10' r='.6' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25Q15.2 6.25 12 2.25L12 8.25z'/><path d='M13.52 10.88Q13.65 14.65 18.71 13.88L13.52 10.88z'/><path d='M10.48 10.88Q7.15 9.1 5.29 13.88L10.48 10.88z'/><circle cx='12' cy='10' r='1.75'/><path d='M11.1 12.5h1.8l1.1 8.5h-4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 8.25Q15.2 6.25 12 2.25L12 8.25z'/><path d='M13.52 10.88Q13.65 14.65 18.71 13.88L13.52 10.88z'/><path d='M10.48 10.88Q7.15 9.1 5.29 13.88L10.48 10.88z'/><circle cx='12' cy='10' r='1.75'/><path d='M11.1 12.5h1.8l1.1 8.5h-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25Q15.2 6.25 12 2.25L12 8.25z'/><path d='M13.52 10.88Q13.65 14.65 18.71 13.88L13.52 10.88z'/><path d='M10.48 10.88Q7.15 9.1 5.29 13.88L10.48 10.88z'/><circle cx='12' cy='10' r='1.75'/><path d='M11.1 12.5h1.8l1.1 8.5h-4z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
