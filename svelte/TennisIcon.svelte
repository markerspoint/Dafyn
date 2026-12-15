<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12.84' cy='8.37' rx='5.6' ry='6.3' transform='rotate(-45 12.84 12.1)'/><path d='M11.21 14.53v5.04a1.63 1.63 0 0 0 3.27 0v-5.04' transform='rotate(-45 12.84 12.1)'/><path d='M12.84 2.07v12.6M7.49 6.5h10.7M7.49 10.23h10.7' transform='rotate(-45 12.84 12.1)'/><circle cx='6.54' cy='18.4' r='2.1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.84 2.07v12.6M7.49 6.5h10.7M7.49 10.23h10.7' stroke-width='1.5' transform='rotate(-45 12.84 12.1)'/><path d='M10.97 14.9h3.73' stroke-width='1.5' transform='rotate(-45 12.84 12.1)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12.84' cy='8.37' rx='5.6' ry='6.3' transform='rotate(-45 12.84 12.1)'/><rect x='11.21' y='13.97' width='3.27' height='7.23' rx='1.63' transform='rotate(-45 12.84 12.1)'/><circle cx='6.54' cy='18.4' r='2.1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12.84' cy='8.37' rx='5.6' ry='6.3' transform='rotate(-45 12.84 12.1)'/><rect x='11.21' y='13.97' width='3.27' height='7.23' rx='1.63' transform='rotate(-45 12.84 12.1)'/><circle cx='6.54' cy='18.4' r='2.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12.84' cy='8.37' rx='5.6' ry='6.3' transform='rotate(-45 12.84 12.1)'/><path d='M11.21 14.53v5.04a1.63 1.63 0 0 0 3.27 0v-5.04' transform='rotate(-45 12.84 12.1)'/><path d='M12.84 2.07v12.6M7.49 6.5h10.7M7.49 10.23h10.7' transform='rotate(-45 12.84 12.1)'/><circle cx='6.54' cy='18.4' r='2.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
