# 照片

## 概览 {#overview}

在选定的 Mac 上找到一张静态图片，为文档或演示文稿准备 JPEG 副本。你可以只选一张图片，无须开放整个图库。所有操作都由你在“照片”视图中发起。组件不会在后台读取图片，也不接受脚本或智能体调用。

## 功能 {#features}

- 从“照片”或本地文件中选择一张静态图片。
- 按日期浏览一个普通相簿。按 UTC 计算，含起止日期在内最多 366 天。每页列出最多 20 张照片，浏览列表时不会获取预览图。
- 单独请求小尺寸 JPEG 预览，或让 Apple Vision 在所选 Mac 上建议最多五个标签。标签可能不准确。识别失败时不会改用云端模型。
- 新建空相簿、把照片添加到另一相簿，或从当前相簿移除照片。移除后照片仍在图库里。
- 将 JPEG 副本导入“照片”或保存到文件夹。副本可能缩小，且不含位置等原始元数据。

## 使用入门 {#getting-started}

1. 安装后，将“照片”添加到一个领域。在“Mac 照片”中选择一台 Mac，允许选图和预览。
2. 在该领域的聊天中点“+”→“打开组件…”，在“照片”卡片上点“在组件中打开”。此时只打开视图，不会读取图库，也不会将缩略图传入聊天。
3. 点击“从‘照片’中选择”或“选择本地图片”，在目标 Mac 的选择器里选择一张静态图片。
4. 点击“预览”。重新选图会替换当前选择。

选择最长有效五分钟。如果取消选图、连接中断或权限改变，请检查目标 Mac 并重新选择。图片过大时可以换一张较小的本地图片。如果写入中断，请先检查“照片”或目标文件夹，再决定是否重试。

## 示例 {#examples}

### 查找二月拍摄的照片

选择已授权的相簿，将“开始日期（UTC）”设为 2026 年 2 月 1 日，“结束日期（UTC）”设为 2 月 28 日。点击“浏览相簿”，选中一行再点击“预览”。如果照片仅在 iCloud 中，请先在所选 Mac 的“照片”中下载。

### 在 Keynote 中使用照片

1. 选择一张照片，有权限时先预览。选定已授权的输出文件夹，输入新文件名，例如 `Slide.jpg`，再点击“保存 JPEG 副本”。
2. 在“演示文稿”组件中单独授权 Keynote，选择刚保存的 JPEG、一份可信的演示文稿和输出文件夹。检查目标幻灯片，填写位置和大小，批准将图片插入演示文稿的新副本。
3. 打开保存的副本核对幻灯片。任一步取消都会停止后续交接。撤销照片权限不会删除已经保存的副本。相簿权限不会随文件转交。

## 使用要求 {#requirements}

需要 Aides 0.8.3 或更高版本，客户端和工作区服务器都需支持 Apple 宿主能力 v1。你需要能在所选 Mac 上处理系统提示。本地文件须已保存在该 Mac 上。从“照片”中选择图片时，可能需要联网从 iCloud 下载。Keynote 示例还需要 Keynote 和“演示文稿”组件。

## 权限与数据 {#permissions}

请只允许所需的操作。打开视图或切换语言不会发起请求。Aides 负责操作审批，并在所选 Mac 上处理系统授权。

- **选择和浏览。** 选图（`pick`）只打开单项选择器，无须图库访问权限。浏览（`list`）需要所选相簿的访问权限。
- **预览和识别。** 先选图或从列表选择一项，才能读取（`get`）。要使用“在 Mac 上识别”，还需单独允许本地 Vision 识别。
- **导入。** 通过选图和导入（`pick`、`import`）新增一张 JPEG，可能产生重复照片。只有添加权限时，Aides 只能确认已提交，无法回读新照片。
- **管理相簿。** 需要“照片”访问权限。新建相簿（`createalbum`）后需单独选择才能访问。对从列表选中的照片，添加到另一相簿（`addtoalbum`）需单独授权目标相簿，原相簿中的照片仍会保留。从相簿移除（`removefromalbum`）只影响来源相簿。
- **导出。** 选图或从列表选择后，保存副本（`export`）需授权目标文件夹并提供以 `.jpg` 结尾的新文件名。不能替换已有文件。

图库更改可能通过 iCloud 同步。本机核验无法确认云端同步结果。图片画面本身仍可能包含敏感信息。保存前请检查谁能访问目标文件夹，尤其是共享或同步的文件夹。

## 开发 {#development}

使用 Node.js 24.12 或更高版本。当前开发版需要支持 `chatSummary:1` 的工具。在两条工作流都固定到已审核的兼容版本前，将兼容的本地工具放在 `.aides-tools`，跳过前两条命令。在仓库根目录执行以下命令。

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

合成用例只检查数据结构与调用方。请在一次性调试工作区测试安装和卸载。正式安装须通过官方签名目录。

使用兼容的调试版服务器和运行器，将 `AIDES_DEBUG_SERVER` 设为服务器可执行文件的绝对路径。运行以下命令即可检查能力协商和卸载，无须请求系统权限。

~~~sh
node .aides-tools/cli/isolated.mts dist/photos-1.1.0.zip
~~~

在一次性测试领域只允许选图，从聊天打开“照片”。检查选择器在点击后才启动，相簿浏览仍不可用。关闭视图再打开聊天，确认没有选图记录或预览。移除绑定后确认入口消失。

在独立测试 Mac 上用合成图片测试取消选图、关闭 Vision、相簿翻页、仅存于 iCloud 的占位项和撤权。确认视图清除旧预览，JPEG 中没有原始 GPS 标签。取消目标操作后，在“演示文稿”中重新明确选择导出的 JPEG，测试一次新的交接。禁止使用个人图库测试。

## 参与贡献 {#contributing}

请阅读[开发清单](AGENTS.md)和[贡献指南](CONTRIBUTING.md)。使用合成用例，在[更新日志](CHANGELOG.zh-Hans.md)中记录权限和兼容性的变化。打标签前，将对应的未发布说明移到匹配的版本标题下。

## 许可 {#license}

采用 [MIT 许可证](LICENSE)。复制时请保留版权及许可声明。
