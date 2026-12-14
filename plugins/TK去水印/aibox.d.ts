declare module '@aibox/sdk' {
  export type JsonPrimitive = string | number | boolean | null;
  export type JsonValue =
    | JsonPrimitive
    | JsonValue[]
    | { [key: string]: JsonValue };
  export type JsonObject = { [key: string]: JsonValue };

  export type UiTextStyle =
    | 'titleLarge'
    | 'titleMedium'
    | 'titleSmall'
    | 'bodyLarge'
    | 'bodyMedium'
    | 'bodySmall'
    | 'labelLarge'
    | 'labelMedium'
    | 'labelSmall';
  export type UiColor =
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'surface'
    | 'onSurface'
    | 'onSurfaceVariant'
    | 'error'
    | 'success';
  export type UiSpacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  export type UiRadius = 'none' | 'sm' | 'md' | 'lg' | 'card' | 'pill';
  export type UiAlignment =
    | 'start'
    | 'center'
    | 'end'
    | 'spaceBetween'
    | 'spaceAround'
    | 'spaceEvenly';
  export type UiCrossAlignment = 'start' | 'center' | 'end' | 'stretch';
  export type UiButtonVariant =
    | 'primary'
    | 'filled'
    | 'secondary'
    | 'tonal'
    | 'outlined'
    | 'text'
    | 'danger';
  export type UiAspectRatio = 'poster' | 'square' | 'wide' | number;

  export interface AiBoxEvent<
    TPayload extends JsonObject = JsonObject,
  > {
    name: string;
    payload?: TPayload;
  }

  export interface AiBoxNode<
    TProps extends JsonObject = JsonObject,
  > {
    type: UiComponentName;
    key: string;
    props?: TProps;
    children?: AiBoxNode[];
    /** Caller-owned content for a shared component's declared slots. */
    slots?: Record<string, AiBoxNode>;
  }

  export type UiComponentName =
    | 'screen'
    | 'scroll'
    | 'section'
    | 'row'
    | 'column'
    | 'wrap'
    | 'spacer'
    | 'divider'
    | 'text'
    | 'icon'
    | 'image'
    | 'badge'
    | 'card'
    | 'contentCollection'
    | 'contentCard'
    | 'contentTile'
    | 'musicTile'
    | 'musicCollection'
    | 'listTile'
    | 'statRow'
    | 'button'
    | 'iconButton'
    | 'chipGroup'
    | 'segmented'
    | 'textField'
    | 'switch'
    | 'progress'
    | 'loadingState'
    | 'emptyState'
    | 'errorState'
    | 'richText'
    | 'adaptiveGrid'
    | 'avatar'
    | 'imageCard'
    | 'tabs'
    | 'sourcePicker'
    | 'notice'
    | 'episodeGrid'
    | 'component';

  /** The optional `componentDependencies` map in manifest.json. */
  export type ComponentDependencies = Record<string, string>;

  export interface UiBaseInput {
    key: string;
    flex?: number;
  }

  export interface UiChildrenInput extends UiBaseInput {
    child?: AiBoxNode;
    body?: AiBoxNode;
    children?: AiBoxNode[];
  }

  export interface ScreenInput extends UiChildrenInput {
    title?: string;
    gap?: UiSpacing;
    /** 标题栏右侧按钮：前 3 个直接显示，其余收进「更多」。 */
    actions?: ScreenAction[];
  }

  export interface ScrollInput extends UiChildrenInput {
    padding?: UiSpacing;
    gap?: UiSpacing;
  }

  export interface SectionInput extends UiChildrenInput {
    title?: string;
    subtitle?: string;
    trailing?: string;
    padding?: UiSpacing;
    gap?: UiSpacing;
  }

  export interface FlexInput extends UiChildrenInput {
    alignment?: UiAlignment;
    crossAlignment?: UiCrossAlignment;
    gap?: UiSpacing;
    mainAxisSize?: 'min' | 'max';
  }

  export interface SpacerInput extends UiBaseInput {
    size?: UiSpacing;
    flex?: number;
  }

  export interface TextInput extends UiBaseInput {
    text: string;
    textStyle?: UiTextStyle;
    color?: UiColor;
    emphasis?: 'medium' | 'strong';
    align?: 'start' | 'center' | 'end';
    maxLines?: number;
  }

  export interface IconInput extends UiBaseInput {
    icon: string;
    size?: number;
    color?: UiColor;
  }

  export interface ImageInput extends UiBaseInput {
    url?: string;
    src?: string;
    aspectRatio?: UiAspectRatio;
    radius?: UiRadius;
    fit?: 'cover' | 'contain';
    preview?: boolean;
    tooltip?: string;
  }

  /** Structured spans, not arbitrary HTML. Link-like spans emit plugin events. */
  export interface RichTextSpan {
    text: string;
    color?: UiColor;
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikeThrough?: boolean;
    onTap?: AiBoxEvent;
  }
  export interface RichTextInput extends UiBaseInput {
    spans: RichTextSpan[];
    textStyle?: UiTextStyle;
    align?: 'start' | 'center' | 'end';
    maxLines?: number;
  }
  /** Fluid tiles with natural height; uses available container width and font scale. */
  export interface AdaptiveGridInput extends UiChildrenInput {
    minItemWidth?: number;
    maxColumns?: number;
    gap?: UiSpacing;
  }
  export interface AvatarInput extends UiBaseInput {
    url?: string;
    text?: string;
    icon?: string;
    size?: number;
    shape?: 'circle' | 'rounded' | 'square';
    tooltip?: string;
    onTap?: AiBoxEvent;
  }
  export interface ImageCardInput extends ImageInput {
    title?: string;
    subtitle?: string;
    textPosition?: 'top' | 'bottom';
    blur?: number;
    onTap?: AiBoxEvent;
  }

  export interface BadgeInput extends UiBaseInput {
    text: string;
    color?: UiColor;
  }

  export interface CardInput extends UiChildrenInput {
    padding?: UiSpacing;
    radius?: UiRadius;
    onTap?: AiBoxEvent;
  }

  export interface ContentRef extends JsonObject {
    schemaVersion?: 1;
    contentType?: 'video' | 'novel' | 'comic' | string;
    module?: string;
    contentId?: string;
    title?: string;
    name?: string;
    coverUrl?: string;
    cover?: string;
    image?: string;
    typeName?: string;
    remarks?: string;
    subtitle?: string;
    year?: string;
  }

  export interface ContentCollectionInput extends UiBaseInput {
    layout?: 'grid' | 'list' | 'rail';
    items: ContentRef[];
    onTap?: AiBoxEvent;
    onItemTap?: AiBoxEvent;
    minItemWidth?: number;
    maxColumns?: number;
    aspectRatio?: UiAspectRatio;
  }

  export interface ContentItemInput extends UiBaseInput {
    content?: ContentRef;
    title?: string;
    name?: string;
    coverUrl?: string;
    cover?: string;
    image?: string;
    remarks?: string;
    subtitle?: string;
    typeName?: string;
  }

  /** Display metadata only; playable URLs/resources belong in viewer.open. */
  export interface MusicItem {
    key: string;
    title: string;
    artists?: string[];
    album?: string;
    coverUrl?: string;
    durationMs?: number;
  }

  /** Uses the node key as the stable music key. Emits payload.item on tap. */
  export interface MusicTileInput extends UiBaseInput {
    title: string;
    artists?: string[];
    album?: string;
    coverUrl?: string;
    durationMs?: number;
    onTap?: AiBoxEvent;
  }

  /** Natural-height items; defaults to list. Requires unique stable item keys. */
  export interface MusicCollectionInput extends UiBaseInput {
    items: MusicItem[];
    layout?: 'grid' | 'list' | 'rail';
    minItemWidth?: number;
    maxColumns?: number;
    gap?: UiSpacing;
    /** Emits payload.item; onTap takes precedence if both events are set. */
    onTap?: AiBoxEvent;
    onItemTap?: AiBoxEvent;
  }

  export interface ListTileInput extends UiBaseInput {
    title: string;
    subtitle?: string;
    icon?: string;
    showChevron?: boolean;
    onTap?: AiBoxEvent;
  }

  export interface StatRowItem extends JsonObject {
    label: string;
    value: string | number;
  }

  export interface StatRowInput extends UiBaseInput {
    items: StatRowItem[];
  }

  export interface ButtonInput extends UiBaseInput {
    label: string;
    icon?: string;
    variant?: UiButtonVariant;
    onTap?: AiBoxEvent;
  }

  export interface IconButtonInput extends UiBaseInput {
    icon: string;
    label?: string;
    tooltip?: string;
    onTap?: AiBoxEvent;
  }

  export interface UiOption extends JsonObject {
    value: string;
    label: string;
  }

  export interface ChoiceInput extends UiBaseInput {
    value?: string;
    options: UiOption[];
    layout?: 'wrap' | 'scroll';
    onChanged?: AiBoxEvent;
  }

  export interface TextFieldInput extends UiBaseInput {
    value?: string;
    label?: string;
    hint?: string;
    onChanged?: AiBoxEvent;
    onSubmitted?: AiBoxEvent;
    submitLabel?: string;
    minLines?: number;
    maxLines?: number;
    clearable?: boolean;
    obscureText?: boolean;
    keyboardType?: 'text' | 'multiline' | 'number' | 'email' | 'url';
  }

  export interface SwitchInput extends UiBaseInput {
    value?: boolean;
    label?: string;
    onChanged?: AiBoxEvent;
  }

  export interface ProgressInput extends UiBaseInput {
    value?: number;
    label?: string;
  }

  export interface LoadingStateInput extends UiBaseInput {
    message?: string;
  }

  export interface StateInput extends UiBaseInput {
    icon?: string;
    title?: string;
    message?: string;
  }

  export interface ErrorStateInput extends StateInput {
    onRetry?: AiBoxEvent;
  }

  export interface ScreenAction extends JsonObject {
    icon?: string;
    label: string;
    onTap: AiBoxEvent;
  }

  export interface TabOption extends UiOption {
    badge?: string;
  }

  export interface TabsInput extends UiChildrenInput {
    value?: string;
    options: TabOption[];
    /** underline：下划线，默认吸顶；pill：胶囊，默认不吸顶。 */
    style?: 'underline' | 'pill';
    sticky?: boolean;
    gap?: UiSpacing;
    /** 点击后宿主立即高亮，payload 追加 { value }；children 只放当前页签的内容。 */
    onChanged?: AiBoxEvent;
  }

  export interface SourcePickerItem extends JsonObject {
    value: string;
    label: string;
    count?: number;
    status?: 'ok' | 'slow' | 'loading' | 'failed' | 'auth';
    message?: string;
  }

  export interface SourcePickerInput extends UiBaseInput {
    value?: string;
    items: SourcePickerItem[];
    progress?: { done: number; total: number };
    /** payload 追加 { value }。 */
    onChanged?: AiBoxEvent;
    /** 点「N 个待授权」时派发，payload 追加 { kind: 'auth', values: string[] }。失败列表由宿主本地展开。 */
    onAction?: AiBoxEvent;
  }

  export interface NoticeInput extends UiBaseInput {
    tone?: 'info' | 'success' | 'warning' | 'error';
    icon?: string;
    title?: string;
    message?: string;
    action?: { label: string; onTap: AiBoxEvent };
  }

  export interface EpisodeItem extends JsonObject {
    key: string;
    /** 原样显示，宿主不改写；放不下时跑马灯。 */
    label: string;
  }

  export interface EpisodeGridInput extends UiBaseInput {
    title?: string;
    episodes: EpisodeItem[];
    /** 正在播放的集 key。 */
    value?: string;
    /** 集 key → 观看进度 0..1。 */
    watched?: Record<string, number>;
    /** 集 key → 角标（最多 6 字）。 */
    badges?: Record<string, string>;
    /** 折叠时显示几行，默认 3。展开、倒序、分段由宿主本地处理。 */
    collapsedRows?: number;
    /** 超过多少集按段切换，默认 50。 */
    rangeSize?: number;
    reverse?: boolean;
    /** payload 追加 { key, index, label }。 */
    onTap?: AiBoxEvent;
  }

  export interface ComponentInput extends UiBaseInput {
    library: string;
    component: string;
    props?: JsonObject;
    events?: Record<string, AiBoxEvent | string>;
    slots?: Record<string, AiBoxNode>;
    fallback?: AiBoxNode;
  }

  export interface Ui {
    screen(input: ScreenInput): AiBoxNode;
    scroll(input: ScrollInput): AiBoxNode;
    section(input: SectionInput): AiBoxNode;
    row(input: FlexInput): AiBoxNode;
    column(input: FlexInput): AiBoxNode;
    wrap(input: FlexInput): AiBoxNode;
    spacer(input: SpacerInput): AiBoxNode;
    divider(input: UiBaseInput): AiBoxNode;
    text(input: TextInput): AiBoxNode;
    richText(input: RichTextInput): AiBoxNode;
    adaptiveGrid(input: AdaptiveGridInput): AiBoxNode;
    avatar(input: AvatarInput): AiBoxNode;
    imageCard(input: ImageCardInput): AiBoxNode;
    icon(input: IconInput): AiBoxNode;
    image(input: ImageInput): AiBoxNode;
    badge(input: BadgeInput): AiBoxNode;
    card(input: CardInput): AiBoxNode;
    contentCollection(input: ContentCollectionInput): AiBoxNode;
    contentCard(input: ContentItemInput): AiBoxNode;
    contentTile(input: ContentItemInput): AiBoxNode;
    musicTile(input: MusicTileInput): AiBoxNode;
    musicCollection(input: MusicCollectionInput): AiBoxNode;
    listTile(input: ListTileInput): AiBoxNode;
    statRow(input: StatRowInput): AiBoxNode;
    button(input: ButtonInput): AiBoxNode;
    iconButton(input: IconButtonInput): AiBoxNode;
    chipGroup(input: ChoiceInput): AiBoxNode;
    segmented(input: ChoiceInput): AiBoxNode;
    textField(input: TextFieldInput): AiBoxNode;
    switch(input: SwitchInput): AiBoxNode;
    progress(input: ProgressInput): AiBoxNode;
    loadingState(input: LoadingStateInput): AiBoxNode;
    emptyState(input: StateInput): AiBoxNode;
    errorState(input: ErrorStateInput): AiBoxNode;
    tabs(input: TabsInput): AiBoxNode;
    sourcePicker(input: SourcePickerInput): AiBoxNode;
    notice(input: NoticeInput): AiBoxNode;
    episodeGrid(input: EpisodeGridInput): AiBoxNode;
    component(input: ComponentInput): AiBoxNode;
  }

  export interface UiDocument {
    schemaVersion: 1;
    revision: string | number;
    surfaceId?: string;
    root: AiBoxNode;
  }

  export interface RenderContext extends JsonObject {
    apiVersion?: 2;
    pluginId?: string;
    surfaceId?: string;
    surfaceKind?: 'home' | 'page' | 'card';
    brightness?: 'light' | 'dark';
    primaryColor?: string;
    locale?: string;
    layout?: 'compact' | 'medium' | 'expanded';
    width?: number;
    height?: number;
    textScaleFactor?: number;
    preview?: boolean;
    route?: PluginRouteContext;
  }

  export interface PluginRouteContext extends JsonObject {
    id: string;
    key: string;
    title: string;
    params: JsonObject;
    depth: number;
    canPop: boolean;
  }

  export interface PageRequest extends JsonObject {
    cursor?: string;
    limit?: number;
    query?: string;
  }

  export interface PageResult<T> extends JsonObject {
    schemaVersion: 1;
    items: T[];
    total: number;
    revision: string;
    nextCursor?: string | null;
  }

  export interface ReaderProgress extends JsonObject {
    schemaVersion: 1;
    sourceName: string;
    episodeName: string;
    episodeIndex: number;
    positionKind: string;
    positionIndex: number;
    characterOffset: number;
    updatedAt: string;
  }

  export interface HistoryRecord extends JsonObject {
    schemaVersion: 1;
    recordId: string;
    content: ContentRef;
    lastEpisode?: string;
    videoPositionSeconds?: number;
    readerProgress?: ReaderProgress;
    watchedAt: string;
  }

  export interface FavoriteRecord extends JsonObject {
    schemaVersion: 1;
    recordId: string;
    content: ContentRef;
    addedAt: string;
  }

  export interface DownloadRecord extends JsonObject {
    schemaVersion: 1;
    taskId: string;
    content: ContentRef;
    sourceName: string;
    episodeName: string;
    episodeIndex?: number;
    status: string;
    progress: number;
    downloadedBytes: number;
    totalBytes: number;
    completedParts: number;
    totalParts: number;
    localAvailable: boolean;
    canPause: boolean;
    canResume: boolean;
    canRetry: boolean;
    createdAt: string;
    updatedAt: string;
    error?: string;
  }

  export type NavigationTarget =
    | 'video.home'
    | 'video.search'
    | 'novel.home'
    | 'comic.home'
    | 'bookshelf'
    | 'downloads'
    | 'sources'
    | 'plugins'
    | 'plugin.page';

  export type EventTopic =
    | 'app.ready'
    | 'app.resumed'
    | 'app.paused'
    | 'theme.changed'
    | 'locale.changed'
    | 'engine.changed'
    | 'history.changed'
    | 'favorites.changed'
    | 'downloads.changed'
    | 'plugin.visibilityChanged';

  export interface HostError extends Error {
    code: string;
    retryable: boolean;
    details: JsonObject | null;
  }

  export interface PickImageOptions extends JsonObject {
    mimeTypes?: string[];
    maxBytes?: number;
  }

  export interface PickedMedia extends JsonObject {
    schemaVersion: 1;
    mediaId: string;
    name: string;
    mimeType: string;
    size: number;
    expiresAt: string;
  }

  export interface NetworkMultipartFile extends JsonObject {
    field: string;
    mediaId?: string;
    fileId?: string;
    filename?: string;
    contentType?: string;
  }

  export interface NetworkMultipartBody extends JsonObject {
    fields?: Record<string, string>;
    files: NetworkMultipartFile[];
  }

  export interface NetworkFetchRequest extends JsonObject {
    url: string;
    method?: string;
    query?: Record<string, JsonPrimitive>;
    headers?: Record<string, string>;
    timeoutMs?: number;
    body?: string | JsonValue;
    bodyMediaId?: string;
    bodyFileId?: string;
    multipart?: NetworkMultipartBody;
  }

  export interface NetworkFetchResponse extends JsonObject {
    schemaVersion: 1;
    url: string;
    status: number;
    ok: boolean;
    redirected: boolean;
    headers: Record<string, string>;
    bodyEncoding: 'utf8' | 'base64';
    body: string;
  }

  export interface RequestOptions extends JsonObject {
    headers?: Record<string, string>;
    userAgent?: string;
    referer?: string;
    origin?: string;
    timeoutMs?: number;
  }

  export interface ViewerHistoryOptions extends JsonObject {
    mode: 'app' | 'none';
    reopen?: {
      surfaceId: string;
      routeId?: string;
      params?: JsonObject;
    };
  }

  export interface ViewerBase extends JsonObject {
    schemaVersion: 1;
    kind: 'video' | 'novel' | 'comic' | 'audio';
    contentKey: string;
    title: string;
    coverUrl?: string;
    history?: ViewerHistoryOptions;
  }

  export type VideoInput =
    | { kind: 'url'; url: string; mode: 'direct' | 'sniff'; request?: RequestOptions }
    | { kind: 'bt'; uri: string; fileIndex?: number }
    | { kind: 'file'; fileId: string }
    | { kind: 'resolver'; resourceKey: string; params?: JsonObject };

  export type SubtitleInput =
    | { kind: 'url'; url: string; request?: RequestOptions }
    | { kind: 'inline'; text: string }
    | { kind: 'file'; fileId: string };

  export interface ViewerSubtitle extends JsonObject {
    label?: string;
    language?: string;
    format?: 'auto' | 'srt' | 'vtt' | 'ass' | 'ssa';
    default?: boolean;
    source: SubtitleInput;
  }

  export interface ViewerVideoEpisode extends JsonObject {
    key: string;
    title: string;
    source: VideoInput;
    subtitles?: ViewerSubtitle[];
    danmaku?: JsonObject;
  }

  export interface ViewerVideoSource extends JsonObject {
    key: string;
    name: string;
    episodes: ViewerVideoEpisode[];
  }

  export interface VideoViewerRequest extends ViewerBase {
    kind: 'video';
    sources: ViewerVideoSource[];
    initialSourceIndex?: number;
    initialEpisodeIndex?: number;
    startPositionMs?: number;
    autoplay?: boolean;
  }

  export type AudioInput =
    | { kind: 'url'; url: string; request?: RequestOptions }
    | { kind: 'file'; fileId: string }
    | { kind: 'resolver'; resourceKey: string; params?: JsonObject };

  export type LyricInput =
    | { kind: 'inline'; text: string }
    | { kind: 'url'; url: string; request?: RequestOptions }
    | { kind: 'file'; fileId: string }
    | { kind: 'resolver'; resourceKey: string; params?: JsonObject };

  export interface ViewerAudioTrack extends JsonObject {
    key: string;
    title: string;
    artists?: string[];
    album?: string;
    coverUrl?: string;
    durationMs?: number;
    source: AudioInput;
    lyrics?: LyricInput;
  }

  /** Requires host 0.2.2 / contract 5; opened only from a visible user event. */
  export interface AudioViewerRequest extends ViewerBase {
    kind: 'audio';
    tracks: ViewerAudioTrack[];
    initialTrackIndex?: number;
    startPositionMs?: number;
    autoplay?: boolean;
  }

  export type NovelChapterInput =
    | { kind: 'inline'; text: string }
    | { kind: 'url'; url: string; format: 'text' | 'html'; encoding?: 'auto' | 'utf-8' | 'gbk'; request?: RequestOptions }
    | { kind: 'file'; fileId: string }
    | { kind: 'resolver'; resourceKey: string; params?: JsonObject };

  export interface ViewerNovelChapter extends JsonObject {
    key: string;
    title: string;
    source: NovelChapterInput;
  }

  export interface NovelViewerRequest extends ViewerBase {
    kind: 'novel';
    chapters: ViewerNovelChapter[];
    initialChapterIndex?: number;
    initialProgress?: JsonObject;
  }

  export type ComicChapterInput =
    | { kind: 'images'; images: Array<{ url: string; request?: RequestOptions }> }
    | { kind: 'manifest'; url: string; format: 'json-array' | 'lines'; request?: RequestOptions }
    | { kind: 'directory' | 'archive'; fileId: string }
    | { kind: 'resolver'; resourceKey: string; params?: JsonObject };

  export interface ViewerComicChapter extends JsonObject {
    key: string;
    title: string;
    source: ComicChapterInput;
  }

  export interface ComicViewerRequest extends ViewerBase {
    kind: 'comic';
    chapters: ViewerComicChapter[];
    initialChapterIndex?: number;
    initialImageIndex?: number;
  }

  export type ViewerOpenRequest =
    | VideoViewerRequest
    | AudioViewerRequest
    | NovelViewerRequest
    | ComicViewerRequest;

  export interface DownloadCreateRequest extends JsonObject {
    schemaVersion: 1;
    kind: 'video' | 'novel' | 'comic' | 'file';
    contentKey: string;
    episodeKey: string;
    title: string;
    episodeName?: string;
    episodeIndex?: number;
    coverUrl?: string;
    source: JsonObject;
    startPaused?: boolean;
  }

  export interface DownloadCreateResult extends JsonObject {
    schemaVersion: 1;
    created: boolean;
    duplicate: boolean;
    task: DownloadRecord;
  }

  export interface DownloadArtifact extends JsonObject {
    schemaVersion: 1;
    fileId: string;
    taskId: string;
    kind: 'file' | 'directory' | 'bundle';
    name: string;
    mimeType?: string;
    size?: number;
    fileCount?: number;
    expiresAt: string;
  }

  export type FilePickerKind =
    | 'image'
    | 'video'
    | 'audio'
    | 'text'
    | 'archive'
    | 'directory'
    | 'any';

  export interface FileHandle extends JsonObject {
    schemaVersion: 1;
    fileId: string;
    name: string;
    kind: 'file' | 'directory' | 'bundle';
    mimeType?: string;
    size?: number;
    extension?: string;
    expiresAt: string;
    canResolvePath: boolean;
  }

  export interface ResourceResolveRequest extends JsonObject {
    type: 'video.episode' | 'novel.chapter' | 'comic.chapter' | 'audio.track' | 'audio.lyrics';
    viewerId?: string;
    resourceKey: string;
    params?: JsonObject;
  }

  export interface Host {
    call<T = unknown>(method: string, params?: JsonObject): Promise<T>;
    getCapabilities(): Promise<{
      apiVersion: 2;
      contractVersion: 7;
      hostVersion: string;
      components: UiComponentName[];
      methods: string[];
      supportedMethods: string[];
      grantedScopes: string[];
      unavailableMethods: string[];
      limits: JsonObject;
    }>;
    getContext(): Promise<RenderContext>;
    history: {
      list(params?: PageRequest): Promise<PageResult<HistoryRecord>>;
      get(params: { recordId: string }): Promise<HistoryRecord>;
      open(params: { recordId: string }): Promise<unknown>;
      remove(params: { recordId: string }): Promise<{ removed: true }>;
      clear(): Promise<{ removed: number }>;
    };
    favorites: {
      list(params?: PageRequest): Promise<PageResult<FavoriteRecord>>;
      contains(params: { module: string; itemId: string }): Promise<boolean>;
      ensure(params: { historyRecordId: string }): Promise<{ created: true }>;
      remove(params: { recordId: string }): Promise<{ removed: true }>;
      clear(): Promise<{ removed: number }>;
    };
    downloads: {
      list(params?: PageRequest): Promise<PageResult<DownloadRecord>>;
      get(params: { taskId: string }): Promise<DownloadRecord>;
      open(params: { taskId: string }): Promise<unknown>;
      pause(params: { taskId: string }): Promise<{ updated: true }>;
      resume(params: { taskId: string }): Promise<{ updated: true }>;
      retry(params: { taskId: string }): Promise<{ updated: true }>;
      cancel(params: { taskId: string }): Promise<{ updated: true }>;
      remove(params: { taskId: string }): Promise<{ removed: true }>;
      clearCompleted(): Promise<{ removed: number }>;
      create(params: DownloadCreateRequest): Promise<DownloadCreateResult>;
      createBatch(params: {
        items: DownloadCreateRequest[];
      }): Promise<DownloadCreateResult[]>;
      getArtifact(params: { taskId: string }): Promise<DownloadArtifact>;
      export(params: {
        taskId: string;
        action: 'share' | 'saveAs';
      }): Promise<{ completed: true } | null>;
    };
    navigation: {
      open(params: {
        target: NavigationTarget;
        query?: string;
        surfaceId?: string;
        routeId?: string;
        params?: JsonObject;
      }): Promise<unknown>;
      push(params: { routeId: string; params?: JsonObject }): Promise<unknown>;
      replace(params: {
        routeId: string;
        params?: JsonObject;
      }): Promise<unknown>;
      pop(): Promise<unknown>;
      popToRoot(): Promise<unknown>;
    };
    events: {
      subscribe(params: {
        topics: EventTopic[];
      }): Promise<{ subscriptionId: number }>;
      unsubscribe(params: {
        subscriptionId: number;
      }): Promise<{ unsubscribed: true }>;
    };
    content: {
      sources(params?: JsonObject): Promise<JsonValue>;
      search(params: JsonObject): Promise<JsonValue>;
      detail(params: { contentId: string }): Promise<ContentRef>;
      openDetail(params: { contentId: string }): Promise<unknown>;
    };
    storage: {
      get(params: { key: string }): Promise<string | null>;
      set(params: { key: string; value: string }): Promise<void>;
      remove(params: { key: string }): Promise<void>;
      keys(): Promise<string[]>;
    };
    media: {
      pickImage(params?: PickImageOptions): Promise<PickedMedia | null>;
    };
    files: {
      pick(params: {
        kind: FilePickerKind;
        multiple?: boolean;
        mimeTypes?: string[];
        maxFiles?: number;
      }): Promise<FileHandle[]>;
      stat(params: { fileId: string }): Promise<FileHandle>;
      list(params: {
        fileId: string;
        cursor?: string;
        limit?: number;
      }): Promise<PageResult<FileHandle>>;
      readText(params: {
        fileId: string;
        offset?: number;
        maxBytes?: number;
        encoding?: 'auto' | 'utf-8' | 'gbk';
      }): Promise<{
        text: string;
        nextOffset: number;
        eof: boolean;
        encoding: string;
      }>;
      resolvePath(params: { fileId: string }): Promise<{
        kind: 'path' | 'contentUri' | 'temporaryPath';
        value: string;
        persistent: false;
      }>;
      release(params: { fileId: string }): Promise<{ released: true }>;
    };
    viewer: {
      open(params: ViewerOpenRequest): Promise<{
        opened: true;
        viewerId: string;
      }>;
    };
    network: {
      fetch(params: NetworkFetchRequest): Promise<NetworkFetchResponse>;
      /** 用户手势触发：请求访问 manifest 之外的精确域名，用户同意后持久生效。 */
      requestHosts(params: {
        hosts: string[];
        reason?: string;
      }): Promise<{ granted: string[]; alreadyAllowed: string[] }>;
    };
    /** 可被宿主随时淘汰的缓存（TTL + LRU），和 storage 分开计配额。 */
    cache: {
      get(params: { key: string }): Promise<string | null>;
      set(params: { key: string; value: string; ttlMs?: number }): Promise<null>;
      remove(params: { key: string }): Promise<null>;
      clear(): Promise<{ removed: number }>;
    };
    ui: {
      /** 轻提示。 */
      toast(params: {
        message: string;
        kind?: 'info' | 'success' | 'warning' | 'error';
      }): Promise<null>;
      /** 当前事件结束、界面重新渲染后，再派发一个后续事件（无用户手势）。 */
      schedule(params: {
        event: { name: string; payload?: JsonObject };
        delayMs?: number;
      }): Promise<{ scheduled: true }>;
    };
  }

  export const ui: Readonly<Ui>;
  export const host: Readonly<Host>;
  export function event<TPayload extends JsonObject = JsonObject>(
    name: string,
    payload?: TPayload,
  ): AiBoxEvent<TPayload>;

  export function render(
    context: RenderContext,
  ): UiDocument | Promise<UiDocument>;
  export function onEvent(
    event: AiBoxEvent,
    context: RenderContext,
  ): UiDocument | null | Promise<UiDocument | null>;
  /**
   * Return a concrete input object (or null), synchronously or asynchronously.
   * audio.track resolves to AudioInput with kind url/file; audio.lyrics resolves
   * to LyricInput with kind inline/url/file. Return the input itself, not a
   * viewer request, bare URL string, or another resolver. Host authorization
   * still applies to resolved URLs, request options, and opaque fileIds.
   */
  export function resolveResource(
    request: ResourceResolveRequest,
    context: RenderContext,
  ): JsonObject | null | Promise<JsonObject | null>;
  export function dispose(context: RenderContext): void | Promise<void>;
}
