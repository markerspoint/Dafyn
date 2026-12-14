<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9a1.5 1.5 0 0 1 1.5-1.5h8.5A1.5 1.5 0 0 1 14.5 9v4.5H3z'/><path d='M15.5 13.5V10a1.5 1.5 0 0 1 1.5-1.5h1.1a1.5 1.5 0 0 1 1.3.75l1.4 2.4c.13.23.2.49.2.75V13.5z'/><rect x='3' y='13.5' width='18' height='2.5' rx='1.25'/><circle cx='7' cy='18.25' r='2.25'/><circle cx='17' cy='18.25' r='2.25'/><path d='M17.5 11h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 11h1' stroke-width='1.6'/><path d='M3.5 13.5h17' stroke-width='1.5'/><circle cx='7' cy='18.25' r='0.8' fill='black' stroke='none'/><circle cx='17' cy='18.25' r='0.8' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9a1.5 1.5 0 0 1 1.5-1.5h8.5A1.5 1.5 0 0 1 14.5 9v4.5H3z'/><path d='M15.5 13.5V10a1.5 1.5 0 0 1 1.5-1.5h1.1a1.5 1.5 0 0 1 1.3.75l1.4 2.4c.13.23.2.49.2.75V13.5z'/><rect x='3' y='13.5' width='18' height='2.5' rx='1.25'/><circle cx='7' cy='18.25' r='2.25'/><circle cx='17' cy='18.25' r='2.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3 9a1.5 1.5 0 0 1 1.5-1.5h8.5A1.5 1.5 0 0 1 14.5 9v4.5H3z'/><path d='M15.5 13.5V10a1.5 1.5 0 0 1 1.5-1.5h1.1a1.5 1.5 0 0 1 1.3.75l1.4 2.4c.13.23.2.49.2.75V13.5z'/><rect x='3' y='13.5' width='18' height='2.5' rx='1.25'/><circle cx='7' cy='18.25' r='2.25'/><circle cx='17' cy='18.25' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9a1.5 1.5 0 0 1 1.5-1.5h8.5A1.5 1.5 0 0 1 14.5 9v4.5H3z'/><path d='M15.5 13.5V10a1.5 1.5 0 0 1 1.5-1.5h1.1a1.5 1.5 0 0 1 1.3.75l1.4 2.4c.13.23.2.49.2.75V13.5z'/><rect x='3' y='13.5' width='18' height='2.5' rx='1.25'/><circle cx='7' cy='18.25' r='2.25'/><circle cx='17' cy='18.25' r='2.25'/><path d='M17.5 11h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
