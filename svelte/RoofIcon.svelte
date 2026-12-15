<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.87 8.06L14.91 9.87Q15.25 10.17 15.25 9.71L15.25 7.76Q15.25 7.06 15.95 7.06L17.11 7.06Q17.81 7.06 17.81 7.76L17.81 11.98Q17.81 12.45 18.15 12.76L20.14 14.57Q20.82 15.19 20.21 15.88L19.58 16.58Q18.97 17.28 18.28 16.66L12.69 11.63Q12 11.01 11.31 11.63L5.72 16.66Q5.03 17.28 4.42 16.58L3.79 15.88Q3.18 15.19 3.87 14.57L11.14 8.06Q12 7.29 12.87 8.06z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.87 8.06L14.91 9.87Q15.25 10.17 15.25 9.71L15.25 7.76Q15.25 7.06 15.95 7.06L17.11 7.06Q17.81 7.06 17.81 7.76L17.81 11.98Q17.81 12.45 18.15 12.76L20.14 14.57Q20.82 15.19 20.21 15.88L19.58 16.58Q18.97 17.28 18.28 16.66L12.69 11.63Q12 11.01 11.31 11.63L5.72 16.66Q5.03 17.28 4.42 16.58L3.79 15.88Q3.18 15.19 3.87 14.57L11.14 8.06Q12 7.29 12.87 8.06z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.87 8.06L14.91 9.87Q15.25 10.17 15.25 9.71L15.25 7.76Q15.25 7.06 15.95 7.06L17.11 7.06Q17.81 7.06 17.81 7.76L17.81 11.98Q17.81 12.45 18.15 12.76L20.14 14.57Q20.82 15.19 20.21 15.88L19.58 16.58Q18.97 17.28 18.28 16.66L12.69 11.63Q12 11.01 11.31 11.63L5.72 16.66Q5.03 17.28 4.42 16.58L3.79 15.88Q3.18 15.19 3.87 14.57L11.14 8.06Q12 7.29 12.87 8.06z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.87 8.06L14.91 9.87Q15.25 10.17 15.25 9.71L15.25 7.76Q15.25 7.06 15.95 7.06L17.11 7.06Q17.81 7.06 17.81 7.76L17.81 11.98Q17.81 12.45 18.15 12.76L20.14 14.57Q20.82 15.19 20.21 15.88L19.58 16.58Q18.97 17.28 18.28 16.66L12.69 11.63Q12 11.01 11.31 11.63L5.72 16.66Q5.03 17.28 4.42 16.58L3.79 15.88Q3.18 15.19 3.87 14.57L11.14 8.06Q12 7.29 12.87 8.06z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
