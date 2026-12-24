import type { L10n } from "@/content/dictionary";
import { GA_COOKIE } from "@/lib/measure";

/**
 * The privacy page, in the three languages.
 *
 * Every sentence describes what the site really does, read from the code: the
 * numbers here (180 days, the two cookie names) must match public/consent.js,
 * and the 2 months must match the Google Analytics property. `counter` blocks
 * print only when the visit counter is on (src/lib/measure.ts).
 */
export type PrivacyBlock = { h: string; p: string; counter?: true };
export type PrivacyCopy = {
  title: string; description: string; label: string; intro: string; updated: string;
  site: PrivacyBlock[]; gaTitle: string; ga: PrivacyBlock[]; contact: string; settings: string;
};

export const privacy: L10n<PrivacyCopy> = {
  en: {
    title: "Privacy",
    description: "What the Suan Zen Omakase website does with information about your visit, and how to change your mind about cookies.",
    label: "About this website",
    intro: "What this website does with information about your visit, and how to change your mind.",
    updated: "Last updated 25 December 2026",
    site: [
      { h: "Reserving", p: "This website has no form. You reserve by writing to the restaurant on LINE or by calling. What you send there is handled by the restaurant, and LINE’s own policy applies to messages on LINE." },
      { h: "Changing language", p: "When you change language, this tab keeps a short note of where you were reading, so the new page opens at the same place. It is not sent anywhere." },
      { h: "The map", p: "The map under Visit is Google’s own. When you scroll near it, Google receives your IP address and browser, as any website does when it sends you a page, and may set its own cookies, whether or not you accept Google Analytics. Google’s privacy policy applies to the map." },
    ],
    gaTitle: "Cookies and Google Analytics",
    ga: [
      { h: "Only with your yes", p: "This site uses Google Analytics, a service of Google, to count visits and see which pages are read. It runs only if you choose Accept when the site asks, or later under Cookie settings at the foot of every page. If you decline or never answer, it does not run. If your browser sends Global Privacy Control or Do Not Track, the site does not ask and Google Analytics stays off." },
      { h: "The cookies", p: `With your yes, Google Analytics sets two cookies: _ga, a random number that tells one browser from another, and ${GA_COOKIE}, which keeps the current visit together. Each ends 180 days after your last visit. Your answer is kept in this browser for 180 days; then the site asks again.` },
      { h: "What Google Analytics receives", p: "The address of the page you open, with nothing after it; the site you came from; the time; your browser, kind of device, screen size and language; and an approximate location worked out from your IP address, which Google Analytics does not store. It also learns how long a page is open and whether you scroll near its end. It never receives what you write to the restaurant. Nothing is used for advertising." },
      { h: "Counting visits, without cookies", counter: true, p: "Every page also sends a short count to the visit counter of O2 Design Studio, which runs on Cloudflare, so the restaurant can see how many people visit and how many press LINE, call or open the map. It carries only the page, its language, the site you came from and what was pressed; the counter adds your country and kind of device (phone, tablet or computer), and each of these only adds 1 to that day’s totals. No cookie is set, your IP address is not kept, and nothing says who you are. Two small notes in this browser make sure you are counted once: o2c-visit (this visit was already counted; gone when you close the tab) and o2c-day (the day you were last counted; kept until you clear your browser’s data)." },
      { h: "Who decides, and how long it is kept", p: "Suan Zen Omakase decides how this visit data is used. O2 Design Studio, which looks after the website for the restaurant, set up Google Analytics and reads its reports on the restaurant’s behalf. The data is used with your consent under Thailand’s Personal Data Protection Act B.E. 2562 (2019). Google processes it under its data-processing terms, possibly outside Thailand, including in the United States. Google deletes the detailed record after 2 months; the totals in its reports remain." },
      { h: "Changing your mind", p: "Open Cookie settings at the foot of any page and choose Decline: Google Analytics stops at once and its cookies on this site are deleted. You may also complain to Thailand’s Personal Data Protection Committee." },
    ],
    contact: "To see, delete or object to the use of your data, contact the restaurant:",
    settings: "Cookie settings",
  },
  th: {
    title: "ความเป็นส่วนตัว",
    description: "เว็บไซต์สวน เซน โอมากาเสะ ใช้ข้อมูลการเข้าชมของคุณอย่างไร และเปลี่ยนใจเรื่องคุกกี้ได้อย่างไร",
    label: "เกี่ยวกับเว็บไซต์นี้",
    intro: "เว็บไซต์นี้ใช้ข้อมูลการเข้าชมของคุณอย่างไร และเปลี่ยนใจได้อย่างไร",
    updated: "ปรับปรุงล่าสุด 25 ธันวาคม 2569",
    site: [
      { h: "การจอง", p: "เว็บไซต์นี้ไม่มีแบบฟอร์ม การจองทำโดยส่งข้อความถึงร้านทาง LINE หรือโทรหาร้าน ทางร้านเป็นผู้ดูแลข้อมูลที่คุณส่งมา และข้อความทาง LINE อยู่ภายใต้นโยบายของ LINE" },
      { h: "การเปลี่ยนภาษา", p: "เมื่อคุณเปลี่ยนภาษา แท็บนี้จะเก็บบันทึกสั้นๆ ว่าคุณอ่านถึงตรงไหน เพื่อให้หน้าใหม่เปิดที่ตำแหน่งเดิม บันทึกนี้ไม่ถูกส่งไปที่ใด" },
      { h: "แผนที่", p: "แผนที่ในส่วนข้อมูลร้านเป็นของ Google เมื่อคุณเลื่อนมาใกล้แผนที่ Google จะเห็นหมายเลข IP และเบราว์เซอร์ของคุณ เช่นเดียวกับการเปิดเว็บไซต์ทั่วไป และอาจตั้งคุกกี้ของ Google เอง ไม่ว่าคุณจะยอมรับ Google Analytics หรือไม่ แผนที่อยู่ภายใต้นโยบายความเป็นส่วนตัวของ Google" },
    ],
    gaTitle: "คุกกี้และ Google Analytics",
    ga: [
      { h: "ทำงานเมื่อคุณอนุญาตเท่านั้น", p: "เว็บไซต์นี้ใช้ Google Analytics ซึ่งเป็นบริการของ Google เพื่อนับจำนวนการเข้าชมและดูว่าหน้าไหนมีคนอ่าน บริการนี้จะทำงานก็ต่อเมื่อคุณกด “ยอมรับ” ตอนที่เว็บไซต์ถาม หรือเลือกภายหลังใน “ตั้งค่าคุกกี้” ที่ท้ายทุกหน้า หากคุณปฏิเสธหรือไม่ตอบ บริการนี้จะไม่ทำงาน หากเบราว์เซอร์ของคุณส่งสัญญาณ Global Privacy Control หรือ Do Not Track เว็บไซต์จะไม่ถาม และ Google Analytics จะปิดอยู่" },
      { h: "คุกกี้ที่ใช้", p: `เมื่อคุณอนุญาต Google Analytics จะตั้งคุกกี้สองตัว ได้แก่ _ga ซึ่งเป็นตัวเลขสุ่มที่ใช้แยกเบราว์เซอร์หนึ่งออกจากอีกเบราว์เซอร์หนึ่ง และ ${GA_COOKIE} ซึ่งใช้เชื่อมการเข้าชมครั้งปัจจุบันเข้าด้วยกัน คุกกี้แต่ละตัวหมดอายุ 180 วันหลังการเข้าชมครั้งล่าสุดของคุณ ส่วนคำตอบของคุณจะเก็บไว้ในเบราว์เซอร์นี้ 180 วัน แล้วเว็บไซต์จะถามอีกครั้ง` },
      { h: "Google Analytics ได้รับอะไรบ้าง", p: "ที่อยู่ของหน้าที่คุณเปิด โดยตัดทุกอย่างที่ต่อท้ายออก เว็บไซต์ที่คุณมาจาก เวลา เบราว์เซอร์ ประเภทอุปกรณ์ ขนาดหน้าจอ ภาษา และตำแหน่งโดยประมาณที่คำนวณจากหมายเลข IP ของคุณ ซึ่ง Google Analytics ไม่เก็บไว้ นอกจากนี้ยังได้รับว่าคุณเปิดหน้าไว้นานเท่าไรและเลื่อนถึงเกือบท้ายหน้าหรือไม่ แต่จะไม่ได้รับข้อความที่คุณส่งถึงร้าน และไม่มีการใช้เพื่อการโฆษณา" },
      { h: "การนับผู้เข้าชมโดยไม่ใช้คุกกี้", counter: true, p: "ทุกหน้ายังส่งตัวเลขสั้นๆ ไปที่ตัวนับผู้เข้าชมของ O2 Design Studio ซึ่งทำงานบน Cloudflare เพื่อให้ทางร้านรู้ว่ามีคนเข้าเว็บไซต์กี่คน และมีคนกด LINE โทร หรือเปิดแผนที่กี่ครั้ง ข้อมูลที่ส่งมีเพียงหน้าที่เปิด ภาษาของหน้า เว็บไซต์ที่คุณมาจาก และสิ่งที่กด ตัวนับจะเพิ่มประเทศและประเภทอุปกรณ์ (มือถือ แท็บเล็ต หรือคอมพิวเตอร์) แต่ละอย่างเพียงบวกเพิ่มในยอดรวมของวันนั้น ไม่มีการตั้งคุกกี้ ไม่เก็บหมายเลข IP ของคุณ และไม่มีอะไรที่บอกได้ว่าคุณเป็นใคร มีบันทึกเล็กๆ สองอย่างในเบราว์เซอร์นี้เพื่อให้นับคุณเพียงครั้งเดียว ได้แก่ o2c-visit (นับการเข้าชมครั้งนี้แล้ว หายไปเมื่อปิดแท็บ) และ o2c-day (วันที่นับคุณครั้งล่าสุด อยู่จนกว่าคุณจะล้างข้อมูลเบราว์เซอร์)" },
      { h: "ใครเป็นผู้ตัดสินใจ และเก็บไว้นานเท่าไร", p: "สวน เซน โอมากาเสะ เป็นผู้ตัดสินใจว่าจะใช้ข้อมูลการเข้าชมนี้อย่างไร O2 Design Studio ซึ่งดูแลเว็บไซต์ให้ร้าน เป็นผู้ติดตั้ง Google Analytics และดูรายงานแทนร้าน ข้อมูลนี้ใช้โดยอาศัยความยินยอมของคุณตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 Google ประมวลผลข้อมูลตามข้อกำหนดการประมวลผลข้อมูลของ Google ซึ่งอาจทำนอกประเทศไทย รวมถึงในสหรัฐอเมริกา Google จะลบบันทึกโดยละเอียดหลัง 2 เดือน ส่วนยอดรวมในรายงานจะยังอยู่" },
      { h: "เปลี่ยนใจได้ทุกเมื่อ", p: "เปิด “ตั้งค่าคุกกี้” ที่ท้ายหน้าใดก็ได้ แล้วเลือก “ปฏิเสธ” Google Analytics จะหยุดทันที และคุกกี้ของ Google Analytics บนเว็บไซต์นี้จะถูกลบ คุณมีสิทธิร้องเรียนต่อคณะกรรมการคุ้มครองข้อมูลส่วนบุคคลด้วย" },
    ],
    contact: "หากต้องการขอเข้าถึง ขอลบ หรือคัดค้านการใช้ข้อมูลของคุณ ติดต่อร้านได้ที่",
    settings: "ตั้งค่าคุกกี้",
  },
  zh: {
    title: "隐私说明",
    description: "Suan Zen Omakase 网站如何使用您的访问信息，以及如何更改您对 Cookie 的选择。",
    label: "关于本网站",
    intro: "本网站如何使用您的访问信息，以及如何改变主意。",
    updated: "最后更新：2026年12月25日",
    site: [
      { h: "预约", p: "本网站没有表单。您可以通过 LINE 联系餐厅或致电预约。您在那里提供的信息由餐厅处理，LINE 上的消息适用 LINE 自己的政策。" },
      { h: "切换语言", p: "切换语言时，此标签页会保留一条简短记录，记下您读到的位置，以便新页面在同一位置打开。该记录不会发送到任何地方。" },
      { h: "地图", p: "到店信息部分的地图由 Google 提供。当您滚动到地图附近时，Google 会像任何网站向您发送页面时一样收到您的 IP 地址和浏览器信息，并可能设置其自己的 Cookie，无论您是否接受 Google Analytics。地图适用 Google 的隐私政策。" },
    ],
    gaTitle: "Cookie 与 Google Analytics",
    ga: [
      { h: "仅在您同意后运行", p: "本网站使用 Google 提供的 Google Analytics，统计访问次数并了解哪些页面被阅读。只有当您在网站询问时选择“接受”，或之后在每页底部的“Cookie 设置”中选择接受，它才会运行。如果您拒绝或未作回答，它不会运行。如果您的浏览器发送 Global Privacy Control 或 Do Not Track 信号，网站不会询问，Google Analytics 将保持关闭。" },
      { h: "所用的 Cookie", p: `经您同意后，Google Analytics 会设置两个 Cookie：_ga 是一个随机数字，用于区分不同的浏览器；${GA_COOKIE} 用于关联当前这次访问。两者均在您最后一次访问后 180 天失效。您的选择会在此浏览器中保存 180 天，之后网站会再次询问。` },
      { h: "Google Analytics 会收到什么", p: "您打开的页面地址（不含其后附带的任何内容）、您从哪个网站而来、时间、您的浏览器、设备类型、屏幕尺寸和语言，以及根据您的 IP 地址推算的大致位置；Google Analytics 不会保存该 IP 地址。它还会得知页面打开了多久，以及您是否滚动到接近页面底部。它不会收到您写给餐厅的内容。所有数据均不用于广告。" },
      { h: "不使用 Cookie 的访问统计", counter: true, p: "每个页面还会向 O2 Design Studio 运行于 Cloudflare 的访问计数器发送一次简短计数，让餐厅了解有多少人访问，以及有多少人点按 LINE、拨打电话或打开地图。其中只包含所打开的页面、页面语言、您从哪个网站而来以及所点按的内容；计数器会加上您所在的国家和设备类型（手机、平板或电脑），每一项都只会使当天的总数加 1。不设置 Cookie，不保存您的 IP 地址，也没有任何内容能表明您是谁。此浏览器中有两条小记录，确保您只被计数一次：o2c-visit（本次访问已计数，关闭标签页后消失）和 o2c-day（上次为您计数的日期，保留至您清除浏览器数据）。" },
      { h: "由谁决定，保存多久", p: "Suan Zen Omakase 决定如何使用这些访问数据。为餐厅维护网站的 O2 Design Studio 设置了 Google Analytics，并代表餐厅查看报告。我们依据泰国《个人数据保护法》B.E. 2562（2019）并经您同意使用这些数据。Google 按照其数据处理条款处理数据，处理地点可能在泰国境外，包括美国。Google 会在 2 个月后删除详细记录，报告中的汇总数字会保留。" },
      { h: "改变主意", p: "打开任一页面底部的“Cookie 设置”并选择“拒绝”：Google Analytics 会立即停止，其在本网站的 Cookie 也会被删除。您也可以向泰国个人数据保护委员会投诉。" },
    ],
    contact: "如需查看、删除您的数据或反对其使用，请联系餐厅：",
    settings: "Cookie 设置",
  },
};
