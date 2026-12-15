<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 12.66A4.36 4.36 0 1 0 14.62 12.66A3.27 3.27 0 1 0 9.38 12.66z'/><rect x='10.69' y='3.5' width='2.62' height='2.62' rx='0.87'/><path d='M12 7.43V6.12M10.69 18.1h2.62'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='14.84' r='1.39'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.38 12.66A4.36 4.36 0 1 0 14.62 12.66A3.27 3.27 0 1 0 9.38 12.66z'/><rect x='10.69' y='3.5' width='2.62' height='2.62' rx='0.87'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.84' r='1.39' fill='black'/><path d='M10.69 18.1h2.62'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 12.66A4.36 4.36 0 1 0 14.62 12.66A3.27 3.27 0 1 0 9.38 12.66z'/><rect x='10.69' y='3.5' width='2.62' height='2.62' rx='0.87'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.43V6.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.38 12.66A4.36 4.36 0 1 0 14.62 12.66A3.27 3.27 0 1 0 9.38 12.66z'/><rect x='10.69' y='3.5' width='2.62' height='2.62' rx='0.87'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 12.66A4.36 4.36 0 1 0 14.62 12.66A3.27 3.27 0 1 0 9.38 12.66z'/><rect x='10.69' y='3.5' width='2.62' height='2.62' rx='0.87'/><circle cx='12' cy='14.84' r='1.39'/><path d='M12 7.43V6.12M10.69 18.1h2.62'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
