<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.21L6.73 5.21Q5.29 5.21 5.08 6.63L3.52 17.2Q3.38 18.15 4.32 18.25L9.37 18.77Q10.32 18.87 10.56 17.94L11.88 12.86Q12 12.4 12.12 12.86L13.44 17.94Q13.68 18.87 14.63 18.77L19.68 18.25Q20.62 18.15 20.48 17.2L18.92 6.63Q18.71 5.21 17.27 5.21z'/><path d='M5.29 8.57h13.42'/><path d='M12 8.57v2.87'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.33 8.57h15.33' stroke-width='1.5'/><path d='M12 8.57v2.87' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.21L6.73 5.21Q5.29 5.21 5.08 6.63L3.52 17.2Q3.38 18.15 4.32 18.25L9.37 18.77Q10.32 18.87 10.56 17.94L11.88 12.86Q12 12.4 12.12 12.86L13.44 17.94Q13.68 18.87 14.63 18.77L19.68 18.25Q20.62 18.15 20.48 17.2L18.92 6.63Q18.71 5.21 17.27 5.21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 5.21L6.73 5.21Q5.29 5.21 5.08 6.63L3.52 17.2Q3.38 18.15 4.32 18.25L9.37 18.77Q10.32 18.87 10.56 17.94L11.88 12.86Q12 12.4 12.12 12.86L13.44 17.94Q13.68 18.87 14.63 18.77L19.68 18.25Q20.62 18.15 20.48 17.2L18.92 6.63Q18.71 5.21 17.27 5.21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.21L6.73 5.21Q5.29 5.21 5.08 6.63L3.52 17.2Q3.38 18.15 4.32 18.25L9.37 18.77Q10.32 18.87 10.56 17.94L11.88 12.86Q12 12.4 12.12 12.86L13.44 17.94Q13.68 18.87 14.63 18.77L19.68 18.25Q20.62 18.15 20.48 17.2L18.92 6.63Q18.71 5.21 17.27 5.21z'/><path d='M5.29 8.57h13.42'/><path d='M12 8.57v2.87'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
