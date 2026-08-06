const words = {
  unbelievable: {
    phonetic: "/ˌʌnbɪˈliːvəbl/", part: "adjective · 形容词",
    en: "So surprising, extraordinary, or unlikely that it is difficult to believe.",
    zh: "难以置信的；令人惊讶的；极其出色的",
    example: "The view from the summit was absolutely unbelievable.", exampleZh: "从山顶看到的景色简直令人难以置信。",
    parts: [["prefix", "un-", "not; the opposite of", "不；与……相反"], ["root", "believe", "to accept as true", "相信；认为真实"], ["suffix", "-able", "capable of; fit for", "能够……的；适合……的"]]
  },
  reconstruction: {
    phonetic: "/ˌriːkənˈstrʌkʃən/", part: "noun · 名词",
    en: "The process of building or creating something again after it has been damaged.", zh: "重建；复原；再现",
    example: "The reconstruction of the old theatre took three years.", exampleZh: "这座老剧院的重建耗时三年。",
    parts: [["prefix", "re-", "again; back", "再次；回到"], ["root", "struct", "to build", "建造；构筑"], ["suffix", "-ion", "act, process, or result", "行为、过程或结果"]]
  },
  international: {
    phonetic: "/ˌɪntəˈnæʃənəl/", part: "adjective · 形容词",
    en: "Existing, occurring, or carried on between two or more nations.", zh: "国际的；国际间的",
    example: "The city hosts an international film festival every spring.", exampleZh: "这座城市每年春天都会举办国际电影节。",
    parts: [["prefix", "inter-", "between; among", "在……之间；相互"], ["root", "nation", "a people or country", "民族；国家"], ["suffix", "-al", "relating to", "与……有关的"]]
  },
  preview: {
    phonetic: "/ˈpriːvjuː/", part: "noun / verb · 名词 / 动词",
    en: "An opportunity to see something before it is officially available.", zh: "预览；预演；事先查看",
    example: "We watched a short preview of the new documentary.", exampleZh: "我们观看了这部新纪录片的简短预告。",
    parts: [["prefix", "pre-", "before; in advance", "在……之前；预先"], ["root", "view", "to see; look at", "看；观看"]]
  }
};

const form = document.querySelector("#search-form");
const input = document.querySelector("#word-input");
const definition = document.querySelector("#definition");
const anatomy = document.querySelector("#anatomy");

function render(rawWord) {
  const key = rawWord.trim().toLowerCase();
  const data = words[key];
  if (!data) {
    definition.innerHTML = `<div class="error">暂未收录 <strong>${escapeHtml(key || "这个单词")}</strong><br>请试试下方提示中的示例单词。</div>`;
    anatomy.innerHTML = `<div class="error">收录后将在这里展示完整词素结构。</div>`;
    return;
  }
  definition.innerHTML = `
    <div class="word-title"><h3>${key}</h3><span class="phonetic">${data.phonetic}</span></div>
    <span class="part">${data.part}</span>
    <p class="meaning-en">${data.en}</p><p class="meaning-zh">${data.zh}</p>
    <div class="example"><p class="example-label">EXAMPLE · 例句</p><p class="example-en">“${data.example}”</p><p class="example-zh">${data.exampleZh}</p></div>`;
  const assembled = data.parts.map(([type, value]) => `<span class="${type}-text">${value.replaceAll("-", "")}</span>`).join("");
  const equation = data.parts.map(([, value]) => value).join(" + ");
  anatomy.innerHTML = `
    <div class="assembled"><div class="assembled-word">${assembled}</div><p class="equation">${equation} = ${key}</p></div>
    <div class="morphemes">${data.parts.map(([type, value, en, zh]) => `
      <div class="morpheme"><span class="type ${type}">${type.toUpperCase()}<br>${type === "prefix" ? "前缀" : type === "root" ? "词根" : "后缀"}</span>
      <div><span class="morpheme-value ${type}-text">${value}</span><p>${en}<br>${zh}</p></div></div>`).join("")}</div>`;
}

function escapeHtml(value) { const div = document.createElement("div"); div.textContent = value; return div.innerHTML; }
form.addEventListener("submit", event => { event.preventDefault(); render(input.value); });
document.querySelector(".input-hint").addEventListener("click", event => {
  const match = event.target.textContent.match(/reconstruction|international|preview/);
  if (match) { input.value = match[0]; render(match[0]); }
});
render(input.value);
