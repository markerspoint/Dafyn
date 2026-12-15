<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.95' width='17' height='3.13' rx='1.57'/><path d='M4.39 7.08H9.54C9.54 11.11 8.2 14.46 4.39 16.03z'/><path d='M19.61 7.08H14.46C14.46 11.11 15.8 14.46 19.61 16.03z'/><rect x='3.5' y='17.82' width='17' height='2.24' rx='1.12'/><ellipse cx='10.88' cy='14.24' rx='2.01' ry='1.57' transform='rotate(-20 10.88 14.24)'/><path d='M12.67 13.79V8.87l1.79 1.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.95' width='17' height='3.13' rx='1.57'/><path d='M4.39 7.08H9.54C9.54 11.11 8.2 14.46 4.39 16.03z'/><path d='M19.61 7.08H14.46C14.46 11.11 15.8 14.46 19.61 16.03z'/><rect x='3.5' y='17.82' width='17' height='2.24' rx='1.12'/><ellipse cx='10.88' cy='14.24' rx='2.01' ry='1.57' transform='rotate(-20 10.88 14.24)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.67 13.79V8.87l1.79 1.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.95' width='17' height='3.13' rx='1.57'/><path d='M4.39 7.08H9.54C9.54 11.11 8.2 14.46 4.39 16.03z'/><path d='M19.61 7.08H14.46C14.46 11.11 15.8 14.46 19.61 16.03z'/><rect x='3.5' y='17.82' width='17' height='2.24' rx='1.12'/><ellipse cx='10.88' cy='14.24' rx='2.01' ry='1.57' transform='rotate(-20 10.88 14.24)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.95' width='17' height='3.13' rx='1.57'/><path d='M4.39 7.08H9.54C9.54 11.11 8.2 14.46 4.39 16.03z'/><path d='M19.61 7.08H14.46C14.46 11.11 15.8 14.46 19.61 16.03z'/><rect x='3.5' y='17.82' width='17' height='2.24' rx='1.12'/><ellipse cx='10.88' cy='14.24' rx='2.01' ry='1.57' transform='rotate(-20 10.88 14.24)'/><path d='M12.67 13.79V8.87l1.79 1.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
