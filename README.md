# Photos

## Overview

Photos helps you find a still image on a selected Mac and prepare a JPEG copy for a document or presentation. You can choose one image without granting access to the rest of your library. All actions start in the Photos View. There are no background reads, scripts or agent actions.

## Features

- Choose one still from Apple Photos or a local image file.
- Browse one ordinary album by date. Both UTC dates count toward the 366-day limit. Each page lists up to 20 photos without fetching previews.
- Request a small JPEG preview or ask Apple Vision to suggest up to five labels on the selected Mac. Labels can be inaccurate. There is no cloud model fallback.
- Create an empty album, add a photo to another album or remove it from the current album. Removing it from an album keeps it in the library.
- Import a JPEG copy into Photos or save one to a folder. Copies may be resized and omit original metadata such as location.

## Getting started

1. After installing Photos, add it to an Area. Under **Mac Photos**, select a Mac and allow the picker and preview actions.
2. In an Area chat, choose **+** → **Open a component…** and click **Open in component** on Photos. This opens the View without reading your library or adding thumbnails to the chat.
3. Click **Choose from Photos** or **Choose a local image**. Select a single still in the picker on that Mac.
4. Click **Preview**. Choosing another image replaces the selection.

Selections expire within five minutes. If you cancel the picker, lose the connection or change permissions, check the Mac and select again. For an oversized image, try a smaller local still. After an interrupted change, check Photos or the destination folder before retrying.

## Examples

### Find a photo from February

Select an authorized album. Set **From (UTC)** to February 1, 2026 and **To (UTC)** to February 28, 2026. Click **Browse album**, select a row and click **Preview**. For a photo stored only in iCloud, download it in Photos on the selected Mac first.

### Use a photo in Keynote

1. Choose one photo. Preview it if permitted, then select an approved output folder, enter a new name such as `Slide.jpg` and click **Save JPEG copy**.
2. In Presentations, authorize Keynote separately and select only that JPEG, your trusted presentation and an output folder. Inspect the destination slide, enter the position and size, and approve inserting the image into a new presentation copy.
3. Open the saved copy and check the slide. Cancelling either step stops the handoff. Revoking Photos access cannot erase a copy you already saved. The destination never receives the album grant.

## Requirements

Use Aides 0.8.3 or later with Apple host v1 on both client and server. You need access to the selected Mac for system prompts. Local files must already be on that Mac. The Photos picker may need an internet connection to download a photo from iCloud. The Keynote example also requires Keynote and the Presentations component.

## Permissions

Allow only the actions you need. Opening the View or changing its language issues no request. The host handles approvals and system permissions on the selected Mac.

- **Choose** (`pick`) opens a single-item picker without requiring library access. **Browse** (`list`) needs Photos access to the selected album.
- **Preview or classify** (`get`) requires a selection from `pick` or `list`. Enable local Vision classification separately to use **Classify on Mac**.
- **Import** (`pick` and `import`) adds a new JPEG and can create duplicates. With add-only access, the host reports submission without reading back the new item.
- **Manage albums** requires Photos access. Select an album separately after creating it with `createalbum`. For a photo selected through `list`, `addtoalbum` needs a separately approved destination and keeps the original membership. `removefromalbum` affects only the source album.
- **Export** (`export` with `pick` or `list`) needs an approved folder and a fresh filename ending in `.jpg`. Existing files cannot be replaced.

Library changes may sync through iCloud. Local verification cannot confirm cloud sync. Visible content may still be sensitive, so check who has access to the destination folder, especially if it syncs or is shared.

## Development

Use Node.js 24.12 or later. Run these commands in the repository root. This checkout needs tools with `chatSummary:1` support. Until both workflows pin a reviewed revision with that capability, use a compatible local checkout in `.aides-tools` and skip the first two commands.

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
export AIDES_COMPONENT_CLI="$PWD/.aides-tools/cli/index.mts"
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test 'test/**/*.test.{js,mjs,cjs,ts,mts,cts}'
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
unzip -t dist/*.zip
~~~

The synthetic cases only validate shapes and callers. Test installation and removal in a disposable development workspace. Production installation requires the official signed catalog.

With a compatible debug server and runner, set AIDES_DEBUG_SERVER to the absolute executable path and run the following command to verify capability negotiation and removal without requesting system permissions.

~~~sh
node .aides-tools/cli/isolated.mts dist/photos-1.1.0.zip
~~~

In a disposable Area, open Photos from chat with only the picker enabled. Check that the picker waits for a click and that album browsing stays unavailable. Close the View and reopen chat. Verify that no selection or preview appears. Remove the binding and verify that the shortcut disappears.

On a separate test Mac with synthetic stills, try picker cancellation, disabled Vision access, album paging, an iCloud placeholder and a revoked grant. Check that the page clears the old preview. Verify the JPEG has no original GPS tags. Cancel the destination operation, then explicitly select the exported JPEG in Presentations to test a fresh handoff. Never use a personal library for testing.

## Contributing

Follow the [development checklist](AGENTS.md) and [contribution guide](CONTRIBUTING.md). Use synthetic fixtures and document any permission or compatibility changes in the [changelog](CHANGELOG.md). Before tagging a release, move its notes from Unreleased to the matching version heading.

## License

[MIT](LICENSE). Keep the copyright and permission notice in copies.
