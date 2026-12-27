# Changelog

## Unreleased

### Changed

- Mac Photos and Immich now use the `connectors/` directory. This package requires Aides 0.8.6 or later. Permissions stay the same.

## 1.2.0

### Added

- Connect an optional self-hosted Immich account and browse one authorized album by date and tag. View a thumbnail on demand, manage private album membership and transfer new JPEG copies.
- Allow a separately approved local model to check dates in a private album.

### Changed

- Requires Aides 0.8.3 with ecosystemServices 2. Existing Mac Photos actions remain View-only.

## 1.1.0

### Added

- Open Photos from an Area chat. Choose a single image in the View without granting library access. Thumbnails and selections stay out of chat.

### Changed

- Requires Aides 0.8.3 or later. Album browsing still requires separate permission.

## 1.0.0

### Added

- Choose a single still image without opening the rest of the library, or browse one authorized album by date.
- Preview an image or request suggested labels from Apple Vision on the selected Mac. Both actions are available in English and Simplified Chinese.
- Create albums, add photos to another album or remove them from the current one without deleting the originals. Library changes may sync through iCloud.
- Import or save a JPEG copy without the original metadata. Saving to a folder requires separate access and a new filename.
