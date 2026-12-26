<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M12 2.88a4.56 9.12 0 0 0 0 18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a8.5 8.5 0 0 1 0 17 4.25 8.5 0 0 1 0-17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.88a9.12 9.12 0 0 1 0 18.25 4.56 9.12 0 0 1 0 -18.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M12 2.88a4.56 9.12 0 0 0 0 18.25'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a8.5 8.5 0 0 1 0 17 4.25 8.5 0 0 1 0-17z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"none\"><path fill-opacity='0.35' d='M9.89 2.99Q5.71 12 9.89 21.01Q9.13 20.83 8.4 20.52Q6.74 19.82 5.46 18.54Q4.18 17.26 3.48 15.6Q2.75 13.88 2.75 12Q2.75 10.12 3.48 8.4Q4.18 6.74 5.46 5.46Q6.74 4.18 8.4 3.48Q9.13 3.17 9.89 2.99ZM4.25 12Q4.25 13.58 4.86 15.02Q5.45 16.41 6.52 17.48Q7.31 18.27 8.28 18.8Q8.19 18.64 8.1 18.46Q7.45 17.17 7.11 15.52Q6.75 13.83 6.75 12Q6.75 10.17 7.11 8.48Q7.45 6.83 8.1 5.54Q8.19 5.36 8.28 5.2Q7.31 5.73 6.52 6.52Q5.45 7.59 4.86 8.98Q4.25 10.42 4.25 12Z'/><path d='M12 2.5Q13.93 2.5 15.7 3.25Q17.4 3.97 18.72 5.28Q20.03 6.6 20.75 8.3Q21.5 10.07 21.5 12Q21.5 13.93 20.75 15.7Q20.03 17.4 18.72 18.72Q17.4 20.03 15.7 20.75Q13.93 21.5 12 21.5Q11.37 21.5 10.76 21.25Q10.63 21.2 10.5 21.13Q10.19 21.08 9.89 21.01Q5.71 12 9.89 2.99Q10.19 2.92 10.5 2.87Q10.63 2.8 10.76 2.75Q11.37 2.5 12 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
