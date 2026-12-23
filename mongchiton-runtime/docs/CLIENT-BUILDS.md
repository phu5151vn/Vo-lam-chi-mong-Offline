# Client builds

The server can serve more than one mirrored build of the client. `CLIENT_BUILD` picks it. Two are mirrored:

- **`29ee050459b0`**, the default (`DEFAULT_BUILD`) since 2026-12-23. It has the panels Hồn Hoàn, Lục Long, Kim Phụng
  Điêu, Thiên Phú, Đổi phái, Vạn Bảo, Hiệu ứng bay, 12 Con Giáp, Tu Hành, Hoàng Đạo, Bàn Quay, Vương Giả and fourteen
  more Công pháp pages. What it adds to the protocol is in [BUILD-29ee050459b0.md](BUILD-29ee050459b0.md).
- **`7c1bebf98598`**, the first mirrored build (`BASE_BUILD`). This goes back to it:

```sh
CLIENT_BUILD=7c1bebf98598 npm start
```

On the base build the newer panels stay closed, their goods are neither sold nor dropped, and packets keep the shorter
bodies. What a character earned in them stays saved. The modules of `newer-systems.cjs` and the Lục Long pieces give no
stats there; Hồn Hoàn and Thiên Phú are not guarded and still do.

An id that is not in `client/cdn-mct.tepaylink.vn/h5/v/` stops the start with a message that names the
mirrored ones.

## Where the id is used

`server/src/client-build.cjs` is the only place that holds it. The server, the serve-time patches, mobtalk and
the scripts below read it from there, so a script run without `CLIENT_BUILD` works on `29ee050459b0`. To check or
regenerate the base build's files, set `CLIENT_BUILD=7c1bebf98598`.

Gameplay code asks `NEWER` (any build but the base one). The panels only the newer client has are registered in
`server/src/gameplay/newer-systems.cjs`, or guard themselves with `NEWER`.

The three entry pages in `client/h5.mongchiton.vn/` and the unsuffixed data folders are the ones of the base build. For
another build `page()` rewrites them when they are served: the id, and the list of preloaded chunks, which it derives from
the static imports of that build's `src/main.js`. The files on disk stay as they are.

## Adding a build

Run each step with `CLIENT_BUILD=<id>`:

1. `node server/scripts/fetch-assets.cjs --bootstrap --only=code,data` follows the code from its entry scripts
   and downloads it with the data tables. Then run it without `--bootstrap` for the other categories.
2. `npm run client:readable` writes `client-readable/v/<id>/` with its own `manifest.json`.
3. `npm run client:verify` proves that copy equal to the mirror.
4. Add a list to `PATCHES_BY_BUILD` in `server/src/client-patches.cjs`. Chunk names and minified variable names
   change in every build, so each anchor has to be found again; it must occur exactly once.
5. `node server/scripts/scan-client-ops.cjs --build=<id>` lists the packets this client can send that no server
   module answers.
6. Compare the packet readers with the base build, see the next section.
7. Play it with `CDN_MISS_LOG=<file>`, then `fetch-assets.cjs --from-misses` with the same variable. Image names
   put together at run time are only found this way.

`resolved-data/cdn-absent.json` is shared by all builds. A fetch for a second build rewrites it.

## Bodies that differ in 29ee050459b0

Found by comparing the packet readers and writers of both readable trees. Every other difference found is an
optional tail that the client reads only when bytes are left.

| Packet | Change |
|---|---|
| S 795 WeaponFeatures | a fourth `u8` (Ngũ Hành). Without it the client drops the packet and hides the Binh khí tabs. |
| S 1177 feast view | a last `u8` (system feast). |
| S 1990 power detail | `i32` × 2 after the library field, `i32` × 7 after Dịch Cân Kinh. |
| C 1342 mount growth | one more `u8` on tab 7, so 8 bytes instead of 7. |

The comparison follows readers that are registered with a constant id. Packets dispatched through a table
inside a handler were checked by the shape of their decoder functions only.

## The scanner

`scan-client-ops.cjs` parses the client with acorn and resolves the id of each `send` through constants, enum
objects, imports and local wrappers. On the server side it reads the `id` comparisons inside packet handlers.
A row marked "size only" has an entry in the codec's size tables but no handler. Call sites with a computed id
are listed as unresolved and need a look by hand. A listed packet is not always a missing feature: many belong
to panels this server never opens.

Tests: `server/tests/client-build.test.cjs`.
