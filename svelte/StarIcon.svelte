<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.4L14.29 8.04Q14.76 9.02 15.84 9.18L19.87 9.76Q20.95 9.91 20.17 10.68L17.26 13.52Q16.47 14.28 16.65 15.35L17.35 19.36Q17.52 20.44 16.56 19.92L12.96 18.03Q12 17.53 11.04 18.03L7.44 19.92Q6.48 20.44 6.65 19.36L7.35 15.35Q7.53 14.28 6.74 13.52L3.83 10.68Q3.05 9.91 4.13 9.76L8.16 9.18Q9.24 9.02 9.71 8.04L11.51 4.4Q12 3.42 12.49 4.4z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.4L14.29 8.04Q14.76 9.02 15.84 9.18L19.87 9.76Q20.95 9.91 20.17 10.68L17.26 13.52Q16.47 14.28 16.65 15.35L17.35 19.36Q17.52 20.44 16.56 19.92L12.96 18.03Q12 17.53 11.04 18.03L7.44 19.92Q6.48 20.44 6.65 19.36L7.35 15.35Q7.53 14.28 6.74 13.52L3.83 10.68Q3.05 9.91 4.13 9.76L8.16 9.18Q9.24 9.02 9.71 8.04L11.51 4.4Q12 3.42 12.49 4.4z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.49 4.4L14.29 8.04Q14.76 9.02 15.84 9.18L19.87 9.76Q20.95 9.91 20.17 10.68L17.26 13.52Q16.47 14.28 16.65 15.35L17.35 19.36Q17.52 20.44 16.56 19.92L12.96 18.03Q12 17.53 11.04 18.03L7.44 19.92Q6.48 20.44 6.65 19.36L7.35 15.35Q7.53 14.28 6.74 13.52L3.83 10.68Q3.05 9.91 4.13 9.76L8.16 9.18Q9.24 9.02 9.71 8.04L11.51 4.4Q12 3.42 12.49 4.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 4.4L14.29 8.04Q14.76 9.02 15.84 9.18L19.87 9.76Q20.95 9.91 20.17 10.68L17.26 13.52Q16.47 14.28 16.65 15.35L17.35 19.36Q17.52 20.44 16.56 19.92L12.96 18.03Q12 17.53 11.04 18.03L7.44 19.92Q6.48 20.44 6.65 19.36L7.35 15.35Q7.53 14.28 6.74 13.52L3.83 10.68Q3.05 9.91 4.13 9.76L8.16 9.18Q9.24 9.02 9.71 8.04L11.51 4.4Q12 3.42 12.49 4.4z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
