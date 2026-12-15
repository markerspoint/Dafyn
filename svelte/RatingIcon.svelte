<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.32 4.45Q12 3 12.68 4.45L14.11 7.46Q14.79 8.91 16.38 9.11L19.69 9.53Q21.27 9.74 20.11 10.83L17.68 13.12Q16.52 14.22 16.81 15.79L17.43 19.07Q17.73 20.64 16.33 19.87L13.4 18.27Q12 17.5 10.6 18.27L7.67 19.87Q6.27 20.64 6.57 19.07L7.19 15.79Q7.48 14.22 6.32 13.12L3.89 10.83Q2.73 9.74 4.31 9.53L7.62 9.11Q9.21 8.91 9.89 7.46z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.32 4.45Q12 3 12.68 4.45L14.11 7.46Q14.79 8.91 16.38 9.11L19.69 9.53Q21.27 9.74 20.11 10.83L17.68 13.12Q16.52 14.22 16.81 15.79L17.43 19.07Q17.73 20.64 16.33 19.87L13.4 18.27Q12 17.5 10.6 18.27L7.67 19.87Q6.27 20.64 6.57 19.07L7.19 15.79Q7.48 14.22 6.32 13.12L3.89 10.83Q2.73 9.74 4.31 9.53L7.62 9.11Q9.21 8.91 9.89 7.46z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.32 4.45Q12 3 12.68 4.45L14.11 7.46Q14.79 8.91 16.38 9.11L19.69 9.53Q21.27 9.74 20.11 10.83L17.68 13.12Q16.52 14.22 16.81 15.79L17.43 19.07Q17.73 20.64 16.33 19.87L13.4 18.27Q12 17.5 10.6 18.27L7.67 19.87Q6.27 20.64 6.57 19.07L7.19 15.79Q7.48 14.22 6.32 13.12L3.89 10.83Q2.73 9.74 4.31 9.53L7.62 9.11Q9.21 8.91 9.89 7.46z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.32 4.45Q12 3 12.68 4.45L14.11 7.46Q14.79 8.91 16.38 9.11L19.69 9.53Q21.27 9.74 20.11 10.83L17.68 13.12Q16.52 14.22 16.81 15.79L17.43 19.07Q17.73 20.64 16.33 19.87L13.4 18.27Q12 17.5 10.6 18.27L7.67 19.87Q6.27 20.64 6.57 19.07L7.19 15.79Q7.48 14.22 6.32 13.12L3.89 10.83Q2.73 9.74 4.31 9.53L7.62 9.11Q9.21 8.91 9.89 7.46z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
