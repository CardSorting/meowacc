
export type Language = 'en' | 'jp';

export const translations = {
  en: {
    // Window / App
    windowTitle: "MEOWACC 2000",
    file: "File",
    edit: "Edit",
    view: "View",
    help: "Help",
    language: "Language (EN/JP)",
    addressLabel: "Address:",
    addressPath: "C:\\My Documents\\Meme_Projects\\New_Meme.kawaii",
    go: "Go",
    
    // Sidebar
    myPictures: "My Pictures",
    memeTemplates: "Meme Templates",
    nekomimiGen: "Nekomimi Gen",
    
    // Step 1
    step1Title: "Step 1: Source Image",
    doubleClickUpload: "Double-click to upload",
    browse: "Browse...",
    clickToChange: "Click to Change",
    
    // Step 2 (Controls)
    systemProperties: "System Properties",
    step2Title: "Step 2: Magic",
    reading: "Reading...",
    uploadFirst: "(Upload image first)",
    autoWritePrompt: "✨ Auto-Write Prompt",
    thinkingDesc: "Uses Gemini 3 Thinking to create the perfect prompt",
    
    // Console
    geminiLink: "GEMINI_LINK.EXE",
    waitingForUplink: "Waiting for uplink...",
    systemError: "Analysis module failure. Manual input required.",
    
    // Actions
    processing: "PROCESSING...",
    launch: "LAUNCH >>",
    
    // Status Bar
    ready: "Ready",
    mem: "MEM: 64MB",
    caps: "CAPS",
    
    // Output View
    movementTitle: "#MEOWACC",
    movementSubtitle: "The Movement Is Now",
    exportWizard: "🪄 Export Wizard",
    saveImage: "Save Image",
    saveLocal: "Save to local disk",
    postToX: "Post to X",
    postToInsta: "Post to Insta",
    mobileOnly: "Native Menu",
    attachManually: "Attach manually!",
    shareSystem: "Share...",
    nativeMenu: "Native Menu",
    shareTip: "✨ Tip: Save the image first, then post it! ✨",
    startNew: "Start New Project",
    errorTitle: "⚠️ Error",
    tryAgain: "Try Again",
    unknownError: "Unknown error occurred.",
    
    // Logic/Alerts
    shareMessage: "Join the #MEOWACC uprising! 🎀✨\nTurning reality into a NYANTASTIC anime cat girl world! 🌍🐈\n\nCreate your own magic at meowacc.com ✨\n\n#MEOWACC 革命に参加して、世界をカワイイで埋め尽くそう！🐾",
    twitterAttach: "\n\n(Don't forget to attach your saved image! / 画像を添付してね!)",
    systemShareError: "System sharing is not available on this device. Please Save the image! 💾",
    instaDesktopError: "To post to Instagram on Desktop: \n1. Save the image 💾\n2. Transfer to phone or use creator tools!",
    noImageError: "No image to share!",
    shareFailError: "Could not open system share menu. Please try the 'Post on X' button or Save manually! 💾",
    
    // Loader
    magicWandExe: "Magic_Wand.exe",
    initializing: "Initializing magic...",
    creatingMagic: "Creating Magic...",
    loaderMessages: [
      "Reading aura...",
      "Injecting kawaii particles...",
      "Synthesizing nekomimi...",
      "Aligning chakras with Gemini...",
      "Applying glitter filter...",
      "Reticulating splines...",
      "Optimizing cuteness...",
      "Generating sparkles...",
      "Meowing at the server...",
      "Finalizing transformation..."
    ]
  },
  jp: {
    // Window / App
    windowTitle: "MEOWACC 2000 (ニャー・アクセラレーション)",
    file: "ファイル",
    edit: "編集",
    view: "表示",
    help: "ヘルプ",
    language: "言語 (日本語)",
    addressLabel: "アドレス:",
    addressPath: "C:\\ドキュメント\\ミーム・プロジェクト\\新規.kawaii",
    go: "移動",
    
    // Sidebar
    myPictures: "マイ ピクチャ",
    memeTemplates: "テンプレート",
    nekomimiGen: "猫耳生成機",
    
    // Step 1
    step1Title: "ステップ 1: 画像を選択",
    doubleClickUpload: "ダブルクリックしてアップロード",
    browse: "参照...",
    clickToChange: "クリックして変更",
    
    // Step 2 (Controls)
    systemProperties: "システム プロパティ",
    step2Title: "ステップ 2: 魔法",
    reading: "読み込み中...",
    uploadFirst: "(画像をアップロードしてください)",
    autoWritePrompt: "✨ プロンプト自動作成",
    thinkingDesc: "Gemini 3 Thinking で最適なプロンプトを作成します",
    
    // Console
    geminiLink: "GEMINI_LINK.EXE",
    waitingForUplink: "アップリンク待機中...",
    systemError: "分析モジュールエラー。手動入力が必要です。",
    
    // Actions
    processing: "処理中...",
    launch: "起動 >>",
    
    // Status Bar
    ready: "準備完了",
    mem: "メモリ: 64MB",
    caps: "CAPS",
    
    // Output View
    movementTitle: "#MEOWACC",
    movementSubtitle: "ムーブメントは今、ここに",
    exportWizard: "🪄 エクスポート ウィザード",
    saveImage: "画像を保存",
    saveLocal: "ローカルに保存",
    postToX: "Xに投稿",
    postToInsta: "インスタに投稿",
    mobileOnly: "メニューを開く",
    attachManually: "手動で添付！",
    shareSystem: "共有...",
    nativeMenu: "システムメニュー",
    shareTip: "✨ ヒント: まず画像を保存してから投稿してね！ ✨",
    startNew: "新しいプロジェクトを開始",
    errorTitle: "⚠️ エラー",
    tryAgain: "再試行",
    unknownError: "不明なエラーが発生しました。",
    
    // Logic/Alerts
    shareMessage: "Join the #MEOWACC uprising! 🎀✨\nTurning reality into a NYANTASTIC anime cat girl world! 🌍🐈\n\nCreate your own magic at meowacc.com ✨\n\n#MEOWACC 革命に参加して、世界をカワイイで埋め尽くそう！🐾",
    twitterAttach: "\n\n(保存した画像を添付するのを忘れないでね！)",
    systemShareError: "このデバイスではシステム共有が利用できません。画像を保存してください！💾",
    instaDesktopError: "PCからインスタに投稿するには：\n1. 画像を保存 💾\n2. スマホに転送するかクリエイターツールを使ってね！",
    noImageError: "共有する画像がありません！",
    shareFailError: "共有メニューを開けませんでした。「Xに投稿」ボタンを試すか、手動で保存してください！💾",
    
    // Loader
    magicWandExe: "Magic_Wand.exe (魔法の杖)",
    initializing: "魔法を初期化中...",
    creatingMagic: "魔法を作成中...",
    loaderMessages: [
      "オーラを読み取っています...",
      "カワイイ粒子を注入中...",
      "猫耳を合成しています...",
      "Geminiとチャクラを調整中...",
      "キラキラフィルターを適用中...",
      "スプラインを網状化しています...",
      "かわいさを最適化中...",
      "輝きを生成しています...",
      "サーバーにニャーと鳴いています...",
      "変身を完了しています..."
    ]
  }
};