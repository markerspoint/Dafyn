<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.16 12.84)' d='M12.56 3.04A4.6 4.6 0 0 1 13.16 11.84V19.84a2 2 0 0 1 -4 0V11.84a4.6 4.6 0 0 1 0.6 -8.8V6.44c0 0.6 0.5 1.1 1.1 1.1h0.6c0.6 0 1.1 -0.5 1.1 -1.1z'/><circle cx='11.16' cy='18.84' r='0.9' transform='rotate(45 11.16 12.84)' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.16' cy='18.84' r='1.2' transform='rotate(45 11.16 12.84)' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.16 12.84)' d='M12.56 3.04A4.6 4.6 0 0 1 13.16 11.84V19.84a2 2 0 0 1 -4 0V11.84a4.6 4.6 0 0 1 0.6 -8.8V6.44c0 0.6 0.5 1.1 1.1 1.1h0.6c0.6 0 1.1 -0.5 1.1 -1.1z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 11.16 12.84)' d='M12.56 3.04A4.6 4.6 0 0 1 13.16 11.84V19.84a2 2 0 0 1 -4 0V11.84a4.6 4.6 0 0 1 0.6 -8.8V6.44c0 0.6 0.5 1.1 1.1 1.1h0.6c0.6 0 1.1 -0.5 1.1 -1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.16 12.84)' d='M12.56 3.04A4.6 4.6 0 0 1 13.16 11.84V19.84a2 2 0 0 1 -4 0V11.84a4.6 4.6 0 0 1 0.6 -8.8V6.44c0 0.6 0.5 1.1 1.1 1.1h0.6c0.6 0 1.1 -0.5 1.1 -1.1z'/><circle cx='11.16' cy='18.84' r='0.9' transform='rotate(45 11.16 12.84)' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
