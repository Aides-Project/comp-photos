# Developing Photos

1. Read README.md, CHANGELOG.md, component/component.json and the active entries. Follow the pinned tools' Apple host contract, schemas and SDK. Keep both reusable workflows on the same reviewed full revision.
2. Only the View may invoke Apple operations. Match apple.photos routes and effects exactly. Require independent host approvals and versioned references. Never add raw paths, asset identifiers, original metadata, external model calls or automatic reads. Never reuse a grant for another package.
3. Work with synthetic fixtures only. Keep development files and test images outside component/. Update the version and changelog for each release. Run all README checks and review inspect output and the verified archive.
4. Test on an isolated host with an authorized test library. Cover cancelled selection, add-only import, offline and oversized images, expired references, changed permissions, separate destinations and interrupted writes. Stop on an uncertain receipt. Preserve independent copies after revocation.
5. Keep English complete and Simplified Chinese current. Test the native page in normal, empty, denied and error states, including a partial translation. Changing language must never trigger an operation.
6. Obtain explicit authorization for external publication. Confirm the signed catalog entry and digest independently. Never commit credentials, generated archives, private data or signing keys.
