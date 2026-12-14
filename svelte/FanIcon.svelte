<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(0 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(120 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(240 12 12)'/><circle cx='12' cy='12' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(0 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(120 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(240 12 12)'/><circle cx='12' cy='12' r='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(0 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(120 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(240 12 12)'/><circle cx='12' cy='12' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(0 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(120 12 12)'/><path d='M12 10C9.75 8 9.5 3.75 12.75 3.25 15.75 3 16 7.5 12 10z' transform='rotate(240 12 12)'/><circle cx='12' cy='12' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
