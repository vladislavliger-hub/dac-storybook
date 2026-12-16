// Image paths. Relative on purpose, so the build works under a sub path
// (GitHub Pages serves this Storybook from /dac-storybook/).
// Files live in public/img/<section>/, e.g. asset("hero/eye-tracking.jpg").
export const asset = (path) => `img/${path}`;
