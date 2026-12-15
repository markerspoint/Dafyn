<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.46Q8.93 6.1 9.19 5.7L10.33 3.9Q10.58 3.5 11.06 3.5L12.94 3.5Q13.42 3.5 13.67 3.9L14.81 5.7Q15.07 6.1 14.76 6.46L12.31 9.28Q12 9.64 11.69 9.28z'/><circle cx='12' cy='14.36' r='6.14'/><path d='M8.93 6.1h6.14'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.24 6.46Q8.93 6.1 9.19 5.7L10.33 3.9Q10.58 3.5 11.06 3.5L12.94 3.5Q13.42 3.5 13.67 3.9L14.81 5.7Q15.07 6.1 14.76 6.46L12.31 9.28Q12 9.64 11.69 9.28z'/><circle cx='12' cy='14.36' r='6.14'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.36' r='4.01' fill='black' stroke='none'/><path d='M8.93 6.1h6.14' stroke-width='1.5'/><path d='M10.11 9.4h3.78' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.46Q8.93 6.1 9.19 5.7L10.33 3.9Q10.58 3.5 11.06 3.5L12.94 3.5Q13.42 3.5 13.67 3.9L14.81 5.7Q15.07 6.1 14.76 6.46L12.31 9.28Q12 9.64 11.69 9.28z'/><circle cx='12' cy='14.36' r='6.14'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.24 6.46Q8.93 6.1 9.19 5.7L10.33 3.9Q10.58 3.5 11.06 3.5L12.94 3.5Q13.42 3.5 13.67 3.9L14.81 5.7Q15.07 6.1 14.76 6.46L12.31 9.28Q12 9.64 11.69 9.28z'/><circle cx='12' cy='14.36' r='6.14'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.46Q8.93 6.1 9.19 5.7L10.33 3.9Q10.58 3.5 11.06 3.5L12.94 3.5Q13.42 3.5 13.67 3.9L14.81 5.7Q15.07 6.1 14.76 6.46L12.31 9.28Q12 9.64 11.69 9.28z'/><circle cx='12' cy='14.36' r='6.14'/><path d='M8.93 6.1h6.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
