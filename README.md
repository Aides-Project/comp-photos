# Photos

## Overview

Photos helps you find a still image on a selected Mac and prepare a JPEG copy for a document or presentation. You can choose one image without granting access to the rest of your library. Mac Photos stays in the native View. You can also connect a self-hosted Immich account to work in one authorized album. These sources have separate permissions and do not mirror each other.

## Features

- Choose one still from Apple Photos or a local image file.
- Browse one ordinary album by date. Both UTC dates count toward the 366-day limit. Each page lists up to 20 photos without fetching previews.
- Request a small JPEG preview or ask Apple Vision to suggest up to five labels on the selected Mac. Labels can be inaccurate. There is no cloud model fallback.
- Create an empty album, add a photo to another album or remove it from the current album. Removing it from an album keeps it in the library.
- Import a JPEG copy into Photos or save one to a folder. Copies may be resized and omit original metadata such as location.

- In **Immich album**, filter visible timeline stills by UTC date and an optional Immich tag UUID. View thumbnails on demand. Create a private album, add a photo to a second approved album or remove only the current membership.
- In **Immich copies**, review a local file before upload or save a new JPEG in a separately approved output folder. Neither operation changes the original.

## Getting started

1. After installing Photos, add it to an Area. Under **Mac Photos**, select a Mac and allow the picker and preview actions.
2. In an Area chat, choose **+** → **Open a component…** and click **Open in component** on Photos. This opens the View without reading your library or adding thumbnails to the chat.
3. Click **Choose from Photos** or **Choose a local image**. Select a single still in the picker on that Mac.
4. Click **Preview**. Choosing another image replaces the selection.

Selections expire within five minutes. If you cancel the picker, lose the connection or change permissions, check the Mac and select again. For an oversized image, try a smaller local still. After an interrupted change, check Photos or the destination folder before retrying.

### Connect Immich separately

