<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 16.63Q20.86 17.13 20.15 17.64L16.44 20.29Q15.73 20.8 15.73 19.92L15.73 14.35Q15.73 13.47 16.44 13.98Z'/><path d='M3.5 6.87L5.7 6.87Q8.64 6.87 10.35 10.53L11.33 12.73Q13.28 17.13 15.73 17.13'/><path d='M20.15 7.37Q20.86 6.87 20.15 6.36L16.44 3.71Q15.73 3.2 15.73 4.08L15.73 9.65Q15.73 10.53 16.44 10.02Z'/><path d='M3.5 17.13L5.7 17.13Q8.64 17.13 10.35 13.47L11.33 11.27Q13.28 6.87 15.73 6.87'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 16.63Q20.86 17.13 20.15 17.64L16.44 20.29Q15.73 20.8 15.73 19.92L15.73 14.35Q15.73 13.47 16.44 13.98Z'/><path d='M20.15 7.37Q20.86 6.87 20.15 6.36L16.44 3.71Q15.73 3.2 15.73 4.08L15.73 9.65Q15.73 10.53 16.44 10.02Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.87L5.7 6.87Q8.64 6.87 10.35 10.53L11.33 12.73Q13.28 17.13 15.73 17.13'/><path d='M3.5 17.13L5.7 17.13Q8.64 17.13 10.35 13.47L11.33 11.27Q13.28 6.87 15.73 6.87'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.15 16.63Q20.86 17.13 20.15 17.64L16.44 20.29Q15.73 20.8 15.73 19.92L15.73 14.35Q15.73 13.47 16.44 13.98Z'/><path d='M20.15 7.37Q20.86 6.87 20.15 6.36L16.44 3.71Q15.73 3.2 15.73 4.08L15.73 9.65Q15.73 10.53 16.44 10.02Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 16.63Q20.86 17.13 20.15 17.64L16.44 20.29Q15.73 20.8 15.73 19.92L15.73 14.35Q15.73 13.47 16.44 13.98Z'/><path d='M3.5 6.87L5.7 6.87Q8.64 6.87 10.35 10.53L11.33 12.73Q13.28 17.13 15.73 17.13'/><path d='M20.15 7.37Q20.86 6.87 20.15 6.36L16.44 3.71Q15.73 3.2 15.73 4.08L15.73 9.65Q15.73 10.53 16.44 10.02Z'/><path d='M3.5 17.13L5.7 17.13Q8.64 17.13 10.35 13.47L11.33 11.27Q13.28 6.87 15.73 6.87'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
