// i18n.js — bilingual strings (English / 简体中文).
//
// The extension picks a language once at load time by looking at
// navigator.language: anything starting with "zh" -> Chinese, otherwise English.
// Every piece of user-facing text flows through the `t` object below, so adding
// a third language later only means adding another branch here.

const isZh = /^zh/i.test(navigator.language || "");

// The strings are grouped by where they appear, not by language, so the two
// languages stay side by side and are easy to keep in sync.
const STRINGS = {
  // options.html — the dashboard
  optionsLede: {
    en: "Your reading list and preferences. Click the toolbar icon on any page to save it here; every fifth save books a quiet reading block on your calendar.",
    zh: "这是你的阅读清单和偏好设置。在任意页面点一下工具栏图标即可存到这里；每存够 5 篇，会自动在你的日历上预约一段安静的阅读时间。",
  },
  navReadingList: { en: "Reading list", zh: "阅读清单" },
  navSettings: { en: "Settings", zh: "设置" },
  readingListTitle: { en: "Reading list", zh: "阅读清单" },
  // options.js — dynamic parts of the dashboard
  countSaved: { en: (n) => `${n} saved`, zh: (n) => `已存 ${n} 篇` },
  countUnread: { en: (n) => `${n} unread`, zh: (n) => `${n} 篇未读` },
  emptyTitle: { en: "Nothing saved yet", zh: "还没有收藏" },
  emptyBody: {
    en: "Click the Reading Block icon in your toolbar on any article to save it here.",
    zh: "在任意文章页面点一下工具栏里的 Reading Block 图标，就能存到这里。",
  },
  markUnread: { en: "Mark as unread", zh: "标记为未读" },
  markRead: { en: "Mark as read", zh: "标记为已读" },
  remove: { en: "Remove", zh: "删除" },
  scheduled: { en: "Scheduled", zh: "已排期" },
  savedOn: { en: "saved", zh: "存于" },
  // settings cards
  whenToRead: { en: "When can you read?", zh: "什么时间阅读？" },
  whenToReadNote: {
    en: "Reading Block only books on these days, inside this time window, and only where you have no other events.",
    zh: "Reading Block 只会在这些日子、这个时间段内，且你没有其他日程的时候预约。",
  },
  daysLabel: { en: "Days", zh: "日期" },
  daysHint: { en: "Which days are fair game for a reading block.", zh: "哪些日子可以安排阅读。" },
  windowStartLabel: { en: "Earliest start", zh: "最早开始" },
  windowStartHint: { en: "The block won't start before this time.", zh: "阅读块不会早于这个时间开始。" },
  windowEndLabel: { en: "Latest end", zh: "最晚结束" },
  windowEndHint: { en: "The block will finish by this time.", zh: "阅读块不会晚于这个时间结束。" },
  theBlock: { en: "The reading block", zh: "阅读块" },
  theBlockNote: { en: "How long each session is, and how many saves trigger one.", zh: "每次阅读多长时间，以及攒多少篇触发一次。" },
  blockMinutesLabel: { en: "Block length", zh: "阅读时长" },
  blockMinutesHint: { en: "Minutes set aside for each Focus Reading session.", zh: "每次专注阅读预留的分钟数。" },
  batchSizeLabel: { en: "Saves per block", zh: "每次篇数" },
  batchSizeHint: { en: "How many saved articles make one reading block.", zh: "攒多少篇文章触发一个阅读块。" },
  lookaheadLabel: { en: "Search ahead", zh: "向前查找" },
  lookaheadHint: { en: "How many days forward to look for a free slot.", zh: "向前查看多少天寻找空闲时段。" },
  calendarCard: { en: "Calendar", zh: "日历" },
  calendarNote: {
    en: "Leave the calendar as primary for your main Feishu calendar. The small Reading Block helper on your Mac must be running for blocks to be booked.",
    zh: "日历保持 primary 即使用你的主飞书日历。预约阅读块需要你 Mac 上的 Reading Block 小助手保持运行。",
  },
  eventTitleLabel: { en: "Event title", zh: "日程标题" },
  eventTitleHint: { en: "What the block is called on your calendar.", zh: "这个阅读块在日历上显示的名字。" },
  calendarIdLabel: { en: "Calendar ID", zh: "日历 ID" },
  calendarIdHint: {
    en: '"primary" for your main calendar, or a calendar\'s ID (looks like an email).',
    zh: '填 "primary" 用主日历，或填具体日历 ID（形如邮箱地址）。',
  },
  saveBtn: { en: "Save settings", zh: "保存设置" },
  savedNote: { en: "Saved", zh: "已保存" },
  // weekday labels for the day picker
  dayLabels: {
    en: ["S", "M", "T", "W", "T", "F", "S"],
    zh: ["日", "一", "二", "三", "四", "五", "六"],
  },
  dayNames: {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    zh: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
  },
  // review.html — the end-of-block checklist
  reviewTitle: { en: "How did it go?", zh: "读得怎么样？" },
  reviewIntro: {
    en: "Check off what you finished. Anything you leave unchecked goes back to your list for next time.",
    zh: "勾选你读完的。没勾选的会退回到你的清单里，留到下次。",
  },
  reviewDone: { en: "Done", zh: "完成" },
  reviewClose: { en: "Close", zh: "关闭" },
  reviewEmpty: { en: "Nothing to review here.", zh: "这里没有需要清点的。" },
  // service-worker.js — right-click menu
  menuReadingList: { en: "Reading list", zh: "阅读清单" },
  menuSettings: { en: "Settings", zh: "设置" },
  // service-worker.js — in-page toast (injected onto saved pages)
  toastSaved: { en: "Saved to Reading Block", zh: "已存入 Reading Block" },
  toastBooking: { en: "Booking your reading block…", zh: "正在预约阅读块…" },
  toastBooked: { en: "Reading block booked", zh: "阅读块已预约" },
  toastUndo: { en: "Undo", zh: "撤销" },
  toastBookingUndone: { en: "Booking undone", zh: "已撤销预约" },
  toastRemoved: { en: "Removed", zh: "已移除" },
  toastBookFailed: { en: "Couldn't book a block", zh: "预约阅读块失败" },
  toastAtTime: { en: "at", zh: "" }, // English joins day+time with "at"; Chinese doesn't
};

// Resolve one key to a string for the active language. Function-valued strings
// (like the list counts) are returned as-is so the caller can invoke them.
function pick(entry) {
  if (!entry) return "";
  return isZh ? entry.zh : entry.en;
}

// Public handle. `t.key` gives a string; `t.fn(x)` calls a function string.
export const t = new Proxy(
  {},
  {
    get(_target, key) {
      const entry = STRINGS[key];
      if (entry == null) return undefined;
      const value = isZh ? entry.zh : entry.en;
      return value;
    },
  }
);

// The active language code, in case other modules want to branch on it.
export const lang = isZh ? "zh" : "en";
