# Amer Karim - Solids Geometry

The solids chapter as a working page: the volume and the surface area of the cube, the cuboid, the cylinder,
the cone, the sphere, the square pyramid and the triangular prism, with the slant height shown where it is
needed and the formulas printed beside each solid.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Each solid with its own inputs**: the page asks only for the dimensions that solid needs.
- **Volume and surface area** from the course formulas, with the cone's and the pyramid's slant height
  computed from the radius or base side and the height rather than typed in.
- **The prism's surface is not guessed**: it needs the perimeter of the base, so the page says so instead of
  returning a wrong number.
- **The formula table** beside the calculator, so the answer comes with the rule it used.
- Refusals: an unknown solid, a zero or missing dimension and text that is not a number all raise a clear
  message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the solids, the volumes and the surface areas, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/solids.test.mjs` - the suite.

## License

MIT, Amer Karim.