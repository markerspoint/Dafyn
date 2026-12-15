<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M12 2.5Q12.5 2.5 13 2.7Q13.4 2.9 13.8 3.2Q14.1 3.6 14.3 4Q14.5 4.5 14.5 5V19Q14.5 19.5 14.3 20Q14.1 20.4 13.8 20.8Q13.4 21.1 13 21.3Q12.5 21.5 12 21.5Q11.5 21.5 11 21.3Q10.6 21.1 10.2 20.8Q9.9 20.4 9.7 20Q9.5 19.5 9.5 19V5Q9.5 4.5 9.7 4Q9.9 3.6 10.2 3.2Q10.6 2.9 11 2.7Q11.5 2.5 12 2.5ZM19 6.5Q19.5 6.5 20 6.7Q20.4 6.9 20.8 7.2Q21.1 7.6 21.3 8Q21.5 8.5 21.5 9V19Q21.5 19.5 21.3 20Q21.1 20.4 20.8 20.8Q20.4 21.1 20 21.3Q19.5 21.5 19 21.5Q18.5 21.5 18 21.3Q17.6 21.1 17.2 20.8Q16.9 20.4 16.7 20Q16.5 19.5 16.5 19V9Q16.5 8.5 16.7 8Q16.9 7.6 17.2 7.2Q17.6 6.9 18 6.7Q18.5 6.5 19 6.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
