<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.98 8.36h16.51l-1.85 5.05a2.19 2.19 0 0 1 -2.04 1.51H8.74a2.19 2.19 0 0 1 -1.99 -1.26z'/><path d='M6.9 8.36c0.58 -2.43 2.67 -3.89 5.34 -3.89s4.76 1.46 5.34 3.89z'/><circle cx='16.85' cy='17.34' r='2.19'/><path d='M16.61 17.1 15.15 14.92M6.9 13.46 3.5 17.34M9.08 14.92v4.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.44 8.36h13.6' stroke-width='1.5'/><circle cx='16.85' cy='17.34' r='0.78' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.98 8.36h16.51l-1.85 5.05a2.19 2.19 0 0 1 -2.04 1.51H8.74a2.19 2.19 0 0 1 -1.99 -1.26z'/><path d='M6.9 8.36c0.58 -2.43 2.67 -3.89 5.34 -3.89s4.76 1.46 5.34 3.89z'/><circle cx='16.85' cy='17.34' r='2.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.61 17.1 15.15 14.92M6.9 13.46 3.5 17.34M9.08 14.92v4.37'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.98 8.36h16.51l-1.85 5.05a2.19 2.19 0 0 1 -2.04 1.51H8.74a2.19 2.19 0 0 1 -1.99 -1.26z'/><path d='M6.9 8.36c0.58 -2.43 2.67 -3.89 5.34 -3.89s4.76 1.46 5.34 3.89z'/><circle cx='16.85' cy='17.34' r='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.98 8.36h16.51l-1.85 5.05a2.19 2.19 0 0 1 -2.04 1.51H8.74a2.19 2.19 0 0 1 -1.99 -1.26z'/><path d='M6.9 8.36c0.58 -2.43 2.67 -3.89 5.34 -3.89s4.76 1.46 5.34 3.89z'/><circle cx='16.85' cy='17.34' r='2.19'/><path d='M16.61 17.1 15.15 14.92M6.9 13.46 3.5 17.34M9.08 14.92v4.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