1. Have the instance owner confirm its HTTPS root and your user UUID from the authenticated `/api/users/me` response. In Immich user settings [create a dedicated API key with limited permissions](https://docs.immich.app/features/command-line-interface/#obtain-the-api-key). Enter the secret only in the Aides account form.
2. Under Settings → Accounts, connect Immich with the HTTPS root (include a tenant prefix if needed, omit `/api`). Allow private network access only for your chosen private instance. Check the certificate and the address as seen by the workspace server.
3. In Area Settings choose this account. Enter `userUUID/albumUUID` or `userUUID/albumUUID/destinationAlbumUUID` with distinct lowercase UUIDs from your user record and the Immich album URLs. Choose the active actions and, for file transfers, the execution device and its file or folder grants. Do not reuse a Mac Photos grant. Open **Immich album** and check the source and IDs.
4. To switch albums or instances, change the binding, reselect any local grants and reload. Opening the Immich page reads a bounded page of metadata. The copies page also lists the selected local source when authorized. Shared albums are read-only.

## Examples

### Find a photo from February

Select an authorized album. Set **From (UTC)** to February 1, 2026 and **To (UTC)** to February 28, 2026. Click **Browse album**, select a row and click **Preview**. For a photo stored only in iCloud, download it in Photos on the selected Mac first.

### Use a photo in Keynote

1. Choose one photo. Preview it if permitted, then select an approved output folder, enter a new name such as `Slide.jpg` and click **Save JPEG copy**.
2. In Presentations, authorize Keynote separately and select only that JPEG, your trusted presentation and an output folder. Inspect the destination slide, enter the position and size, and approve inserting the image into a new presentation copy.
3. Open the saved copy and check the slide. Cancelling either step stops the handoff. Revoking Photos access cannot erase a copy you already saved. The destination never receives the album grant.

### Check dates and save a copy from Immich

Enter `2026-02-01` through `2026-02-28` in **Immich album**. Set page 1 and enter a tag UUID from Immich if available. Each page holds up to 12 stills. Follow the next page number until zero. Use **View thumbnail**, then open **Immich copies** and reselect the same row and date. Enter a new filename such as `Winter.jpg`, review the destination and approve. Check the saved copy before continuing. A selection expires after five minutes or on an authorization change.

For “Which days in February 2026 have photos?”, explicitly select the private album connector, permit local model use and approve the one-turn date lookup. It returns UTC days only. For a shared album or an unavailable model, use the native page.

## Requirements

Use Aides 0.8.6 or later with Apple host v1 on both client and server. You need access to the selected Mac for system prompts. Local files must already be on that Mac. The Photos picker may need an internet connection to download a photo from iCloud. The Keynote example also requires Keynote and the Presentations component.

The candidate also requires ecosystemServices 2 and file/service v1. Immich must be a [compatible server](https://api.immich.app/) in the 2.x series from 2.6 or the 3.x series, with a trusted certificate. Unsupported versions, redirects and expired keys stop access. Hosting, network and storage costs depend on your provider. No hosted account is included. There is no automatic import or offline mirror.

## Permissions

Allow only the actions you need. Opening the Mac Photos View issues no library request. The host handles approvals and system permissions on the selected Mac.

- **Choose** (`pick`) opens a single-item picker without requiring library access. **Browse** (`list`) needs Photos access to the selected album.
- **Preview or classify** (`get`) requires a selection from `pick` or `list`. Enable local Vision classification separately to use **Classify on Mac**.
- **Import** (`pick` and `import`) adds a new JPEG and can create duplicates. With add-only access, the host reports submission without reading back the new item.
- **Manage albums** requires Photos access. Select an album separately after creating it with `createalbum`. For a photo selected through `list`, `addtoalbum` needs a separately approved destination and keeps the original membership. `removefromalbum` affects only the source album.
- **Export** (`export` with `pick` or `list`) needs an approved folder and a fresh filename ending in `.jpg`. Existing files cannot be replaced.

Library changes may sync through iCloud. Local verification cannot confirm cloud sync. Visible content may still be sensitive, so check who has access to the destination folder, especially if it syncs or is shared.

### Immich permissions and recovery

- Grant `user.read`, `album.read` and `asset.read` for identity and metadata. Add only the actions needed. Preview uses `asset.view`, saving requires both Display and Storage consent plus `asset.download`, upload uses `asset.upload`, and creating an album uses `album.create`. Add and remove require `albumAsset.create` and `albumAsset.delete` respectively. Never grant asset deletion for this workflow.
- The host binds the user and album IDs and limits new album access to verification until separately granted. Add and remove require private albums and an owned image. Check the displayed destination, date and selection before approval. Immich offers no atomic revision guard for these membership changes. Refresh after a rename, conflict or expiry. After an unknown result, verify in Immich or the destination folder before retrying.
- For upload, authorize a source, select **Check selected file and SHA-256** and review the digest. The JPEG goes to the account timeline, outside the album. Duplicates are reported separately. Single-frame JPEG, PNG, HEIC and WebP input is limited to 16 MiB, 12,000 pixels per side and 48 megapixels. Output is a fresh JPEG up to 3,840 pixels per side and 8 MiB. Original names and metadata are omitted on upload. Contents remain sensitive.
- The optional `metadata.model` scope and explicit local model permission cover dates in a private album only. Photos, thumbnails, faces, EXIF, locations and file identifiers stay out of Chat. No cloud model, background job, indexing or dashboard preview is enabled.
- Upgrading preserves the original ID, Apple permissions and disabled actions. Enable Immich separately. Disconnect in Accounts and revoke the dedicated key in Immich. Reload after reconnection. Already saved copies persist. For a rollback use the previous verified Photos package and the pre-upgrade workspace backup, preserving independent files.

## Development

Use Node.js 24.12 or later and a components checkout supporting both ecosystemServices 2 and the `connectors/` directory. Before publishing, verify that the [pinned tools](.github/workflows/check.yml) support both. Set `AIDES_COMPONENT_CLI` to the absolute path of `cli/index.mts` in that checkout.

~~~sh
export AIDES_COMPONENT_CLI="${AIDES_COMPONENT_CLI:?Set the absolute path to the workflow CLI}"
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node "$AIDES_COMPONENT_CLI" test component test/fixtures/immich.json
node "$AIDES_COMPONENT_CLI" publication check
node --test 'test/**/*.test.{js,mjs,cjs,ts,mts,cts}'
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
unzip -t dist/*.zip
~~~

The synthetic cases only validate shapes and callers. Test installation and removal in a disposable development workspace. Production installation requires the official signed catalog.

With a compatible debug server and runner, set AIDES_DEBUG_SERVER to the absolute executable path and run the following command to verify capability negotiation and removal without requesting system permissions.

~~~sh
node "$(dirname "$AIDES_COMPONENT_CLI")/isolated.mts" dist/photos-1.2.0.zip
~~~

In a disposable Area, open Photos from chat with only the picker enabled. Check that the picker waits for a click and that album browsing stays unavailable. Close the View and reopen chat. Verify that no selection or preview appears. Remove the binding and verify that the shortcut disappears.

On a separate test Mac with synthetic stills, try picker cancellation, disabled Vision access, album paging, an iCloud placeholder and a revoked grant. Check that the page clears the old preview. Verify the JPEG has no original GPS tags. Cancel the destination operation, then explicitly select the exported JPEG in Presentations to test a fresh handoff. Never use a personal library for testing.

## Contributing

Follow the [development checklist](AGENTS.md) and [contribution guide](CONTRIBUTING.md). Use synthetic fixtures and document any permission or compatibility changes in the [changelog](CHANGELOG.md). Before tagging a release, move its notes from Unreleased to the matching version heading.

## License

[MIT](LICENSE). Keep the copyright and permission notice in copies.
