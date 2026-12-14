<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/><path d='M14.5 11.25l-5 7.5'/><circle cx='9.75' cy='12' r='.5'/><circle cx='14.25' cy='18' r='.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 11.25l-5 7.5' stroke-width='1.8'/><circle cx='9.75' cy='12' r='.5' stroke-width='1.8'/><circle cx='14.25' cy='18' r='.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/><path d='M14.5 11.25l-5 7.5'/><circle cx='9.75' cy='12' r='.5'/><circle cx='14.25' cy='18' r='.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
