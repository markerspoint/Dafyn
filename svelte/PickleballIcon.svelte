<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.25' y='2.25' width='11.5' height='12.5' rx='4.5' transform='rotate(-45 12 12)'/><path d='M10.25 14.9v4.85a1.75 1.75 0 0 0 3.5 0V14.9' transform='rotate(-45 12 12)'/><circle cx='5.5' cy='18.75' r='2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 15.25h4' stroke-width='1.5' transform='rotate(-45 12 12)'/><circle cx='4.4' cy='18.6' r='.75' fill='black' stroke='none'/><circle cx='6.4' cy='18' r='.75' fill='black' stroke='none'/><circle cx='5.6' cy='20.1' r='.75' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.25' y='2.25' width='11.5' height='12.5' rx='4.5' transform='rotate(-45 12 12)'/><rect x='10.25' y='14' width='3.5' height='7.5' rx='1.75' transform='rotate(-45 12 12)'/><circle cx='5.5' cy='18.75' r='2.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.25' y='2.25' width='11.5' height='12.5' rx='4.5' transform='rotate(-45 12 12)'/><rect x='10.25' y='14' width='3.5' height='7.5' rx='1.75' transform='rotate(-45 12 12)'/><circle cx='5.5' cy='18.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.25' y='2.25' width='11.5' height='12.5' rx='4.5' transform='rotate(-45 12 12)'/><path d='M10.25 14.9v4.85a1.75 1.75 0 0 0 3.5 0V14.9' transform='rotate(-45 12 12)'/><circle cx='5.5' cy='18.75' r='2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
