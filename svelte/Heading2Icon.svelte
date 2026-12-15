<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 5.12v13.75M11.35 5.12v13.75M2.88 12h8.46'/><path d='M15.57 9.09a2.75 2.75 0 0 1 5.5 0.11c0 1.01 -0.53 1.85 -1.32 2.64L15.57 18.88h5.55'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.59v12.81M11.39 5.59v12.81M3.5 12h7.88' fill='none' stroke-width='3'/><path d='M15.33 9.29a2.56 2.56 0 0 1 5.12 0.1c0 0.94 -0.49 1.72 -1.23 2.46L15.33 18.41h5.17' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 5.12v13.75M11.35 5.12v13.75M2.88 12h8.46' fill='none' stroke-width='3'/><path d='M15.57 9.09a2.75 2.75 0 0 1 5.5 0.11c0 1.01 -0.53 1.85 -1.32 2.64L15.57 18.88h5.55' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 5.12v13.75M11.35 5.12v13.75M2.88 12h8.46'/><path d='M15.57 9.09a2.75 2.75 0 0 1 5.5 0.11c0 1.01 -0.53 1.85 -1.32 2.64L15.57 18.88h5.55'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.59v12.81M11.39 5.59v12.81M3.5 12h7.88' fill='none' stroke-width='3'/><path d='M15.33 9.29a2.56 2.56 0 0 1 5.12 0.1c0 0.94 -0.49 1.72 -1.23 2.46L15.33 18.41h5.17' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.59v12.81M11.39 5.59v12.81M3.5 12h7.88' fill='none' stroke-width='3'/><path d='M15.33 9.29a2.56 2.56 0 0 1 5.12 0.1c0 0.94 -0.49 1.72 -1.23 2.46L15.33 18.41h5.17' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
