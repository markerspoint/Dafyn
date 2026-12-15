<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.76 3.3L5.4 12.57Q4.64 13.52 5.85 13.52L10.63 13.52Q11.24 13.52 11.16 14.14L10.38 20.45Q10.22 21.65 10.99 20.71L18.59 11.42Q19.36 10.48 18.15 10.48L13.37 10.48Q12.76 10.48 12.83 9.86L13.42 3.55Q13.52 2.35 12.76 3.3z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.76 3.3L5.4 12.57Q4.64 13.52 5.85 13.52L10.63 13.52Q11.24 13.52 11.16 14.14L10.38 20.45Q10.22 21.65 10.99 20.71L18.59 11.42Q19.36 10.48 18.15 10.48L13.37 10.48Q12.76 10.48 12.83 9.86L13.42 3.55Q13.52 2.35 12.76 3.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.76 3.3L5.4 12.57Q4.64 13.52 5.85 13.52L10.63 13.52Q11.24 13.52 11.16 14.14L10.38 20.45Q10.22 21.65 10.99 20.71L18.59 11.42Q19.36 10.48 18.15 10.48L13.37 10.48Q12.76 10.48 12.83 9.86L13.42 3.55Q13.52 2.35 12.76 3.3z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
