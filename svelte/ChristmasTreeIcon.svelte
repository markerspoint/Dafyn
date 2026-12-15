<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L16.36 8.78H14.76L18.2 13.38H16.59L19.81 17.74H4.19L7.41 13.38H5.8L9.24 8.78H7.64z'/><rect x='10.39' y='17.74' width='3.22' height='2.76' rx='0.69'/><circle cx='10.62' cy='11.31' r='0.92' fill='currentColor' stroke='none'/><circle cx='13.84' cy='14.99' r='0.92' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.62' cy='11.31' r='1.1' fill='black' stroke='none'/><circle cx='13.84' cy='14.99' r='1.1' fill='black' stroke='none'/><path d='M10.39 17.74h3.22' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L16.36 8.78H14.76L18.2 13.38H16.59L19.81 17.74H4.19L7.41 13.38H5.8L9.24 8.78H7.64z'/><rect x='10.39' y='17.74' width='3.22' height='2.76' rx='0.69'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5L16.36 8.78H14.76L18.2 13.38H16.59L19.81 17.74H4.19L7.41 13.38H5.8L9.24 8.78H7.64z'/><rect x='10.39' y='17.74' width='3.22' height='2.76' rx='0.69'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L16.36 8.78H14.76L18.2 13.38H16.59L19.81 17.74H4.19L7.41 13.38H5.8L9.24 8.78H7.64z'/><rect x='10.39' y='17.74' width='3.22' height='2.76' rx='0.69'/><circle cx='10.62' cy='11.31' r='0.92' fill='currentColor' stroke='none'/><circle cx='13.84' cy='14.99' r='0.92' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
