// assets/content-map.js

const contentMap = {
  sections: [
    {
      id: "home",
      title: "首页",
      keywords: ["赏金女王", "首页", "游戏推荐"],
      items: [
        { name: "热门活动", url: "https://web-bqqueen.com/promotions" },
        { name: "最新公告", url: "https://web-bqqueen.com/news" }
      ]
    },
    {
      id: "games",
      title: "游戏专区",
      keywords: ["赏金女王", "老虎机", "棋牌", "电玩"],
      items: [
        { name: "赏金女王 经典版", url: "https://web-bqqueen.com/game/bounty-queen" },
        { name: "赏金女王 豪华版", url: "https://web-bqqueen.com/game/bounty-queen-deluxe" },
        { name: "黄金矿工", url: "https://web-bqqueen.com/game/gold-miner" }
      ]
    },
    {
      id: "support",
      title: "客服支持",
      keywords: ["帮助", "FAQ", "咨询", "赏金女王"],
      items: [
        { name: "常见问题", url: "https://web-bqqueen.com/faq" },
        { name: "在线客服", url: "https://web-bqqueen.com/contact" }
      ]
    }
  ],
  
  tags: [
    { label: "热门", color: "red" },
    { label: "新游", color: "blue" },
    { label: "推荐", color: "green" },
    { label: "福利", color: "gold" }
  ]
};

/**
 * 根据关键词过滤内容分区
 * @param {string} query - 搜索关键词
 * @returns {Array} 匹配的分区列表
 */
function searchSections(query) {
  if (!query || typeof query !== "string") return [];
  
  const lowerQuery = query.toLowerCase().trim();
  const results = [];

  for (const section of contentMap.sections) {
    // 检查分区标题
    if (section.title.toLowerCase().includes(lowerQuery)) {
      results.push(section);
      continue;
    }

    // 检查关键词列表
    const keywordMatch = section.keywords.some(keyword =>
      keyword.toLowerCase().includes(lowerQuery)
    );
    if (keywordMatch) {
      results.push(section);
      continue;
    }

    // 检查子项目名称
    const itemMatch = section.items.some(item =>
      item.name.toLowerCase().includes(lowerQuery)
    );
    if (itemMatch) {
      results.push(section);
    }
  }

  return results;
}

/**
 * 获取所有分区的扁平化项目列表
 * @returns {Array} 所有项目
 */
function getAllItems() {
  const allItems = [];
  for (const section of contentMap.sections) {
    for (const item of section.items) {
      allItems.push({
        ...item,
        sectionId: section.id,
        sectionTitle: section.title
      });
    }
  }
  return allItems;
}

// 示例：搜索包含“赏金女王”的分区
const exampleResults = searchSections("赏金女王");
console.log("搜索'赏金女王'结果:", exampleResults.map(s => s.title));

// 导出供其他模块使用
if (typeof module !== "undefined" && module.exports) {
  module.exports = { contentMap, searchSections, getAllItems };
}