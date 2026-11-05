# Project rules
- Shared client-logo data lives in one module consumed by home and contact, so supplied identities remain consistent.
- Route-level scroll handling resets ordinary page navigation and resolves explicit hash targets, so page changes never inherit the previous page's scroll position.
- Printing and design showcases belong to Printing & Design rather than the homepage, keeping the home focused on company overview and distribution.
- Client-supplied route photo data lives in one appendable module displayed by the Distribution photo gallery; neutral route numbers avoid inventing locations or delivery statistics.
- Non-home pages are lazy-loaded and bundled images are kept as small WebP/JPEG files, because the client flagged slow loading; route scroll handling waits for hash targets on lazily loaded pages.
- Moving logo loops load their small images eagerly so intrinsic widths are stable before the loop is measured; route maps remain lazy inside their own scroll container.
- Quote and design size galleries use the same one-example-per-business selector from shared design samples, keeping supplied source assets intact.
