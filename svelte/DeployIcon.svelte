<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 1.84 4.14 4.82 4.14 8.5v3.91h-8.27V12c0 -3.68 1.38 -6.66 4.14 -8.5z'/><path d='M7.86 12.46 5.34 14.99v3.22l2.53 -1.61zM16.14 12.46l2.53 2.53v3.22l-2.53 -1.61z'/><circle cx='12' cy='9.47' r='1.61'/><path d='M10.62 18.43 12 20.5 13.38 18.43'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.47' r='1.61' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 1.84 4.14 4.82 4.14 8.5v3.91h-8.27V12c0 -3.68 1.38 -6.66 4.14 -8.5z'/><path d='M7.86 12.46 5.34 14.99v3.22l2.53 -1.61zM16.14 12.46l2.53 2.53v3.22l-2.53 -1.61z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.62 18.43 12 20.5 13.38 18.43'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c2.76 1.84 4.14 4.82 4.14 8.5v3.91h-8.27V12c0 -3.68 1.38 -6.66 4.14 -8.5z'/><path d='M7.86 12.46 5.34 14.99v3.22l2.53 -1.61zM16.14 12.46l2.53 2.53v3.22l-2.53 -1.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 1.84 4.14 4.82 4.14 8.5v3.91h-8.27V12c0 -3.68 1.38 -6.66 4.14 -8.5z'/><path d='M7.86 12.46 5.34 14.99v3.22l2.53 -1.61zM16.14 12.46l2.53 2.53v3.22l-2.53 -1.61z'/><circle cx='12' cy='9.47' r='1.61'/><path d='M10.62 18.43 12 20.5 13.38 18.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
