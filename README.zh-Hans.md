# 照片

## 概览 {#overview}

在选定的 Mac 上找到一张静态图片，为文档或演示文稿准备 JPEG 副本。你可以只选一张图片，无须开放整个图库。Mac 照片操作仅供原生视图使用。还可以单独连接自托管的 Immich 账户，使用指定相册。两种来源分别授权，不自动同步。

## 功能 {#features}

- 从“照片”或本地文件中选择一张静态图片。
- 按日期浏览一个普通相簿。按 UTC 计算，含起止日期在内最多 366 天。每页列出最多 20 张照片，浏览列表时不会获取预览图。
- 单独请求小尺寸 JPEG 预览，或让 Apple Vision 在所选 Mac 上建议最多五个标签。标签可能不准确。识别失败时不会改用云端模型。
- 新建空相簿、把照片添加到另一相簿，或从当前相簿移除照片。移除后照片仍在图库里。
- 将 JPEG 副本导入“照片”或保存到文件夹。副本可能缩小，且不含位置等原始元数据。

- 在“Immich 相册”中按 UTC 日期、可选标签 UUID 筛选时间线中的静态照片，按需查看缩略图。可创建私人相册、将照片加入另一已授权相册或仅移出当前相册。
- 在“Immich 副本”中核对本地文件后上传，或另存新的 JPEG 到单独授权的目标文件夹。原件保持不变。

## 使用入门 {#getting-started}

1. 安装后，将“照片”添加到一个领域。在“Mac 照片”中选择一台 Mac，允许选图和预览。
2. 在该领域的聊天中点“+”→“打开组件…”，在“照片”卡片上点“在组件中打开”。此时只打开视图，不会读取图库，也不会将缩略图传入聊天。
3. 点击“从‘照片’中选择”或“选择本地图片”，在目标 Mac 的选择器里选择一张静态图片。
4. 点击“预览”。重新选图会替换当前选择。

选择最长有效五分钟。如果取消选图、连接中断或权限改变，请检查目标 Mac 并重新选择。图片过大时可以换一张较小的本地图片。如果写入中断，请先检查“照片”或目标文件夹，再决定是否重试。

### 单独连接 Immich

