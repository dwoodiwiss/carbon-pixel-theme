# Icon contact sheets

Phone-friendly sheets that show a batch of hand-drawn pixel icons at every level, rendered with the real
Carbon and pixel stylesheets. The Off section shows Carbon's own drawing for comparison.

```sh
npx vite build -c vite.sheets.config.ts   # writes sheets-dist/
npx vite preview -c vite.sheets.config.ts # then open /core-actions.html
```

Devices, cloud and dev sheet:

```sh
npx vite build -c vite.sheets-devices.config.ts   # writes sheets-dist/devices-cloud-dev/
```
