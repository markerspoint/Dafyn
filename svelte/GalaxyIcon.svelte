<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><path d='M12 8.4Q13.17 8.23 14.47 8.41Q15.75 9.04 16.87 10.13Q17.65 11.63 17.95 13.43Q17.66 15.37 16.72 17.24Q15.15 18.84 13.05 19.95Q10.56 20.38 7.91 20.02M12 15.6Q10.83 15.77 9.53 15.59Q8.25 14.96 7.13 13.87Q6.35 12.37 6.05 10.57Q6.34 8.63 7.28 6.76Q8.85 5.16 10.95 4.05Q13.44 3.62 16.09 3.98'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.4Q13.17 8.23 14.47 8.41Q15.75 9.04 16.87 10.13Q17.65 11.63 17.95 13.43Q17.66 15.37 16.72 17.24Q15.15 18.84 13.05 19.95Q10.56 20.38 7.91 20.02M12 15.6Q10.83 15.77 9.53 15.59Q8.25 14.96 7.13 13.87Q6.35 12.37 6.05 10.57Q6.34 8.63 7.28 6.76Q8.85 5.16 10.95 4.05Q13.44 3.62 16.09 3.98'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><path d='M12 8.4Q13.17 8.23 14.47 8.41Q15.75 9.04 16.87 10.13Q17.65 11.63 17.95 13.43Q17.66 15.37 16.72 17.24Q15.15 18.84 13.05 19.95Q10.56 20.38 7.91 20.02M12 15.6Q10.83 15.77 9.53 15.59Q8.25 14.96 7.13 13.87Q6.35 12.37 6.05 10.57Q6.34 8.63 7.28 6.76Q8.85 5.16 10.95 4.05Q13.44 3.62 16.09 3.98'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
