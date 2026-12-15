<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.7' r='1.82'/><circle cx='12' cy='12' r='1.82'/><circle cx='12' cy='19.3' r='1.82'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.2' r='1.94'/><circle cx='12' cy='12' r='1.94'/><circle cx='12' cy='18.8' r='1.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='4.7' r='2.08'/><circle cx='12' cy='12' r='2.08'/><circle cx='12' cy='19.3' r='2.08'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.7' r='1.82'/><circle cx='12' cy='12' r='1.82'/><circle cx='12' cy='19.3' r='1.82'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.2' r='1.94'/><circle cx='12' cy='12' r='1.94'/><circle cx='12' cy='18.8' r='1.94'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M9.1 12Q9.1 11.4 9.3 10.9Q9.5 10.3 9.9 9.9Q10.3 9.5 10.9 9.3Q11.4 9.1 12 9.1Q12.6 9.1 13.1 9.3Q13.7 9.5 14.1 9.9Q14.5 10.3 14.7 10.9Q14.9 11.4 14.9 12Q14.9 12.6 14.7 13.1Q14.5 13.7 14.1 14.1Q13.7 14.5 13.1 14.7Q12.6 14.9 12 14.9Q11.4 14.9 10.9 14.7Q10.3 14.5 9.9 14.1Q9.5 13.7 9.3 13.1Q9.1 12.6 9.1 12ZM9.1 5.2Q9.1 4.6 9.3 4.1Q9.5 3.5 9.9 3.1Q10.3 2.7 10.9 2.5Q11.4 2.3 12 2.3Q12.6 2.3 13.1 2.5Q13.7 2.7 14.1 3.1Q14.5 3.5 14.7 4.1Q14.9 4.6 14.9 5.2Q14.9 5.8 14.7 6.3Q14.5 6.9 14.1 7.3Q13.7 7.7 13.1 7.9Q12.6 8.1 12 8.1Q11.4 8.1 10.9 7.9Q10.3 7.7 9.9 7.3Q9.5 6.9 9.3 6.3Q9.1 5.8 9.1 5.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