1. 请实例所有者核对 HTTPS 根地址，并从已认证的 `/api/users/me` 响应核对你的用户 UUID。在 Immich 用户设置中[创建最小权限的独立 API 密钥](https://docs.immich.app/features/command-line-interface/#obtain-the-api-key)，仅在 Aides 账户表单中输入。
2. 在设置的账户页连接 Immich，填写 HTTPS 根地址，可含租户前缀，末尾省略 `/api`。仅为指定内网实例允许私网访问。核对工作区服务器连接该地址所用的证书。
3. 在领域设置中选择此账户。填写 `用户 UUID/相册 UUID`，需要加入另一相册时末尾再加 `/目标相册 UUID`。请使用用户记录和 Immich 相册网址中的小写 UUID，各项不能相同。选择需要的操作，传输时另选执行设备及文件或目录，不复用 Mac 照片授权。打开“Immich 相册”核对来源与 ID。
4. 切换相册或实例后重新选择本地资源并刷新。打开 Immich 页面会读取一页元数据，副本页面还会列出已获授权的本地来源。共享相册只读。

## 示例 {#examples}

### 查找二月拍摄的照片

选择已授权的相簿，将“开始日期（UTC）”设为 2026 年 2 月 1 日，“结束日期（UTC）”设为 2 月 28 日。点击“浏览相簿”，选中一行再点击“预览”。如果照片仅在 iCloud 中，请先在所选 Mac 的“照片”中下载。

### 在 Keynote 中使用照片

1. 选择一张照片，有权限时先预览。选定已授权的输出文件夹，输入新文件名，例如 `Slide.jpg`，再点击“保存 JPEG 副本”。
2. 在“演示文稿”组件中单独授权 Keynote，选择刚保存的 JPEG、一份可信的演示文稿和输出文件夹。检查目标幻灯片，填写位置和大小，批准将图片插入演示文稿的新副本。
3. 打开保存的副本核对幻灯片。任一步取消都会停止后续交接。撤销照片权限不会删除已经保存的副本。相簿权限不会随文件转交。

### 浏览 Immich 并保存一份副本

在“Immich 相册”输入 `2026-02-01` 至 `2026-02-28`，从第 1 页开始，可选填 Immich 标签 UUID。每页最多 12 张，下一页为 0 时结束。点击“查看缩略图”，打开“Immich 副本”，核对相同日期与行，输入新文件名如 `Winter.jpg`，确认目标、批准并检查副本。选择在五分钟后或授权变化时失效。

要问“2026 年二月哪几天有照片”，请明确选择私人相册连接器、允许本地模型并逐次审批，仅返回 UTC 日期。共享相册或模型不可用时请在原生页面查看。

## 使用要求 {#requirements}

需要 Aides 0.8.6 或更高版本，客户端和工作区服务器都需支持 Apple 宿主能力 v1。你需要能在所选 Mac 上处理系统提示。本地文件须已保存在该 Mac 上。从“照片”中选择图片时，可能需要联网从 iCloud 下载。Keynote 示例还需要 Keynote 和“演示文稿”组件。

此候选版还要求 ecosystemServices 2、file 和 service v1。需要证书可信的 [Immich 服务](https://api.immich.app/)，支持 2.6 起的 2.x 或 3.x。版本不兼容、重定向和密钥失效均会中止访问。主机、流量和存储费用由服务商决定，不附带托管账户，不自动导入或建立离线镜像。

## 权限与数据 {#permissions}

请只允许所需的操作。打开 Mac 照片视图不会读取图库。Aides 负责操作审批，并在所选 Mac 上处理系统授权。

- **选择和浏览。** 选图（`pick`）只打开单项选择器，无须图库访问权限。浏览（`list`）需要所选相簿的访问权限。
- **预览和识别。** 先选图或从列表选择一项，才能读取（`get`）。要使用“在 Mac 上识别”，还需单独允许本地 Vision 识别。
- **导入。** 通过选图和导入（`pick`、`import`）新增一张 JPEG，可能产生重复照片。只有添加权限时，Aides 只能确认已提交，无法回读新照片。
- **管理相簿。** 需要“照片”访问权限。新建相簿（`createalbum`）后需单独选择才能访问。对从列表选中的照片，添加到另一相簿（`addtoalbum`）需单独授权目标相簿，原相簿中的照片仍会保留。从相簿移除（`removefromalbum`）只影响来源相簿。
- **导出。** 选图或从列表选择后，保存副本（`export`）需授权目标文件夹并提供以 `.jpg` 结尾的新文件名。不能替换已有文件。

图库更改可能通过 iCloud 同步。本机核验无法确认云端同步结果。图片画面本身仍可能包含敏感信息。保存前请检查谁能访问目标文件夹，尤其是共享或同步的文件夹。

### Immich 授权与恢复

- 用户和元数据核验需 `user.read`、`album.read`、`asset.read`。预览、另存、上传、新建相册分别按需添加 `asset.view`、`asset.download`、`asset.upload`、`album.create`。加入或移出分别需要 `albumAsset.create`、`albumAsset.delete`，无须删除原件的权限。另存副本还需同时允许展示和存储。
- 服务器按用户与相册 ID 限定范围。新建相册仅做回读核对，之后需单独授权。仅可调整自有照片在私人相册中的归属。审批前核对日期、所选照片和目标。Immich 不提供相册成员变更的原子版本条件。重命名、冲突或到期后请刷新。结果不明时先到 Immich 或输出目录核对，再决定是否重试。
- 上传前授权来源，点击“核对文件和 SHA-256”检查摘要。JPEG 会加入账户时间线，未加入相册。重复文件单独提示。支持单帧 JPEG、PNG、HEIC 与 WebP，输入最多 16 MiB、单边 12,000 像素且总计不超过 4,800 万像素。输出 JPEG 单边最多 3,840 像素、8 MiB。上传时去除原始名称和元数据，画面本身仍可能敏感。
- 可选的 `metadata.model` 和本地模型许可仅用于私人相册的日期。图片、缩略图、人脸、EXIF、位置和文件标识均不进入聊天。禁用云端模型、后台作业、索引和仪表板预览。
- 升级保留原 ID、Apple 授权和关闭项，Immich 须另行启用。在账户页断开连接并到 Immich 撤销专用密钥。重新连接后刷新。已保存的独立副本会保留。回退时请使用上一份已验证的照片组件和升级前的工作区备份，保留独立文件。

## 开发 {#development}

使用 Node.js 24.12 或更高版本和同时支持 ecosystemServices 2 与 `connectors/` 目录的组件工具，将 `AIDES_COMPONENT_CLI` 指向其中的 `cli/index.mts` 绝对路径。发布前请确认[工作流固定的工具提交](.github/workflows/check.yml)支持这两项要求。

~~~sh
export AIDES_COMPONENT_CLI="${AIDES_COMPONENT_CLI:?请设置工作流 CLI 的绝对路径}"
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

合成用例只检查数据结构与调用方。请在一次性调试工作区测试安装和卸载。正式安装须通过官方签名目录。

使用兼容的调试版服务器和运行器，将 `AIDES_DEBUG_SERVER` 设为服务器可执行文件的绝对路径。运行以下命令即可检查能力协商和卸载，无须请求系统权限。

~~~sh
node "$(dirname "$AIDES_COMPONENT_CLI")/isolated.mts" dist/photos-1.2.0.zip
~~~

在一次性测试领域只允许选图，从聊天打开“照片”。检查选择器在点击后才启动，相簿浏览仍不可用。关闭视图再打开聊天，确认没有选图记录或预览。移除绑定后确认入口消失。

在独立测试 Mac 上用合成图片测试取消选图、关闭 Vision、相簿翻页、仅存于 iCloud 的占位项和撤权。确认视图清除旧预览，JPEG 中没有原始 GPS 标签。取消目标操作后，在“演示文稿”中重新明确选择导出的 JPEG，测试一次新的交接。禁止使用个人图库测试。

## 参与贡献 {#contributing}

请阅读[开发清单](AGENTS.md)和[贡献指南](CONTRIBUTING.md)。使用合成用例，在[更新日志](CHANGELOG.zh-Hans.md)中记录权限和兼容性的变化。打标签前，将对应的未发布说明移到匹配的版本标题下。

## 许可 {#license}

采用 [MIT 许可证](LICENSE)。复制时请保留版权及许可声明。
