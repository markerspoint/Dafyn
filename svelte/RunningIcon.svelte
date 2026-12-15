<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.82' cy='5.1' r='2.22'/><path d='M13.6 9.28 10.88 14.22M13.6 9.28 10.39 8.54 8.41 11.01M13.6 9.28l2.22 3.21 2.96 0.49M10.88 14.22l3.7 2.47-0.99 4.44M10.88 14.22l-1.98 3.7H5.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.56' cy='5.57' r='2.07'/><path d='M14.3 9.91 12.68 9.03 10.15 13.63 11.77 14.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.49 9.47 10.96 14.07M13.49 9.47 10.5 8.78 8.66 11.08M13.49 9.47l2.07 2.99 2.76 0.46M10.96 14.07l3.45 2.3-0.92 4.14M10.96 14.07l-1.84 3.45H5.68'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.82' cy='5.1' r='2.22'/><path d='M14.47 9.76 12.73 8.81 10.01 13.75 11.75 14.69z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.82' cy='5.1' r='2.22'/><path d='M13.6 9.28 10.88 14.22M13.6 9.28 10.39 8.54 8.41 11.01M13.6 9.28l2.22 3.21 2.96 0.49M10.88 14.22l3.7 2.47-0.99 4.44M10.88 14.22l-1.98 3.7H5.22'/></g>", "color": "<g fill=\"#5eead4\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.56' cy='5.57' r='2.07'/><path d='M14.3 9.91 12.68 9.03 10.15 13.63 11.77 14.51z'/></g><g fill=\"none\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.49 9.47 10.96 14.07M13.49 9.47 10.5 8.78 8.66 11.08M13.49 9.47l2.07 2.99 2.76 0.46M10.96 14.07l3.45 2.3-0.92 4.14M10.96 14.07l-1.84 3.45H5.68'/></g><g fill=\"#14b8a6\" stroke=\"none\"><path d='M12.5 5.6Q12.5 4.9 12.7 4.4Q13 3.8 13.4 3.4Q13.8 3 14.4 2.7Q14.9 2.5 15.6 2.5Q16.2 2.5 16.8 2.7Q17.3 3 17.7 3.4Q18.2 3.8 18.4 4.4Q18.6 4.9 18.6 5.6Q18.6 6.2 18.4 6.8Q18.2 7.3 17.7 7.7Q17.3 8.2 16.8 8.4Q16.2 8.6 15.6 8.6Q14.9 8.6 14.4 8.4Q13.8 8.2 13.4 7.7Q13 7.3 12.7 6.8Q12.5 6.2 12.5 5.6Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
