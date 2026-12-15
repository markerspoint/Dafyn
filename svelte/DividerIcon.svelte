<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><path d='M2.88 12h18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><rect x='2.88' y='11.24' width='18.25' height='1.52' rx='0.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><path d='M2.88 12h18.25'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M7.5 2.7H16.5Q17.1 2.7 17.7 3Q18.3 3.2 18.7 3.7Q19.1 4.1 19.4 4.6Q19.6 5.2 19.6 5.9V6.8Q19.6 7.4 19.4 8Q19.1 8.6 18.7 9Q18.3 9.4 17.7 9.7Q17.1 9.9 16.5 9.9H7.5Q6.9 9.9 6.3 9.7Q5.7 9.4 5.3 9Q4.9 8.6 4.6 8Q4.4 7.4 4.4 6.8V5.9Q4.4 5.2 4.6 4.6Q4.9 4.1 5.3 3.7Q5.7 3.2 6.3 3Q6.9 2.7 7.5 2.7ZM4.2 10.3H19.8Q20.1 10.3 20.5 10.4Q20.8 10.6 21 10.8Q21.2 11 21.4 11.3Q21.5 11.7 21.5 12Q21.5 12.3 21.4 12.7Q21.2 13 21 13.2Q20.8 13.4 20.5 13.6Q20.1 13.7 19.8 13.7H4.2Q3.9 13.7 3.5 13.6Q3.2 13.4 3 13.2Q2.8 13 2.6 12.7Q2.5 12.3 2.5 12Q2.5 11.7 2.6 11.3Q2.8 11 3 10.8Q3.2 10.6 3.5 10.4Q3.9 10.3 4.2 10.3Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
