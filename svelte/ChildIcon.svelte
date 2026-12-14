<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='4'/><rect x='8.25' y='12.25' width='7.5' height='6' rx='2.75'/><path d='M8.25 14.25 5.5 16.5'/><path d='M15.75 14.25 18.5 16.5'/><path d='M10.5 18.25 10.5 21'/><path d='M13.5 18.25 13.5 21'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.75v3.5' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='4'/><rect x='8.25' y='12.25' width='7.5' height='6' rx='2.75'/><path d='M7.78 13.67L5.03 15.92A0.75 0.75 0 0 0 5.97 17.08L8.72 14.83A0.75 0.75 0 0 0 7.78 13.67z'/><path d='M15.28 14.83L18.03 17.08A0.75 0.75 0 0 0 18.97 15.92L16.22 13.67A0.75 0.75 0 0 0 15.28 14.83z'/><path d='M9.75 18.25L9.75 21A0.75 0.75 0 0 0 11.25 21L11.25 18.25A0.75 0.75 0 0 0 9.75 18.25z'/><path d='M12.75 18.25L12.75 21A0.75 0.75 0 0 0 14.25 21L14.25 18.25A0.75 0.75 0 0 0 12.75 18.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='6.5' r='4'/><rect x='8.25' y='12.25' width='7.5' height='6' rx='2.75'/><path d='M7.78 13.67L5.03 15.92A0.75 0.75 0 0 0 5.97 17.08L8.72 14.83A0.75 0.75 0 0 0 7.78 13.67z'/><path d='M15.28 14.83L18.03 17.08A0.75 0.75 0 0 0 18.97 15.92L16.22 13.67A0.75 0.75 0 0 0 15.28 14.83z'/><path d='M9.75 18.25L9.75 21A0.75 0.75 0 0 0 11.25 21L11.25 18.25A0.75 0.75 0 0 0 9.75 18.25z'/><path d='M12.75 18.25L12.75 21A0.75 0.75 0 0 0 14.25 21L14.25 18.25A0.75 0.75 0 0 0 12.75 18.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='4'/><rect x='8.25' y='12.25' width='7.5' height='6' rx='2.75'/><path d='M8.25 14.25 5.5 16.5'/><path d='M15.75 14.25 18.5 16.5'/><path d='M10.5 18.25 10.5 21'/><path d='M13.5 18.25 13.5 21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
