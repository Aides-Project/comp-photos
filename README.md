# Photos

This Aides component uses the selected Mac to choose a single still or browse a specific album by date. The host handles system access, user approval and file selection. It requires Aides 0.8.1 or later and Apple host v1 on both client and server. There are no background reads, scripts or agent actions.

## Choose the smallest scope

Add Photos to an Area, select a Mac, then choose only the actions you need. The system picker and any required permissions appear on that Mac. Opening the View or changing the component language issues no request.

| Goal | Choose these actions | What to expect |
|---|---|---|
| Choose a single still | `pick` | Start with **Choose from Photos** or choose a local image file. The system picker may download your choice from iCloud. You can use this flow without granting library access. |
| Browse by date | `list` | Choose one ordinary album and a UTC date range of up to 366 days. Each page returns up to 20 items. Select a row to work with that photo. |
| Preview or classify | `get` plus `pick` or `list` | Request a small JPEG preview. Enable local Vision classification separately when granting access. Suggested labels may be inaccurate. There is no cloud model fallback. |
| Import a picked image | `pick`, `import` | Adds a new JPEG copy. Picking an existing photo can produce a duplicate. Add-only access reports submission without reading back the new item. |
| Create an empty album | `createalbum` | Select the new album separately before browsing it. |
| Organize the selected album | `list` with `addtoalbum` or `removefromalbum` | Add the selected photo to a separately approved album, or remove it from the source album. Both actions keep the photo in the library. |
| Export one image | `export` plus `pick` or `list` | Select an output folder and enter a fresh filename ending in .jpg. Existing files cannot be replaced. |

Album operations require Photos access. Library changes may sync via iCloud. Local verification never proves cloud sync. Import and export create a still JPEG, resized when necessary, with original metadata such as location removed. Visible content may still be sensitive. Protect the destination folder, especially if it syncs or is shared.

### Use a photo in Keynote

1. Choose one photo. Preview it if permitted, then save a JPEG copy to an approved folder.
2. In Presentations, authorize Keynote separately and select only that JPEG, your trusted presentation and an output folder. Inspect the destination slide, enter the position and size, and approve inserting the image into a new presentation copy.
3. Open the saved copy and check the slide. Cancelling either step stops the handoff. Revoking Photos access cannot erase a copy you already saved. The destination never receives the album grant.

### Recovery

Selections expire within five minutes. If the picker is cancelled, the device disconnects or access changes, check the Mac and select again. For cloud-only items, download in Photos first. If the image exceeds the host limit, use a smaller local still. Check Photos or the destination folder after an interrupted change before issuing a new request.

## Development

Use Node.js 24.12 or later. Run these commands in the repository root. Both workflows use the same reviewed tools commit.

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
node .aides-tools/cli/isolated.mts dist/photos-1.0.0.zip
~~~

On a separate test Mac with synthetic stills, try picker cancellation, disabled Vision access, album paging, an iCloud placeholder and a revoked grant. Check that the page clears the old preview. Verify the JPEG has no original GPS tags. Cancel the destination operation, then explicitly select the exported JPEG in Presentations to test a fresh handoff. Never use a personal library for testing.
