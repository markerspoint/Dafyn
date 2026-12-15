<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 4.61Q12 3.18 12.67 4.61L14.08 7.58Q14.76 9.02 16.33 9.21L19.6 9.63Q21.16 9.84 20.01 10.91L17.61 13.18Q16.47 14.26 16.75 15.81L17.36 19.05Q17.66 20.61 16.28 19.85L13.38 18.26Q12 17.5 10.62 18.26L7.72 19.85Q6.34 20.61 6.64 19.05L7.25 15.81Q7.53 14.26 6.39 13.18L3.99 10.91Q2.84 9.84 4.4 9.63L7.67 9.21Q9.24 9.02 9.92 7.58z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 4.61Q12 3.18 12.67 4.61L14.08 7.58Q14.76 9.02 16.33 9.21L19.6 9.63Q21.16 9.84 20.01 10.91L17.61 13.18Q16.47 14.26 16.75 15.81L17.36 19.05Q17.66 20.61 16.28 19.85L13.38 18.26Q12 17.5 10.62 18.26L7.72 19.85Q6.34 20.61 6.64 19.05L7.25 15.81Q7.53 14.26 6.39 13.18L3.99 10.91Q2.84 9.84 4.4 9.63L7.67 9.21Q9.24 9.02 9.92 7.58z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.33 4.61Q12 3.18 12.67 4.61L14.08 7.58Q14.76 9.02 16.33 9.21L19.6 9.63Q21.16 9.84 20.01 10.91L17.61 13.18Q16.47 14.26 16.75 15.81L17.36 19.05Q17.66 20.61 16.28 19.85L13.38 18.26Q12 17.5 10.62 18.26L7.72 19.85Q6.34 20.61 6.64 19.05L7.25 15.81Q7.53 14.26 6.39 13.18L3.99 10.91Q2.84 9.84 4.4 9.63L7.67 9.21Q9.24 9.02 9.92 7.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 4.61Q12 3.18 12.67 4.61L14.08 7.58Q14.76 9.02 16.33 9.21L19.6 9.63Q21.16 9.84 20.01 10.91L17.61 13.18Q16.47 14.26 16.75 15.81L17.36 19.05Q17.66 20.61 16.28 19.85L13.38 18.26Q12 17.5 10.62 18.26L7.72 19.85Q6.34 20.61 6.64 19.05L7.25 15.81Q7.53 14.26 6.39 13.18L3.99 10.91Q2.84 9.84 4.4 9.63L7.67 9.21Q9.24 9.02 9.92 7.58z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
