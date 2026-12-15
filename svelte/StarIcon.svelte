<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.09L14.31 7.77Q14.79 8.76 15.88 8.92L19.95 9.51Q21.04 9.66 20.25 10.43L17.31 13.3Q16.52 14.07 16.7 15.15L17.4 19.2Q17.58 20.29 16.61 19.77L12.97 17.86Q12 17.35 11.03 17.86L7.39 19.77Q6.42 20.29 6.6 19.2L7.3 15.15Q7.48 14.07 6.69 13.3L3.75 10.43Q2.96 9.66 4.05 9.51L8.12 8.92Q9.21 8.76 9.69 7.77L11.51 4.09Q12 3.1 12.49 4.09z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.09L14.31 7.77Q14.79 8.76 15.88 8.92L19.95 9.51Q21.04 9.66 20.25 10.43L17.31 13.3Q16.52 14.07 16.7 15.15L17.4 19.2Q17.58 20.29 16.61 19.77L12.97 17.86Q12 17.35 11.03 17.86L7.39 19.77Q6.42 20.29 6.6 19.2L7.3 15.15Q7.48 14.07 6.69 13.3L3.75 10.43Q2.96 9.66 4.05 9.51L8.12 8.92Q9.21 8.76 9.69 7.77L11.51 4.09Q12 3.1 12.49 4.09z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.49 4.09L14.31 7.77Q14.79 8.76 15.88 8.92L19.95 9.51Q21.04 9.66 20.25 10.43L17.31 13.3Q16.52 14.07 16.7 15.15L17.4 19.2Q17.58 20.29 16.61 19.77L12.97 17.86Q12 17.35 11.03 17.86L7.39 19.77Q6.42 20.29 6.6 19.2L7.3 15.15Q7.48 14.07 6.69 13.3L3.75 10.43Q2.96 9.66 4.05 9.51L8.12 8.92Q9.21 8.76 9.69 7.77L11.51 4.09Q12 3.1 12.49 4.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.09L14.31 7.77Q14.79 8.76 15.88 8.92L19.95 9.51Q21.04 9.66 20.25 10.43L17.31 13.3Q16.52 14.07 16.7 15.15L17.4 19.2Q17.58 20.29 16.61 19.77L12.97 17.86Q12 17.35 11.03 17.86L7.39 19.77Q6.42 20.29 6.6 19.2L7.3 15.15Q7.48 14.07 6.69 13.3L3.75 10.43Q2.96 9.66 4.05 9.51L8.12 8.92Q9.21 8.76 9.69 7.77L11.51 4.09Q12 3.1 12.49 4.09z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
