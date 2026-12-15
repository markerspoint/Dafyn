<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='10.67' width='9.74' height='4.87' rx='1.77'/><circle cx='7.13' cy='17.54' r='1.99'/><circle cx='12.44' cy='17.54' r='1.99'/><path d='M6.02 10.67V6.69a1.33 1.33 0 0 1 1.33 -1.33h3.76l1.55 5.31'/><path d='M15.32 4.47V18.42h4.43'/><path d='M13.99 12.89h1.33'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.69 15.54h8.86' stroke-width='1.5'/><circle cx='7.13' cy='17.54' r='0.71' fill='black' stroke='none'/><circle cx='12.44' cy='17.54' r='0.71' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='10.67' width='9.74' height='4.87' rx='1.77'/><circle cx='7.13' cy='17.54' r='1.99'/><circle cx='12.44' cy='17.54' r='1.99'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.02 10.67V6.69a1.33 1.33 0 0 1 1.33 -1.33h3.76l1.55 5.31'/><path d='M15.32 4.47V18.42h4.43'/><path d='M13.99 12.89h1.33'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='10.67' width='9.74' height='4.87' rx='1.77'/><circle cx='7.13' cy='17.54' r='1.99'/><circle cx='12.44' cy='17.54' r='1.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='10.67' width='9.74' height='4.87' rx='1.77'/><circle cx='7.13' cy='17.54' r='1.99'/><circle cx='12.44' cy='17.54' r='1.99'/><path d='M6.02 10.67V6.69a1.33 1.33 0 0 1 1.33 -1.33h3.76l1.55 5.31'/><path d='M15.32 4.47V18.42h4.43'/><path d='M13.99 12.89h1.33'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
