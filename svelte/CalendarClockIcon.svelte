<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.1 10.84V9.63a3.88 3.88 0 0 0 -3.88 -3.88H8.34a3.88 3.88 0 0 0 -3.88 3.88V15.44a3.88 3.88 0 0 0 3.88 3.88h2.28'/><path d='M4.46 10.06h14.64'/><path d='M8.34 4.25v3.01M15.22 4.25v3.01'/><circle cx='16.09' cy='16.31' r='3.44'/><path d='M16.09 14.58v1.72l1.08 0.86'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.46' y='5.76' width='14.64' height='13.56' rx='3.88'/><circle cx='16.09' cy='16.31' r='3.44'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.46 10.06h14.64' stroke-width='1.5'/><path d='M8.34 4.25v3.01M15.22 4.25v3.01' stroke-width='3.75'/><circle cx='16.09' cy='16.31' r='4.95' stroke-width='2'/><path d='M16.09 14.58v1.72l1.08 0.86'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.46' y='5.76' width='14.64' height='13.56' rx='3.88'/><circle cx='16.09' cy='16.31' r='3.44'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.34 4.25v3.01M15.22 4.25v3.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.46' y='5.76' width='14.64' height='13.56' rx='3.88'/><circle cx='16.09' cy='16.31' r='3.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.1 10.84V9.63a3.88 3.88 0 0 0 -3.88 -3.88H8.34a3.88 3.88 0 0 0 -3.88 3.88V15.44a3.88 3.88 0 0 0 3.88 3.88h2.28'/><path d='M4.46 10.06h14.64'/><path d='M8.34 4.25v3.01M15.22 4.25v3.01'/><circle cx='16.09' cy='16.31' r='3.44'/><path d='M16.09 14.58v1.72l1.08 0.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
