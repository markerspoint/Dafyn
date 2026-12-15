<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 3.95v16.1M2.88 6.9 5.83 3.95 8.78 6.9M2.88 17.1l2.95 2.95L8.78 17.1'/><path d='M12 5.56H21.12M12 12H21.12M12 18.44H21.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.25 6.25 4.25 9 7.25z'/><path d='M3.5 16.75 6.25 19.75 9 16.75z'/><path d='M6.25 6v12' fill='none' stroke-width='3'/><rect x='12' y='5.25' width='8.5' height='1.5' rx='0.75'/><rect x='12' y='11.25' width='8.5' height='1.5' rx='0.75'/><rect x='12' y='17.25' width='8.5' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 6.9 5.83 3.68 8.78 6.9z'/><path d='M2.88 17.1 5.83 20.32 8.78 17.1z'/><path d='M5.83 5.56v12.88' fill='none' stroke-width='3'/><rect x='12' y='4.75' width='9.12' height='1.61' rx='0.81'/><rect x='12' y='11.19' width='9.12' height='1.61' rx='0.81'/><rect x='12' y='17.64' width='9.12' height='1.61' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 3.95v16.1M2.88 6.9 5.83 3.95 8.78 6.9M2.88 17.1l2.95 2.95L8.78 17.1'/><path d='M12 5.56H21.12M12 12H21.12M12 18.44H21.12'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.25 6.25 4.25 9 7.25z'/><path d='M3.5 16.75 6.25 19.75 9 16.75z'/><path d='M6.25 6v12' fill='none' stroke-width='3'/><rect x='12' y='5.25' width='8.5' height='1.5' rx='0.75'/><rect x='12' y='11.25' width='8.5' height='1.5' rx='0.75'/><rect x='12' y='17.25' width='8.5' height='1.5' rx='0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
