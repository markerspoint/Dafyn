<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.62' y='12.61' width='16.75' height='7.88' rx='2.96'/><rect x='9.04' y='3.5' width='5.91' height='4.19' rx='1.23'/><path d='M5.84 9.66h12.32M12 9.66v2.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.57 16.55h4.93'/><circle cx='16.43' cy='16.55' r='0.59' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.62' y='12.61' width='16.75' height='7.88' rx='2.96'/><rect x='9.04' y='3.5' width='5.91' height='4.19' rx='1.23'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 16.55h4.93'/><circle cx='16.43' cy='16.55' r='1.08' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.62' y='12.61' width='16.75' height='7.88' rx='2.96'/><rect x='9.04' y='3.5' width='5.91' height='4.19' rx='1.23'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.84 9.66h12.32M12 9.66v2.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.62' y='12.61' width='16.75' height='7.88' rx='2.96'/><rect x='9.04' y='3.5' width='5.91' height='4.19' rx='1.23'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.62' y='12.61' width='16.75' height='7.88' rx='2.96'/><rect x='9.04' y='3.5' width='5.91' height='4.19' rx='1.23'/><path d='M5.84 9.66h12.32M12 9.66v2.96'/><path d='M7.57 16.55h4.93'/><circle cx='16.43' cy='16.55' r='0.59' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
