# Photos

This Aides component uses the selected Mac to choose a single still or browse a specific album by date. The host handles system access, user approval and file selection. It requires Aides 0.8.1 or later and Apple host v1 on both client and server. There are no background reads, scripts or agent actions.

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
