/* ==========================================================================
   🌹 玫瑰星球 · 配置文件
   --------------------------------------------------------------------------
   你只需要改这个文件里 "双引号" 中间的文字，改完保存，
   再双击 index.html 刷新就能看到效果。

   小规则（很重要）：
   1. 只改引号里面的字，引号、逗号、方括号都不要删。
   2. 想换行就写 \n ，例如 "第一行\n第二行"。
   3. 某一项留空 ""，网站会自动用这个场景的默认文案。
   4. 改坏了也不怕：把压缩包里的 config.js 重新复制一份过来就恢复了。
   ========================================================================== */

window.SITE_CONFIG = {

  /* ---------- ① 选择场景 ----------
     "birthday"    生日（有蛋糕吹蜡烛、许愿卡）
     "anniversary" 纪念日（有蛋糕吹蜡烛、许愿卡）
     "confession"  表白（没有蛋糕环节，直接进入情书）            */
  occasion: "birthday",

  /* ---------- ② TA 的名字和日期 ----------
     名字会显示成 “For 名字”；日期显示在名字下面。
     都可以留空 ""，留空时显示 “For you”。                        */
  name: "李..emm就不称呼了",
  date: "生日前夕",

  /* ---------- ③ 浏览器标签上的标题 ---------- */
 pageTitle: "A Rose in Orbit — 生日快乐，朋友",

  /* ---------- ④ 开场 ----------
     打开网页看到的第一句话，以及下面那行英文小字。              */
 opening: "认识不久，\n却已经想认真祝你生日快乐。",
 openingEnglish: "some people feel like old friends, right away.",

  /* ---------- ⑤ 照片（最多 6 张，最少 1 张） ----------
     · 把你们的照片放进 photos 文件夹
     · file 写照片的文件名；caption 是点开照片后下面那两行字
     · 照片可以是 .jpg / .jpeg / .png / .webp，文件名别用空格
     · 想少放几张，就把多余的那几行整行删掉（连同末尾逗号）      */
  photos: [
    { file: "photos/01.webp", caption: "认识你，\n是最近挺开心的一件事。" },
    { file: "photos/02.webp", caption: "聊得来的朋友，\n不用认识很久。" },
    { file: "photos/03.webp", caption: "以后有机会，\n一起吃顿饭、走段路。" },
    { file: "photos/04.webp", caption: "emm下次再写，\n就不写了。" },
    { file: "photos/05.webp", caption: "emm下次再写，\n就不写了。" },
    { file: "photos/06.webp", caption: "emm下次再写，\n就不写了。" },
  ],

  /* ---------- ⑥ 穿越星际后，抵达星球时的那句话 ---------- */
 journeyMessage: "穿过整个宇宙，\n赶在你生日之前，把祝福送到。",

  /* ---------- ⑦ 庆祝页（只有生日/纪念日有） ----------
     celebrationTitle 是大标题，留空会自动显示
     Happy Birthday / Happy Anniversary。
     wishPrompt 是吹完蜡烛后，许愿卡上的提示语。
     showWishCard 改成 false 就不弹出许愿卡。                     */
  celebrationTitle: "生日快乐",
  celebrationLine: "认识不久，\n但祝福是真心的。",
  wishPrompt: "许一个愿望，\n愿你想要的，都慢慢来到你身边。",
  showWishCard: true,

  /* ---------- ⑧ 情书 ----------
     paragraphs 里一行就是一段，想加段落就照格式多加一行。         */
  letter: {
  salutation: "李..emm就不称呼了，",
  paragraphs: [
    "写这封信的时候想了一下，我们其实只见过一次。但有些话，还是想认真写下来，而不是随手发一句'生日快乐'。",
    "很高兴认识你。不是客套话，是真的觉得，认识你是件挺好的事。",
    "想和你做的事情其实挺多的：一起吃顿饭，一起走段路，一起把没聊完的话慢慢聊完。不着急，朋友这件事，慢慢来就好。",
    "你的生日快到了。想赶在那天之前，认真说一句祝福。",
    "新的一岁，愿你被温柔以待，想做的事都勇敢去做，累了就慢一点。",
    "生日快乐，李...。",
  ],
  signature: "一个认识不久，但真心祝福你的朋友",
},

  /* ---------- ⑨ 最后点亮星座 ----------
     finalTitleBefore：点亮前的标题；finalTitleAfter：点亮后的标题
     constellationName：星座的名字（英文更好看）
     ending：点亮后出现的最后一句话                               */
 finalTitleBefore: "把一次相识 连成一条轨道",
finalTitleAfter: "此后 也算多了一个朋友",
constellationName: "Hello, Friend",   // 或保留 "First Orbit"
ending: "你的生日快到了。\n先说一句：生日快乐，很高兴认识你。",
endingWhisper: "to a good friend, and a good year.",

  /* ---------- ⑩ 背景音乐 ----------
     把 mp3 放进 music 文件夹，在这里写文件名。
     不想要音乐就写 ""。
     自带的 default.mp3 是原创配乐，可以放心使用。               */
  music: "music/下坠Falling-Corki.mp3",

  /* ---------- ⑪ 开场视频（可选） ----------
     enabled:   true = 打开链接先播放视频；false = 跳过视频直接进主页
     src:       视频文件路径（放在 deploy/videos 文件夹里）
     overlayText / overlayTextEnglish:
                视频上叠加的"默认文案"（0 秒时显示）；
                留空 "" 就不显示。有 timeline 时会被 timeline 里的文案覆盖。
     enterHint: 底部提示用户点进的文字
     music:     视频阶段播放的音乐，留空 "" 表示视频静音
                （进入主页后才会播放上面 ⑩ 的 music）；
                填路径则在你点进视频的那一刻开始播放这段音乐
     musicStartAt: 这段音乐从第几秒开始播放
     fadeOut:   进入时是否淡出视频

     timeline:  【新增】时间轴文案，视频播放到 time 秒就切换到对应文案
                · time 必须升序排列（从小到大）
                · 每一项里只写你想改的字段（overlayText / overlayTextEnglish / enterHint）
                  没写的就沿用当前的值
                · 不想用时间轴，把 timeline 改成 "" 或 [] 即可
  */
  introVideo: {
    enabled: true,
    src: "videos/intro.mp4",
    poster: "videos/intro-poster.jpg", // 视频加载完成前显示的首帧图，留空则不显示
    overlayText: "在这片星空下，\n先祝你生日快乐。",
    overlayTextEnglish: "some people feel like old friends, right away.",
    enterHint: "轻触屏幕 · 接收这份祝福",
    music: "voices/intro-mix.mp3", // 已把「哼唱版(从20s起) + 克隆人声朗读」预混成一条音轨
    musicStartAt: 0,               // 预混音轨本身就从 20s 处开始，所以这里填 0
    fadeOut: true,

    timeline: [
      { time: 2.96, overlayText: "认识不久，\n却已经想认真祝你生日快乐。", overlayTextEnglish: "some people feel like old friends, right away." },
      { time: 6.5,  overlayText: "很高兴认识你。", overlayTextEnglish: "really, truly glad we met." },
      { time: 7.93, overlayText: "穿过整个宇宙，\n赶在你生日之前，把祝福送到。", overlayTextEnglish: "traveled across the universe, just to be here on your day." },
      { time: 12.33, overlayText: "新的一岁，\n愿你被温柔以待。", overlayTextEnglish: "may this new year treat you kindly." },
      { time: 15.06, overlayText: "生日快乐，\n朋友。", overlayTextEnglish: "happy birthday, friend.", enterHint: "轻触屏幕 · 进入我们的宇宙" },
    ],

    // 开场视频里的「人声朗读」——已混进上面的 intro-mix.mp3（单音轨，避免移动端多音频抢占导致视频停住 / BGM 卡顿）
    // 如需改回「人声独立音轨」，把 enabled 改成 true，并把 music 换回 "music/哼唱版.mp3"、musicStartAt 改回 20
    // segments: 按数组顺序连续朗读，一段播完自动接下一段；time 只作备注
    // 音色：MiniMax 克隆音色 ltfriend2026（来自你上传的视频）
    introVoice: {
      enabled: false,
      volume: 0.8,          // 人声相对音量，BGM 不影响
      segments: [
        { time: 0.0,  audio: "voices/intro-0.mp3", text: "在这片星空下，先祝你生日快乐。" },
        { time: 1.5,  audio: "voices/intro-1.mp3", text: "认识不久，却已经想认真祝你生日快乐。" },
        { time: 4.0,  audio: "voices/intro-2.mp3", text: "很高兴认识你。" },
        { time: 7.0,  audio: "voices/intro-3.mp3", text: "穿过整个宇宙，赶在你生日之前，把祝福送到。" },
        { time: 10.5, audio: "voices/intro-4.mp3", text: "新的一岁，愿你被温柔以待。" },
        { time: 14.5, audio: "voices/intro-5.mp3", text: "生日快乐，朋友。" },
      ],
    },
  },

  // 开场视频之后的「四季轮换」星球场景（可单独配音乐、可显示/隐藏）
  seasons: {
    enabled: false,              // false = 跳过四季场景，直接进入主场景
    duration: 26,               // 场景总时长（秒），播完自动进入主场景
    cycle: 6.5,                 // 每个季节的时长（秒），春夏秋冬轮流
    music: "music/default.mp3", // 四季场景单独的音乐，留空 "" 则不播放
    musicStartAt: 0,            // 音乐从第几秒开始
    showCats: true,             // 是否显示草地上的两只小猫
    enterHint: "轻触屏幕 · 继续", // 底部提示文字
  },
};
