export const dishes = [
  {id:'steak',name:'香草慢烤肋排',price:168,image:'steak',category:'main',tag:'主厨拿手',description:'精选猪肋排 / 迷迭香 / 时蔬',detail:'以迷迭香与海盐轻轻调味，将猪肋排慢烤至熟透、软嫩，刷上自制烤肉酱，配当季蔬菜与薯条。焦香外皮下，是一口饱满的肉香。',allergens:'烤肉酱含大豆与小麦；配菜可能含乳制品。',meta:'香草慢烤 · 软嫩入味'},
  {id:'pasta',name:'罗勒青酱意面',price:78,image:'pasta',category:'main',tag:'人气之选',description:'鲜罗勒 / 帕尔马干酪 / 松子',detail:'新鲜罗勒、松子与橄榄油打成青酱，裹住恰好弹牙的意面，最后撒上帕尔马干酪。清新草木香，是一口刚刚好的满足。',allergens:'含小麦、乳制品和坚果。',meta:'现做青酱 · 清新鲜香'},
  {id:'salad',name:'时蔬谷物沙拉',price:58,image:'salad',category:'starter',tag:'轻盈一餐',description:'当季蔬菜 / 杂粮 / 柑橘油醋汁',detail:'选当季爽脆蔬菜，与谷物、果蔬一起拌入自制柑橘油醋汁。酸甜清爽，可以作为开胃前菜，也适合一个人的轻盈午餐。',allergens:'含谷物；如有坚果或其他过敏，请提前告知。',meta:'当季鲜蔬 · 自然轻盈'},
  {id:'dessert',name:'莓果奶油甜点',price:42,image:'dessert',category:'sweet',tag:'甜蜜收尾',description:'鲜莓果 / 轻奶油 / 手作甜点',detail:'以时令莓果搭配轻盈奶油，保留水果的酸甜与自然香气。留一点胃口，让一餐在温柔的甜味里结束。',allergens:'含乳制品、鸡蛋与小麦。',meta:'手作甜点 · 酸甜细腻'},
  {id:'drinks',name:'山野果香特调',price:36,image:'drinks',category:'sweet',tag:'无酒精',description:'鲜果 / 气泡水 / 清新草本',detail:'鲜果与草本的香气融进清爽气泡中，冰凉、轻盈、不含酒精。水果随时令调整，每次来都可能遇见新的味道。',allergens:'如对柑橘或草本过敏，请提前告知。',meta:'鲜果调制 · 轻松微泡'}
];

export const categories = [
  { id: 'signature', label: '主厨推荐' },
  { id: 'main', label: '暖心主菜' },
  { id: 'starter', label: '轻食前菜' },
  { id: 'sweet', label: '甜点与饮品' },
];

export const categoryNames = Object.fromEntries(categories.map(item => [item.id, item.label]));
