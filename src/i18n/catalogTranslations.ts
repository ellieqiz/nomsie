import type { MenuDish, Restaurant } from '../types';

/**
 * Chinese display names for Singapore malls & hubs.
 */
const MALL_NAME_ZH: Record<string, string> = {
  'Jurong Point': '裕廊坊 Jurong Point',
  Westgate: '西城 Westgate',
  JEM: 'JEM 商场',
  'Bugis Junction': '白沙浮广场 Bugis Junction',
  'ION Orchard': '爱雍·乌节 ION Orchard',
  'Plaza Singapura': '狮城大厦 Plaza Singapura',
  'Tampines Mall': '淡滨尼广场 Tampines Mall',
  'Jewel Changi Airport': '星耀樟宜 Jewel',
  VivoCity: '怡丰城 VivoCity',
  'Tiong Bahru Plaza': '中峇鲁广场 Tiong Bahru Plaza',
};

/**
 * Authentic Singapore Chinese names for restaurants & food court stalls
 * (matched by normalized English/mixed brand name so multi-branch chains translate automatically).
 */
const RESTAURANT_NAME_ZH: Record<string, string> = {
  'Xin Yuan Ji Fish Soup 新源记': '新源记鱼汤 (Xin Yuan Ji)',
  'Ramen Hitoyoshi 一吉拉面': '一吉拉面 (Ramen Hitoyoshi)',
  'Nam Nam Noodle Bar': '南南越式河粉 (Nam Nam)',
  'Encik Tan': '陈先生本地美食 (Encik Tan)',
  'Nakhon Kitchen': '那空泰式料理 (Nakhon Kitchen)',
  'A-One Claypot House': '一品砂锅之家 (A-One)',
  'Suki-Ya Kin Hotpot': '寿喜屋火锅 (Suki-Ya Kin)',
  'Xiang Xiang Hunan Cuisine 湘香湖南菜': '湘香湖南菜 (Xiang Xiang)',
  'Astons Specialities': 'Astons 西餐扒房',
  'Prata Wala': 'Prata Wala 印度煎饼与香饭',
  'Genki Sushi': '元气寿司 (Genki Sushi)',
  'Kko Kko Na Ra Korean Kitchen': '咕咕那拉韩式炸鸡 (Kko Kko Na Ra)',
  'Toast Box & Local Kitchen': '土司工坊 (Toast Box)',
  'Din Tai Fung 鼎泰丰': '鼎泰丰 (Din Tai Fung)',
  'Beauty in The Pot 美滋锅': '美滋锅 (Beauty in The Pot)',
  'Marché Mövenpick': 'Marché 瑞士市集餐厅',
  'Sama Sama Tandoor & Biryani': 'Sama Sama 印度烤鸡与香饭',
  'Ma Maison Kitchen': 'Ma Maison 日式洋食',
  'O.BBa Jjajang & Stew': 'O.BBa 韩式炸酱面',
  'Bugis Fish Soup & Local Bowl': '武吉士鲜鱼汤',
  'So Pho': 'So Pho 越式河粉',
  'Violet Oon Kitchen': '温美玉娘惹餐厅 (Violet Oon)',
  'Haidilao Hot Pot 海底捞': '海底捞火锅 (Haidilao)',
  'Nana Original Thai Food': '娜娜正宗泰餐 (Nana Thai)',
  'Collin’s Grille': 'Collin’s 西餐扒房',
  "Collin's Grille": 'Collin’s 西餐扒房',
  'Seoul Yummy': '首尔美味韩餐 (Seoul Yummy)',
  'Fish & Soup Co. 鲜鱼汤': '鲜鱼汤 (Fish & Soup Co.)',
  'Kam’s Roast 甘牌烧味': '甘牌烧味 (Kam’s Roast)',
  'Tsuta Japanese Soba Noodles 蔦': '茑拉面 (Tsuta)',
  'Le Shrimp Ramen 乐虾拉面': '乐虾拉面 (Le Shrimp Ramen)',
  'Fish & Co. Waterfront': 'Fish & Co. 海鲜西餐',
  'Tiong Bahru Hainanese Chicken Rice': '中峇鲁海南鸡饭',
  'Mrs Pho House': '越南妈妈河粉 (Mrs Pho)',
  'WOK HEY': 'WOK HEY 锅气炒饭',
  'Zhang Liang Malatang 张亮麻辣烫': '张亮麻辣烫 (Zhang Liang)',
  "LeNu Chef Wai's Noodle Bar 乐牛私房面家": '乐牛私房面家 (LeNu)',
  'Canton Paradise 乐天小香港': '乐天小香港 (Canton Paradise)',
  'Song Fa Bak Kut Teh 松发肉骨茶': '松发肉骨茶 (Song Fa)',
  'Tanyu Grilled Fish 探鱼': '探鱼烤鱼 (Tanyu)',
  'Paradise Dynasty 乐天皇朝': '乐天皇朝 (Paradise Dynasty)',
  'PUTIEN 莆田': '莆田餐厅 (PUTIEN)',
  'Tim Ho Wan 添好运': '添好运点心 (Tim Ho Wan)',
  'Dian Xiao Er 店小二': '店小二药材烤鸭 (Dian Xiao Er)',
  'Soup Restaurant 三盅两件': '三盅两件 (Soup Restaurant)',
  'YUN NANS 云海肴': '云海肴云南菜 (YUN NANS)',
  'Sanook Kitchen': '萨努克泰餐 (Sanook Kitchen)',
  'Crystal Jade Hong Kong Kitchen 翡翠小厨': '翡翠小厨 (Crystal Jade)',
  'Crystal Jade La Mian Xiao Long Bao 翡翠拉面小笼包': '翡翠拉面小笼包 (Crystal Jade)',
  'Tiong Bahru Pau & Dim Sum 中峇鲁包点': '中峇鲁包点 (Tiong Bahru Pau)',
  ThaiExpress: '泰快泰式料理 (ThaiExpress)',
  'Seoul Garden HotPot': '首尔花园韩式火锅 (Seoul Garden)',
  'Jinjja Kitchen': 'Jinjja 韩式厨房',
  'Jinjja Chicken': 'Jinjja 韩式炸鸡',
  Greendot: '绿点素食 (Greendot)',
  'Ichiban Boshi': '一番星日料 (Ichiban Boshi)',
  'Seorae Jib Korean Charcoal BBQ': '喜来稀肉韩式烤肉 (Seorae Jib)',
  'Seorae Korean Charcoal BBQ': '喜来稀肉韩式烤肉 (Seorae)',
  'Itacho Sushi': '板长寿司 (Itacho Sushi)',
  'Plain Vanilla Bistro': 'Plain Vanilla 轻食早午餐',
  Sushiro: '寿司郎 (Sushiro)',
  'Five Guys': 'Five Guys 现做汉堡',
  'Shake Shack': 'Shake Shack 招牌汉堡',
  'Mincheng Bibimbap': '米村拌饭 (Mincheng Bibimbap)',
  'Damansara Chilli Pan Mee': '白沙罗辣椒板面 (Damansara Chilli Pan Mee)',
  'Penang Gurney Drive Hokkien Mee': '槟城福建虾面 (Penang Hokkien Mee)',
  'Petaling Street Famous Claypot Chicken Rice': '茨厂街驰名瓦煲鸡饭',
  'Petaling Street Claypot Chicken Rice': '茨厂街驰名瓦煲鸡饭',
  'Petaling Street Claypot Rice': '茨厂街驰名瓦煲鸡饭',
  'Soup Guru': '煲汤达人 · 老火汤 (Soup Guru)',
  'Original Fish Village': '鱼乡鲜鱼汤 (Original Fish Village)',
  'Mei Shi Quan Fried Hokkien Mee': '美食泉炒福建面',
  "SteamLiu's 蒸浏记 · 浏阳蒸菜 (小碗菜)": '蒸浏记 · 浏阳蒸菜（思家客小碗菜）',
  'Blanco Court Beef Noodles': '白兰阁街牛肉面 (Blanco Court)',
  'Hennessy Duck': '轩记药材烤鸭 (Hennessy Duck)',
  'Mama PUTIEN 莆田妈妈': '莆田妈妈 (Mama PUTIEN)',
  'Penang Char Kway Teow': '槟城炒粿条 (Penang Char Kway Teow)',
  'KL Traditional Claypot Chicken Rice': '茨厂街驰名瓦煲鸡饭',
  "Yang's Dumpling 杨家生煎": '杨家生煎 (Yang’s Dumpling)',
  'LiXin Teochew Fishball Noodles 立兴潮州鱼圆面': '立兴潮州鱼圆面 (LiXin)',
  'Guan Chee Roasted Meats': '冠记港式烧腊 (Guan Chee)',
  'Wang Ha Ha Big Prawn Noodle': '旺哈哈大虾面 (Wang Ha Ha)',
  'Hawker Chan 了凡油鸡饭面': '了凡油鸡饭面 (Hawker Chan)',
  'Shi Hui Yuan Hor Fun 实惠园': '实惠园驰名滑蛋河粉',
  'Nasi Lemak Ayam Taliwang': '烤鸡椰浆饭 (Nasi Lemak Ayam Taliwang)',
  'Riverside Indonesian BBQ': '河畔印尼炭烤 (Riverside BBQ)',
  'Koo Kee Yong Tow Foo Mee 高记酿豆腐面': '高记酿豆腐面 (Koo Kee)',
  'Na Na Homemade Curry 南南家咖喱': '南南家咖喱 (Na Na Curry)',
  'Ai Shan Claypot Rice': '爱山港式煲仔饭 (Ai Shan)',
  'Feng Xiang Bak Kut Teh 丰香肉骨茶': '丰香巴生肉骨茶 (Feng Xiang)',
  'Sergeant Hainanese Chicken Rice': '沙展海南鸡饭 (Sergeant)',
  'Pin Wei Hong Kong Chee Cheong Fun 品味港式猪肠粉': '品味港式猪肠粉 (Pin Wei)',
  'Lau Di Fang Scissors Cut Curry Rice': '老地方剪刀剪咖喱饭',
  'Hajah Maimunah Nasi Padang': 'Hajah Maimunah 马来巴东饭',
};

/**
 * Complete Chinese translations for all curated dish names.
 */
const DISH_NAME_ZH: Record<string, string> = {
  // Xin Yuan Ji
  'Batang Sliced Fish Soup': '马鲛鱼片汤',
  'Fried Fish Soup': '炸鱼汤',
  'Teochew Batang Sliced Fish Soup': '潮州马鲛鱼片汤',
  'Double Fish Soup': '双鱼汤（鱼片+炸鱼）',
  'Set A': '双人/精选鱼汤套餐 A',
  'Set B': '双人/精选鱼汤套餐 B',
  'Thick Bee Hoon Bowl': '粗米粉',
  'Steamed Fragrant Rice': '香米白饭',

  // Ramen Hitoyoshi
  'Signature Tonkotsu Ramen': '招牌豚骨拉面',
  'Spicy Red Miso Ramen': '香辣红味噌拉面',
  'Yuzu Shio Clear Ramen': '柚子盐味清汤拉面',
  'Pan-Seared Pork Gyoza (5 pcs)': '日式煎饺（5只）',

  // Nam Nam / Pho
  'Pho Australian Beef Slices': '澳洲鲜牛肉河粉',
  'Pho Chicken & Fresh Herbs': '香草嫩鸡河粉',
  'Lemongrass Chicken Banh Mi': '香茅烤鸡越式法棍',
  'Sliced Beef & Brisket Pho': '牛腩牛肉片河粉',
  'Prawn & Mango Summer Rolls Set': '鲜虾芒果米纸卷套餐',
  'Mama’s Special Beef Pho': '招牌牛杂牛肉河粉',
  'Fresh Prawn & Herb Summer Rolls': '鲜虾香草米纸卷',
  'Sliced Beef & Beef Ball Pho': '牛肉片牛丸河粉',
  'Grilled Lemongrass Chicken Vermicelli': '香茅烤鸡干捞檬粉',

  // Encik Tan / Local
  'Signature Wanton Noodles': '招牌云吞面',
  'Rich Coconut Laksa': '香浓椰浆叻沙',
  'Crispy Chicken Cutlet Curry Rice': '酥脆鸡排咖喱饭',
  'Traditional Mee Rebus Set': '传统马来卤面套餐',
  'Traditional Kaya Toast & Soft Eggs': '传统咖椰吐司配半熟蛋',

  // Thai
  'Thai Basil Minced Chicken Rice': '泰式打抛鸡肉碎饭',
  'Thai Basil Chicken Rice': '泰式罗勒炒鸡肉饭',
  'Clear Seafood Tom Yum Soup': '清汤海鲜冬阴功',
  'Chargrilled Honey Pork Neck': '炭烤蜜汁猪颈肉',
  'Tamarind Prawn Pad Thai': '罗望子鲜虾泰式炒河粉',
  'Pad Kra Pao Chicken Rice': '泰式打抛鸡饭',
  'Prawn Pad Thai': '鲜虾泰式炒河粉',
  'Classic Prawn Pad Thai': '经典鲜虾泰式炒河粉',
  'Classic Seafood Pad Thai': '经典海鲜泰式炒河粉',
  'Green Curry Chicken with Jasmine Rice': '青咖喱鸡配茉莉香饭',
  'Seafood Tom Yum Noodle Soup': '海鲜冬阴功汤面',
  'Pineapple Fried Rice with Chicken Floss': '鸡肉松菠萝炒饭',

  // A-One Claypot
  'Dried Scallop & Sliced Fish Porridge': '干贝鲜鱼片砂锅粥',
  'Double-Boiled Herbal Chicken Soup': '药材炖鸡汤',
  'Sesame Oil Claypot Chicken Rice': '麻油砂锅鸡饭',

  // Hotpot & Malatang
  'Classic Shabu-Shabu Lunch Set': '经典日式涮涮锅午市套餐',
  'Kimchi & Soy Milk Twin Hotpot': '泡菜豆乳鸳鸯锅',
  'Beauty Collagen Twin Pot Set': '胶原蛋白养生鸳鸯锅',
  'Signature Ebiko Prawn Paste Platter': '招牌鱼籽虾滑拼盘',
  'Tomato & Three-Delicacy Twin Hotpot': '番茄三鲜鸳鸯锅',
  'Sichuan Mala Seafood Hotpot Set': '川味麻辣海鲜火锅套餐',
  'Classic Bone Broth Malatang Bowl': '经典骨汤麻辣烫',
  'Sweet Tomato Malatang with Seafood': '浓郁番茄海鲜麻辣烫',
  'Sichuan Mala Ban (Dry Tossed)': '川味干拌麻辣拌',
  'Kimchi Jigae Chicken HotPot': '韩式泡菜嫩鸡小火锅',
  'Individual Army Stew Hotpot': '单人部队锅',

  // Hunan / Xiang Xiang
  'Hunan Stir-Fried Pork with Wuchang Rice': '湖南辣椒炒肉配五常米饭',
  'Hunan Stir-Fried Pork with Green Chilli & Rice': '青椒辣椒炒肉配米饭',
  'Golden Broth Poached Seabass': '金汤酸菜鲈鱼',

  // Western / Burgers
  'Chargrill Chicken with Two Sides': '炭烤鸡扒配两道配菜',
  'Herb-Crusted Grilled Salmon': '香草烤三文鱼',
  'Signature Grilled Chicken Chop': '招牌香烤鸡扒',
  'Pan-Seared Norwegian Salmon': '香煎挪威三文鱼',
  'Pan-Seared Atlantic Salmon': '香煎大西洋三文鱼',
  'Swiss Rösti & Herb-Grilled Chicken': '瑞士薯饼配香草烤鸡',
  'Wild Forest Mushroom Soup & Sourdough': '野菌浓汤配酸种面包',
  'Demi-Glace Grilled Hamburg Steak': '日式多蜜酱汉堡排',
  'Silky Japanese Omurice': '滑蛋日式蛋包饭',
  'Herb-Roasted Chicken & Farro Grain Bowl': '香草烤鸡谷物轻食碗',
  'Little Cheeseburger & Cajun Fries': '经典芝士牛肉汉堡配卡真薯条',
  'Single ShackBurger & Crinkle Fries': '招牌牛肉堡配波浪薯条',
  'Grilled Mediterranean Salmon': '地中海烤三文鱼',
  'Peri-Peri Grilled White Fish': '霹雳香辣烤鱼排',

  // Indian & Malay
  'Hyderabadi Chicken Dum Biryani': '海得拉巴鸡肉黄姜香饭',
  'Chicken Dum Biryani Set': '印度鸡肉香饭套餐',
  'Chicken Dum Briyani Set': '印度鸡肉香饭套餐',
  'Chicken Dum Briyani with Raita': '印度鸡肉香饭配酸奶酱',
  'Tandoori Chicken & Garlic Naan Set': '坦都里烤鸡配蒜香烤饼',
  'Tandoori Chicken Tikka Platter': '坦都里炭烤鸡块拼盘',
  'Crispy Egg & Plain Prata Set': '酥脆鸡蛋煎饼套餐',
  'Crispy Egg & Plain Prata with Curry': '鸡蛋印度煎饼配咖喱',
  'Butter Chicken & Garlic Naan Set': '黄油咖喱鸡配蒜香烤饼',
  'VO Signature Dry Laksa': '招牌干炒娘惹叻沙',
  'Beef Rendang with Fragrant Rice': '仁当牛肉配香饭',
  'Signature Ayam Taliwang Nasi Lemak': '招牌香烤鸡椰浆饭',
  'Ayam Panggang Grilled Chicken Rice Set': '印尼炭烤鸡饭套餐',
  'Beef Rendang & Sayur Lodeh Rice Set': '仁当牛肉咖喱蔬菜饭',

  // Japanese
  'Aburi Salmon Mentai Rice Bowl': '炙烧明太子三文鱼盖饭',
  'Light Seasonal Nigiri Set (8 pcs)': '时令手握寿司拼盘（8贯）',
  'Grilled Saba Shioyaki Set': '盐烤青花鱼定食',
  'Nabeyaki Tempura Udon': '锅烧天妇罗乌冬面',
  'Roasted Salmon & Ikura Don': '炙烤三文鱼籽盖饭',
  'Chef’s Salmon & Tuna Sushi Selection': '主厨三文鱼金枪鱼寿司拼盘',
  'Seared Salmon Mentaiko & Udon Combo': '炙烧明太子三文鱼配乌冬面',
  'Truffle Shoyu Soba Ramen': '黑松露酱油拉面',
  'Kurobishio Creamy Tonkotsu': '黑蒜浓汤豚骨拉面',

  // Korean
  'Seafood Sundubu Jjigae': '海鲜嫩豆腐锅',
  'Chargrilled Soy Garlic Chicken Set': '酱油蒜香烤鸡套餐',
  'Smoky Seafood Jjamppong': '火气海鲜辣汤面',
  'Classic Black Bean Jjajangmyeon': '经典韩式黑豆炸酱面',
  'Classic Jjajangmyeon': '经典韩式炸酱面',
  'Sizzling Dolsat Chicken Bibimbap': '滋滋石锅鸡肉拌饭',
  'Bulgogi Beef Stone-Pot Bibimbap': '烤牛肉石锅拌饭',
  'Dolsot Beef Bulgogi Bibimbap': '烤牛肉石锅拌饭',
  'Signature Beef Stone-Pot Bibimbap': '招牌牛肉石锅拌饭',
  'Beef Bulgogi Bibimbap': '韩式烤牛肉拌饭',
  'Soy Garlic Korean Chicken Set': '蒜香酱油韩式炸鸡饭',
  'Soy Garlic Chicken Wings Rice Set': '蒜香酱油鸡翅饭套餐',
  'Yangnyeom Crispy Chicken Rice Set': '甜辣脆皮炸鸡饭套餐',
  'Kimchi Jjigae & Grilled Pork Set': '泡菜汤配烤猪肉套餐',

  // Chinese Chains (DTF, LeNu, Canton Paradise, Song Fa, Tanyu, Paradise Dynasty, PUTIEN, Tim Ho Wan, Dian Xiao Er, Soup Restaurant, YUN NANS, Crystal Jade, WOK HEY)
  'Noodles with Minced Pork & Mushroom': '香菇肉燥干拌面',
  'Pork Chop Egg Fried Rice': '排骨蛋炒饭',
  'Steamed Chicken Soup': '元盅鸡汤',
  'Noodles with Spicy Sesame & Peanut Sauce': '辣味麻酱拌面',
  'Steamed Chicken Soup & Xiao Long Bao': '元盅鸡汤配小笼包',
  'Clear Sliced Fish Bee Hoon': '清汤鲜鱼片米粉',
  'Fish & Silken Tofu Soup with Rice': '嫩豆腐鱼片汤配米饭',
  'Fresh Batang Fish Soup': '鲜马鲛鱼汤',
  'Milky XO Fish Bee Hoon': '奶白 XO 鱼头米粉',
  'Signature Roast Duck Rice': '招牌烧鸭饭',
  'Caramelized Char Siu Wanton Noodles': '蜜汁叉烧云吞面',
  'Trio Prawn Broth Ramen': '三鲜大虾浓汤拉面',
  'Chilli Vinaigrette Prawn Dumpling Noodles': '红油鲜虾抄手拌面',
  'Signature Poached Chicken Rice Set': '招牌白斩鸡饭套餐',
  'Golden Roasted Chicken Rice & Kai Lan': '金黄烧鸡饭配芥兰',
  'Egg Fried Rice with Grilled Chicken': '烤鸡蛋炒饭',
  'Shanghai Fried Rice with Prawns': '鲜虾上海炒饭',
  'Fresh Ramen with Braised Beef': '红烧牛肉炒拉面',
  'Seasoned Wok Udon with Prawns': '鲜虾锅气炒乌冬',
  'Braised Beef Brisket La Mian': '红烧牛腩拉面',
  'Dry Tossed Pork Wanton La Mian': '红油云吞干拌拉面',
  'Braised Beef Tendon & Brisket La Mian': '红烧牛筋牛腩拉面',
  'Preserved Vegetable & Fish Fillet La Mian': '雪菜鱼片拉面',
  'Signature Wanton Noodle Soup': '招牌港式鲜虾云吞面',
  'Century Egg & Lean Pork Congee': '皮蛋瘦肉粥',
  'BBQ Char Siew & Roast Duck Rice': '叉烧烧鸭双拼饭',
  'Pork Ribs Soup with Jasmine Rice': '招牌排骨肉骨茶配白饭',
  'Signature Pork Ribs Soup with Rice': '招牌龙骨肉骨茶配米饭',
  'Braised Pig’s Trotter Rice Set': '卤猪脚饭套餐',
  'Sliced Pork Belly & Fish Maw Soup': '五花肉鱼鳔汤',
  'Grilled Limbo Fish with Fresh Green Pepper': '鲜青椒烤凌波鱼',
  'Savory Roasted Garlic Grilled Fish': '酱香蒜蓉烤鱼',
  'La Mian with Pork Chop in Signature Soup': '招牌猪扒汤拉面',
  'Specialty Dynasty Xiao Long Bao (8 pcs)': '招牌八色皇朝小笼包（8只）',
  'Spicy Szechuan Dan Dan La Mian': '川味担担拉面',
  'Szechuan Dan Dan La Mian': '四川担担拉面',
  'Steamed Shanghai Xiao Long Bao & Noodle Set': '上海小笼包配汤面套餐',
  'PUTIEN Lor Mee': '莆田卤面',
  'PUTIEN Signature Lor Mee': '莆田招牌卤面',
  'Fried Heng Hwa Bee Hoon': '兴化炒米粉',
  'Baked BBQ Pork Buns & Har Gow Set': '酥皮焗叉烧包配鲜虾饺',
  'Baked BBQ Pork Buns & Siew Mai Set': '酥皮焗叉烧包配烧卖',
  'Steamed Chicken & Shiitake Mushroom Rice': '北菇滑鸡蒸饭',
  'Pork Congee with Century & Salted Egg': '皮蛋咸蛋瘦肉粥',
  'Angelica Herb Roast Duck Rice Set': '当归药材烤鸭饭套餐',
  'Herbal Roast Duck Individual Set': '单人药材烤鸭套餐',
  'Double-Boiled Lotus Root & Pork Rib Soup Set': '莲藕排骨老火汤套餐',
  'Double-Boiled Old Cucumber Pork Rib Soup Set': '老黄瓜排骨汤套餐',
  'Fish Maw & Mushroom Thick Soup Set': '鱼鳔菌菇羹套餐',
  'Wheatgrass Tofu & Soup Rice Set': '小麦草豆腐老火汤饭',
  'Samsui Ginger Chicken Bento Set': '招牌三水姜蓉鸡套餐',
  'Double-Boiled Watercress Honey Date Soup with Rice': '西洋菜蜜枣老火汤配饭',
  'Steam Pot Chicken Soup with Rice': '云南汽锅鸡汤配米饭',
  'Yunnan Rice Noodles in Spicy Beef Broth': '酸辣牛肉云南过桥米线',
  'Hong Kong Prawn Wanton Noodle Soup': '港式鲜虾云吞面',
  'Sampan Congee with Sliced Fish & Peanuts': '艇仔鱼片粥',
  'Roast Duck & Honey Char Siew Rice': '烧鸭蜜汁叉烧饭',
  'Char Siew Pau & Steamed Siew Mai Combo': '叉烧包配蒸烧卖拼盘',
  'Lor Mai Gai & Fan Choy Set': '糯米鸡配饭菜套餐',
  "Rendang Lion's Mane Mushroom Bento": '仁当猴头菇素食便当',
  'Angelica Herbal Noodles': '当归药材素面',

  // Food Court Stalls across 10 malls
  'Signature Dry Chilli Pan Mee': '招牌干捞辣椒板面',
  'Traditional Soup Pan Mee': '传统江鱼仔清汤板面',
  'Penang Prawn Hokkien Mee': '槟城福建虾面',
  'Traditional Claypot Chicken Rice': '传统腊味瓦煲鸡饭',
  'Hakka Ginger Wine Chicken Soup Set': '客家姜酒鸡汤套餐',
  'Hakka Lei Cha Brown Rice': '客家擂茶糙米饭',
  'Twin Fish Bee Hoon Soup': '双鱼片米粉汤',
  'Wok-Fried Hokkien Prawn Mee': '锅气炒福建虾面',
  'Steamed Chopped Chilli Pork & Egg Mini Bowls with Rice': '剁椒排骨蒸蛋小碗菜配饭',
  'Steamed Minced Pork Egg & Taro Ribs Mini Bowl Set': '肉饼蒸蛋配香芋排骨小碗菜',
  'Sliced Beef & Beef Ball Dry Kway Teow': '牛肉片牛丸干捞粿条',
  'Dang Gui Roast Duck Rice': '当归烤鸭饭',
  'Fujian Seafood Lor Mee': '福建海鲜卤面',
  'Penang Wok-Hei Char Kway Teow': '槟城锅气炒粿条',
  'Claypot Chicken & Chinese Sausage Rice': '腊肠滑鸡瓦煲饭',
  'Signature Pan-Fried Pork Sheng Jian Bao (4 pcs)': '招牌鲜肉生煎包（4只）',
  'Signature Fishball Mee Pok Dry': '招牌干捞鱼圆面薄',
  'Handcrafted Fishball Mee Pok': '手工鱼圆面薄',
  'Fishball & Fishcake Mee Pok': '鱼圆鱼饼面薄',
  'Char Siew & Roast Duck Rice': '叉烧烧鸭饭',
  'Big Prawn & Pork Ribs Noodle Soup': '大虾排骨汤面',
  'Soya Sauce Chicken Rice': '招牌油鸡饭',
  'Herbal Braised Chicken & Duck Hor Fun': '药材卤鸡鸭滑河粉',
  'Mixed Beef Dry Thick Bee Hoon': '牛杂牛肉干捞粗米粉',
  'Signature Yong Tow Foo Set with Noodles': '招牌酿豆腐配肉燥干面',
  'Signature Curry Chicken with Rice': '招牌咖喱鸡配米饭',
  'Lup Cheong & Chicken Claypot Rice': '腊肠滑鸡煲仔饭',
  'Klang Herbal Bak Kut Teh with Rice': '巴生药材肉骨茶配米饭',
  'Fresh Prawn Chee Cheong Fun': '港式鲜虾猪肠粉',
  'Crispy Pork Chop Curry Rice Set': '酥脆猪排剪刀剪咖喱饭',

  // Open-data & hawker dishes
  'Local Hawker Meal (Noodles, Rice or Soup)': '本地小贩美食（粉面、米饭或汤类）',
};

function normalizeLookupKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const RESTAURANT_NAME_ZH_NORM: Record<string, string> = Object.fromEntries(
  Object.entries(RESTAURANT_NAME_ZH).map(([k, v]) => [normalizeLookupKey(k), v])
);

const DISH_NAME_ZH_NORM: Record<string, string> = Object.fromEntries(
  Object.entries(DISH_NAME_ZH).map(([k, v]) => [normalizeLookupKey(k), v])
);

/**
 * Pattern-based Chinese names for 150+ popular Singapore mall chains & OpenStreetMap restaurants
 * (handles variations like "Din Tai Fung @ Westgate", "McDonald's", "Ya Kun Kaya Toast", etc.).
 */
const SINGAPORE_BRAND_PATTERNS: [RegExp, string][] = [
  // Chinese & Local chains
  [/\bdin tai fung\b/i, '鼎泰丰 (Din Tai Fung)'],
  [/\bhai\s*di\s*lao\b/i, '海底捞火锅 (Haidilao)'],
  [/\bbeauty in the pot\b/i, '美滋锅 (Beauty in The Pot)'],
  [/\bsong fa\b/i, '松发肉骨茶 (Song Fa)'],
  [/\btim ho wan\b/i, '添好运点心 (Tim Ho Wan)'],
  [/\bcrystal jade\b.*xiao long bao|la mian/i, '翡翠拉面小笼包 (Crystal Jade)'],
  [/\bcrystal jade\b.*hong kong|kitchen/i, '翡翠小厨 (Crystal Jade)'],
  [/\bcrystal jade\b/i, '翡翠餐饮 (Crystal Jade)'],
  [/\bparadise dynasty\b/i, '乐天皇朝 (Paradise Dynasty)'],
  [/\bcanton paradise\b/i, '乐天小香港 (Canton Paradise)'],
  [/\bparadise classic\b/i, '乐天经典 (Paradise Classic)'],
  [/\bparadise hotpot\b/i, '乐天火锅 (Paradise Hotpot)'],
  [/\bputien\b/i, '莆田餐厅 (PUTIEN)'],
  [/\bdian xiao er\b/i, '店小二药材烤鸭 (Dian Xiao Er)'],
  [/\bsoup restaurant\b/i, '三盅两件 (Soup Restaurant)'],
  [/\byun\s*nans\b/i, '云海肴云南菜 (YUN NANS)'],
  [/\btanyu\b/i, '探鱼烤鱼 (Tanyu)'],
  [/\blenu\b/i, '乐牛私房面家 (LeNu)'],
  [/\ble shrimp\b/i, '乐虾拉面 (Le Shrimp Ramen)'],
  [/\ba-?one\b/i, '一品砂锅之家 (A-One)'],
  [/\bxiang xiang\b/i, '湘香湖南菜 (Xiang Xiang)'],
  [/\bzhang liang\b/i, '张亮麻辣烫 (Zhang Liang)'],
  [/\byang guo fu\b/i, '杨国福麻辣烫 (Yang Guo Fu)'],
  [/\bgong yuan\b.*mala/i, '宫源麻辣烫 (Gong Yuan)'],
  [/\btam\s*jai\b|samgor/i, '谭仔三哥米线 (TamJai SamGor)'],
  [/\blao huo tang\b/i, '老火汤 (Lao Huo Tang)'],
  [/\bwok\s*hey\b/i, 'WOK HEY 锅气炒饭'],
  [/\bkam'?s roast\b/i, '甘牌烧味 (Kam’s Roast)'],
  [/\bhawker chan\b/i, '了凡油鸡饭面 (Hawker Chan)'],
  [/\bboon tong kee\b/i, '文东记海南鸡饭 (Boon Tong Kee)'],
  [/\bwee nam kee\b/i, '威南记海南鸡饭 (Wee Nam Kee)'],
  [/\bswee choon\b/i, '瑞春点心 (Swee Choon)'],
  [/\bsheng kee\b/i, '香港盛记甜品面家 (Sheng Kee)'],
  [/\bwhite restaurant\b|sembawang white/i, '三巴旺白米粉 (White Restaurant)'],
  [/\bjumbo seafood\b/i, '珍宝海鲜 (JUMBO Seafood)'],
  [/\bimperial treasure\b/i, '御宝轩 (Imperial Treasure)'],
  [/\btung\s*lok\b/i, '同乐餐饮 (TungLok)'],
  [/\bpeach garden\b/i, '桃苑中餐 (Peach Garden)'],
  [/\bsichuan dou hua\b/i, '四川豆花饭庄'],
  [/\bfounder bak kut teh\b/i, '发起人肉骨茶'],
  [/\bng ah sio\b/i, '黄亚细肉骨茶'],
  [/\bya hua\b.*bak kut/i, '亚华肉骨茶'],
  [/\bfeng xiang\b/i, '丰香巴生肉骨茶 (Feng Xiang)'],
  [/\b328 katong laksa\b/i, '328 加东叻沙'],
  [/\btian tian\b.*chicken/i, '天天海南鸡饭'],
  [/\bchatterbox\b/i, '文华鸡饭 (Chatterbox)'],
  [/\bsteamliu\b/i, '蒸浏记 · 浏阳蒸菜（小碗菜）'],
  [/\bdamansara\b.*pan mee/i, '白沙罗辣椒板面'],
  [/\byang'?s dumpling\b/i, '杨家生煎 (Yang’s Dumpling)'],
  [/\blixin\b.*fishball/i, '立兴潮州鱼圆面 (LiXin)'],
  [/\bkoo kee\b/i, '高记酿豆腐面 (Koo Kee)'],
  [/\bshi hui yuan\b/i, '实惠园驰名滑蛋河粉'],
  [/\bmincheng\b/i, '米村拌饭 (Mincheng)'],
  [/\bxin yuan ji\b/i, '新源记鱼汤 (Xin Yuan Ji)'],
  [/\bkimly\b/i, '金味本地美食 (Kimly)'],
  [/\bcrave\b/i, 'Crave 招牌椰浆饭'],
  [/\bencik tan\b/i, '陈先生本地美食 (Encik Tan)'],
  [/\bya kun\b/i, '亚坤咖椰吐司 (Ya Kun)'],
  [/\btoast box\b/i, '土司工坊 (Toast Box)'],
  [/\bkilliney\b/i, '基里尼南洋咖啡 (Killiney)'],
  [/\bfun toast\b/i, '芳吐司 (Fun Toast)'],
  [/\bheavenly wang\b|\bwang cafe\b/i, '旺咖啡南洋茶室 (Wang Cafe)'],
  [/\bpapparich\b/i, '金爸爸南洋餐 (PappaRich)'],
  [/\bold\s*town\b/i, '旧街场白咖啡 (OldTown)'],
  [/\bviolet oon\b/i, '温美玉娘惹餐厅 (Violet Oon)'],
  [/\bprata wala\b/i, 'Prata Wala 印度煎饼与香饭'],
  [/\bthe soup spoon\b/i, '汤匙西式浓汤 (The Soup Spoon)'],
  [/\bsalad\s*stop\b/i, 'SaladStop! 轻食沙拉'],

  // Japanese chains
  [/\bgenki sushi\b/i, '元气寿司 (Genki Sushi)'],
  [/\bsushiro\b/i, '寿司郎 (Sushiro)'],
  [/\bitacho sushi\b/i, '板长寿司 (Itacho Sushi)'],
  [/\bichiban boshi\b/i, '一番星日料 (Ichiban Boshi)'],
  [/\bichiban sushi\b/i, '一番寿司 (Ichiban Sushi)'],
  [/\bsakae sushi\b/i, '荣寿司 (Sakae Sushi)'],
  [/\bkuriya\b/i, 'Kuriya 日式料理'],
  [/\bippudo\b/i, '一风堂拉面 (Ippudo)'],
  [/\bajisen\b/i, '味千拉面 (Ajisen Ramen)'],
  [/\btsuta\b/i, '茑拉面 (Tsuta)'],
  [/\bramen hitoyoshi\b/i, '一吉拉面 (Ramen Hitoyoshi)'],
  [/\bmarutama\b/i, '丸玉拉面 (Marutama)'],
  [/\bkeisuke\b/i, 'けいすけ拉面 (Keisuke)'],
  [/\bsanpoutei\b/i, '三宝亭拉面 (Sanpoutei)'],
  [/\bsukiya\b/i, '食其家牛肉饭 (Sukiya)'],
  [/\bsuki-?ya\b/i, '寿喜屋日式火锅 (Suki-Ya)'],
  [/\byoshinoya\b/i, '吉野家牛肉饭 (Yoshinoya)'],
  [/\bpepper lunch\b/i, '胡椒厨房铁板饭 (Pepper Lunch)'],
  [/\byakiniku like\b/i, 'Yakiniku Like 一人烤肉'],
  [/\bgyu-?kaku\b/i, '牛角日式烤肉 (Gyu-Kaku)'],
  [/\bshabu sai\b/i, '涮彩日式火锅 (Shabu Sai)'],
  [/\bmonster curry\b/i, '怪兽日式咖喱 (Monster Curry)'],
  [/\bcoco ichibanya\b/i, '壹番屋日式咖喱 (CoCo Ichibanya)'],
  [/\bootoya\b/i, '大户屋日式定食 (Ootoya)'],
  [/\byayoi\b/i, '弥生轩日式定食 (Yayoi)'],
  [/\bwatami\b/i, '和民居食屋 (Watami)'],
  [/\bsaboten\b/i, '胜博殿日式炸猪排 (Saboten)'],
  [/\btonkichi\b/i, '豚吉日式炸猪排 (Tonkichi)'],
  [/\bma maison\b/i, 'Ma Maison 日式洋食'],
  [/\bgreendot\b/i, '绿点素食 (Greendot)'],
  [/\belemen\b/i, '元素素食 (Elemen)'],
  [/\bhoshino coffee\b/i, '星乃珈琲店 (Hoshino Coffee)'],
  [/\bmaki-?san\b/i, 'Maki-San 自选寿司卷'],
  [/\bdon don donki\b/i, '唐吉诃德熟食 (Don Don Donki)'],
  [/\bmos burger\b/i, '摩斯汉堡 (MOS Burger)'],

  // Korean chains
  [/\bseoul garden\b/i, '首尔花园韩式料理 (Seoul Garden)'],
  [/\bseoul yummy\b/i, '首尔美味韩餐 (Seoul Yummy)'],
  [/\bseorae\b/i, '喜来稀肉韩式烤肉 (Seorae)'],
  [/\bo\.?bba\b/i, 'O.BBa 韩式料理'],
  [/\bjinjja\b/i, 'Jinjja 韩式炸鸡'],
  [/\bbhc\b.*chicken|\bbhc\b/i, 'BHC 韩式炸鸡'],
  [/\bnene chicken\b/i, 'NeNe 韩式炸鸡'],
  [/\bbonchon\b/i, '本村韩式炸鸡 (Bonchon)'],
  [/\bchir chir\b/i, 'Chir Chir 韩式炸鸡'],
  [/\bkko kko na ra\b/i, '咕咕那拉韩式炸鸡'],
  [/\b4\s*fingers\b/i, '4Fingers 韩式脆鸡'],
  [/\bparis baguette\b/i, '巴黎贝甜 (Paris Baguette)'],

  // Thai & Vietnamese chains
  [/\bsanook kitchen\b/i, '萨努克泰餐 (Sanook Kitchen)'],
  [/\bthai\s*express\b/i, '泰快泰式料理 (ThaiExpress)'],
  [/\bnakhon kitchen\b/i, '那空泰式料理 (Nakhon Kitchen)'],
  [/\bnana\b.*thai/i, '娜娜正宗泰餐 (Nana Thai)'],
  [/\bso pho\b/i, 'So Pho 越式河粉'],
  [/\bnam nam\b/i, '南南越式河粉 (Nam Nam)'],
  [/\bmrs pho\b/i, '越南妈妈河粉 (Mrs Pho)'],

  // Western & Fast Food chains
  [/\bmcdonald'?s?\b/i, '麦当劳 (McDonald’s)'],
  [/\bkfc\b/i, '肯德基 (KFC)'],
  [/\bburger king\b/i, '汉堡王 (Burger King)'],
  [/\bsubway\b/i, '赛百味三明治 (Subway)'],
  [/\bpizza hut\b/i, '必胜客披萨 (Pizza Hut)'],
  [/\bdomino'?s?\b/i, '达美乐披萨 (Domino’s)'],
  [/\bjollibee\b/i, '快乐蜂炸鸡 (Jollibee)'],
  [/\bpopeyes\b/i, '大力水手炸鸡 (Popeyes)'],
  [/\btexas chicken\b/i, '德州炸鸡 (Texas Chicken)'],
  [/\blong john silver'?s?\b/i, '长约翰西式炸鱼 (Long John Silver’s)'],
  [/\bwingstop\b/i, 'Wingstop 美式鸡翅'],
  [/\bfive guys\b/i, 'Five Guys 现做汉堡'],
  [/\bshake shack\b/i, 'Shake Shack 招牌汉堡'],
  [/\bcarl'?s jr\b/i, '卡乐星汉堡 (Carl’s Jr)'],
  [/\bsaizeriya\b/i, '萨莉亚意式餐厅 (Saizeriya)'],
  [/\bswensen'?s?\b/i, '双圣西餐厅 (Swensen’s)'],
  [/\bpastamania\b/i, 'PastaMania 意面餐厅'],
  [/\bastons\b/i, 'Astons 西餐扒房'],
  [/\bcollin'?s?\b/i, 'Collin’s 西餐扒房'],
  [/\bjack'?s place\b/i, 'Jack’s Place 牛排馆'],
  [/\bmanhattan fish market\b/i, '曼哈顿鱼市场 (Manhattan Fish Market)'],
  [/\bfish & co\b/i, 'Fish & Co. 海鲜西餐'],
  [/\bnando'?s?\b/i, 'Nando’s 葡式烤鸡'],
  [/\bpoulet\b/i, 'Poulet 法式烤鸡'],
  [/\bmarch[eé]\b/i, 'Marché 瑞士市集餐厅'],
  [/\bstuff'?d\b/i, 'Stuff’d 墨西哥卷饼'],
  [/\bguzman y gomez\b/i, 'GYG 墨西哥餐厅'],
  [/\bbread\s*talk\b/i, '面包新语 (BreadTalk)'],
  [/\bcedele\b/i, 'Cedele 轻食烘焙'],
  [/\btiong bahru bakery\b/i, '中峇鲁烘焙坊 (Tiong Bahru Bakery)'],
  [/\bps\.?\s*cafe\b/i, 'PS.Cafe 西餐早午餐'],
  [/\bd[eé]lifrance\b/i, '大食代法式烘焙 (Délifrance)'],
  [/\bluckin coffee\b/i, '瑞幸咖啡 (Luckin Coffee)'],
  [/\bchagee\b/i, '霸王茶姬 (CHAGEE)'],
  [/\bheytea\b/i, '喜茶 (HEYTEA)'],
  [/\bcoffee bean\b/i, '香啡缤 (The Coffee Bean)'],
  [/\bzus coffee\b/i, 'ZUS 咖啡'],
];

/**
 * Singapore estate & landmark Chinese map for official Data.gov.sg hawker centres.
 */
const SG_PLACE_ZH: [RegExp, string][] = [
  [/boon lay place/i, '文礼坊'],
  [/boon lay/i, '文礼'],
  [/taman jurong/i, '达曼裕廊'],
  [/yuhua village/i, '裕华村'],
  [/yuhua/i, '裕华'],
  [/jurong west/i, '裕廊西'],
  [/jurong east/i, '裕廊东'],
  [/teban gardens/i, '德班花园'],
  [/ayer rajah/i, '亚逸拉惹'],
  [/west coast/i, '西海岸'],
  [/clementi/i, '金文泰'],
  [/ghim moh/i, '锦茂'],
  [/holland village|holland drive/i, '荷兰村'],
  [/commonwealth/i, '联邦'],
  [/mei ling/i, '美玲'],
  [/tanglin halt/i, '东陵福'],
  [/queenstown/i, '女皇镇'],
  [/redhill/i, '红山'],
  [/bukit merah/i, '红山'],
  [/abc brickworks/i, 'ABC 砖厂'],
  [/alexandra village/i, '亚历山大村'],
  [/telok blangah/i, '直落布兰雅'],
  [/pasir panjang/i, '巴西班让'],
  [/tiong bahru/i, '中峇鲁'],
  [/beo crescent/i, '庙弯'],
  [/havelock/i, '合乐路'],
  [/zion riverside/i, '锡安河畔'],
  [/kukoh/i, '国光'],
  [/chinatown complex/i, '牛车水大厦'],
  [/people'?s park/i, '珍珠坊'],
  [/maxwell/i, '麦士威'],
  [/amoy street/i, '厦门街'],
  [/lau pa sat/i, '老巴刹'],
  [/hong lim/i, '芳林'],
  [/tanjong pagar/i, '丹戎巴葛'],
  [/newton/i, '纽顿'],
  [/adam road/i, '亚当路'],
  [/tekka/i, '竹脚'],
  [/albert centre/i, '雅柏中心'],
  [/berseh/i, '柏城'],
  [/golden mile/i, '黄金'],
  [/north bridge/i, '桥北路'],
  [/bendemeer/i, '明地迷亚'],
  [/whampoa/i, '黄埔'],
  [/pek kio/i, '白桥'],
  [/kallang estate/i, '加冷'],
  [/kallang/i, '加冷'],
  [/old airport/i, '旧机场路'],
  [/sims vista/i, '沈氏景'],
  [/aljunied/i, '阿裕尼'],
  [/circuit road/i, '循环路'],
  [/macpherson/i, '麦波申'],
  [/geylang serai/i, '芽笼士乃'],
  [/geylang bahru/i, '芽笼巴鲁'],
  [/haig road/i, '海格路'],
  [/dunman/i, '德明'],
  [/marine parade/i, '马林百列'],
  [/marine terrace/i, '马林台'],
  [/east coast lagoon/i, '东海岸人工湖'],
  [/eunos/i, '友诺士'],
  [/kaki bukit/i, '加基武吉'],
  [/fengshan/i, '凤山'],
  [/bedok north/i, '勿洛北'],
  [/bedok south/i, '勿洛南'],
  [/bedok/i, '勿洛'],
  [/tampines round/i, '淡滨尼圆巴刹'],
  [/tampines/i, '淡滨尼'],
  [/pasir ris/i, '巴西立'],
  [/changi village/i, '樟宜村'],
  [/punggol/i, '榜鹅'],
  [/sengkang/i, '盛港'],
  [/kovan/i, '高文'],
  [/hougang/i, '后港'],
  [/chomp chomp/i, '忠忠'],
  [/serangoon garden/i, '实龙岗花园'],
  [/serangoon/i, '实龙岗'],
  [/toa payoh/i, '大巴窑'],
  [/shunfu/i, '顺福'],
  [/bishan/i, '碧山'],
  [/ang mo kio/i, '宏茂桥'],
  [/chong pang/i, '忠邦'],
  [/yishun/i, '义顺'],
  [/sembawang/i, '三巴旺'],
  [/marsiling/i, '马西岭'],
  [/woodlands/i, '兀兰'],
  [/bukit timah/i, '武吉知马'],
  [/bukit panjang/i, '武吉班让'],
  [/bukit batok/i, '武吉巴督'],
  [/choa chu kang/i, '蔡厝港'],
];

function translateHawkerNameZh(rawName: string): string {
  const blkMatch = rawName.match(/\bBlk\s*([0-9A-Za-z]+)/i);
  const numMatch = rawName.match(/\b(\d{2,3}[A-Z]?)\b/);
  const blockTag = blkMatch ? ` ${blkMatch[1]}座` : numMatch ? ` ${numMatch[1]}` : '';
  for (const [pattern, zhPlace] of SG_PLACE_ZH) {
    if (pattern.test(rawName)) {
      return `${zhPlace}${blockTag}熟食中心 (${rawName})`;
    }
  }
  return `${rawName} · 熟食中心`;
}

function inferChineseTypeTag(rawName: string, restaurant?: Restaurant): string {
  const text = `${rawName} ${restaurant?.subtitle ?? ''} ${(restaurant?.cuisines ?? []).join(' ')}`.toLowerCase();
  if (/chicken rice/.test(text)) return '海南鸡饭';
  if (/bak kut teh/.test(text)) return '肉骨茶';
  if (/fish soup|fish bee hoon/.test(text)) return '鲜鱼汤';
  if (/ban mian|pan mee/.test(text)) return '手工板面';
  if (/bak chor|fishball/.test(text)) return '潮州面食';
  if (/wanton|wonton/.test(text)) return '云吞面';
  if (/hokkien mee|prawn mee/.test(text)) return '福建虾面';
  if (/laksa/.test(text)) return '南洋叻沙';
  if (/nasi lemak/.test(text)) return '椰浆饭';
  if (/nasi padang|malay|indonesian/.test(text)) return '马来风味';
  if (/prata|biryani|briyani|tandoor|indian/.test(text)) return '印度风味';
  if (/curry/.test(text)) return '咖喱风味';
  if (/roast|char siew|duck/.test(text)) return '港式烧腊';
  if (/dim sum|pau|dumpling|xiao long/.test(text)) return '港式点心';
  if (/hotpot|steamboat|shabu/.test(text)) return '火锅';
  if (/malatang|mala/.test(text)) return '麻辣烫 / 麻辣香锅';
  if (/claypot/.test(text)) return '煲仔饭 / 砂锅';
  if (/porridge|congee/.test(text)) return '生滚粥';
  if (/zi char|zichar|seafood/.test(text)) return '本地煮炒 / 海鲜';
  if (/ramen/.test(text)) return '日式拉面';
  if (/sushi|sashimi|donburi|udon|japanese/.test(text)) return '日式料理';
  if (/korean|bibimbap|kimchi|kbbq/.test(text)) return '韩式料理';
  if (/thai|tom yum|pad thai/.test(text)) return '泰式料理';
  if (/pho|vietnamese|banh mi/.test(text)) return '越式料理';
  if (/burger/.test(text)) return '美式汉堡';
  if (/pizza|pasta|italian/.test(text)) return '意式西餐';
  if (/steak|grill|western|bistro/.test(text)) return '西餐扒房';
  if (/bakery|bread|pastry|cake/.test(text)) return '烘焙面包';
  if (/cafe|coffee|kopi|toast|brunch/.test(text)) return '咖啡轻食';
  if (/noodle|la mian|mee/.test(text)) return '风味面食';
  if (/chinese/.test(text)) return '中餐馆';
  return '本地美食';
}

/**
 * Lightweight phrase translations for open-data / food-court subtitles when in Chinese mode.
 */
function translateSubtitlePhrase(subtitle: string, r: Restaurant): string {
  const lower = subtitle.toLowerCase();
  const isStall =
    /stall|food republic|malaysia boleh|kopitiam|food opera|food junction/i.test(
      `${subtitle} ${r.unit}`
    );
  const isHawker = r.dataSource === 'datagov';

  if (isHawker) return '官方小贩中心 · 多种平价本地美食档口';

  const parts: string[] = [];
  if (/malaysia boleh/i.test(subtitle)) parts.push('马来西亚美食街档口');
  else if (/food republic/i.test(subtitle)) parts.push('大食代档口');
  else if (/food opera/i.test(subtitle)) parts.push('食代馆档口');
  else if (/kopitiam/i.test(subtitle)) parts.push('口福 / Kopitiam 食阁档口');
  else if (/scarlett|思家客/i.test(subtitle)) parts.push('思家客超市内 #B2-01');
  else if (isStall) parts.push('商场美食档口');

  if (/chilli pan mee|pan mee/.test(lower)) parts.push('手工辣椒板面');
  else if (/mini-bowl|小碗菜|steamed/.test(lower)) parts.push('湖南浏阳蒸菜 · 小碗菜');
  else if (/hunan/.test(lower)) parts.push('现炒湘菜与米饭');
  else if (/bak kut teh/.test(lower)) parts.push('招牌肉骨茶');
  else if (/roast duck|char siew|roast meat|soya sauce chicken|cantonese roast/.test(lower)) parts.push('港式烧腊与烤鸭');
  else if (/chicken rice/.test(lower)) parts.push('海南鸡饭');
  else if (/claypot/.test(lower)) parts.push('传统煲仔饭 / 砂锅粥');
  else if (/fish soup|fish bee hoon/.test(lower)) parts.push('鲜鱼汤与鱼片米粉');
  else if (/fishball/.test(lower)) parts.push('手工潮州鱼圆面');
  else if (/beef noodle/.test(lower)) parts.push('传统牛肉面');
  else if (/prawn noodle|hokkien mee/.test(lower)) parts.push('鲜虾福建面');
  else if (/char kway teow/.test(lower)) parts.push('锅气炒粿条');
  else if (/sheng jian/.test(lower)) parts.push('上海生煎包');
  else if (/chee cheong fun/.test(lower)) parts.push('现蒸港式猪肠粉');
  else if (/dim sum|pau|xiao long bao|dumpling/.test(lower)) parts.push('港式点心 / 小笼包');
  else if (/hor fun/.test(lower)) parts.push('招牌滑蛋河粉');
  else if (/yong tow foo|yong tau foo/.test(lower)) parts.push('酿豆腐与干捞面');
  else if (/lor mee|fujian|heng hwa/.test(lower)) parts.push('福建风味卤面与炒米粉');
  else if (/malatang/.test(lower)) parts.push('自选麻辣烫与麻辣拌');
  else if (/hotpot|hot pot|shabu|simmering broth/.test(lower)) parts.push('人气火锅与汤锅');
  else if (/grilled fish/.test(lower)) parts.push('炭火烤鱼');
  else if (/fried rice|wok-tossed|wok noodles|stir-fry/.test(lower)) parts.push('现炒锅气炒饭与炒面');
  else if (/ramen/.test(lower)) parts.push('日式拉面');
  else if (/sushi|gozen|donburi|japanese/.test(lower)) parts.push('日式寿司与盖饭');
  else if (/bibimbap|korean|jjajang|bbq/.test(lower)) parts.push('韩式拌饭 / 烤肉 / 炸鸡');
  else if (/thai|tom yum|pad thai/.test(lower)) parts.push('泰式料理');
  else if (/pho|vietnamese/.test(lower)) parts.push('越式河粉与春卷');
  else if (/curry|prata|biryani|briyani|indian|tandoor/.test(lower)) parts.push('咖喱饭与印度料理');
  else if (/nasi lemak|nasi padang|indonesian|peranakan|laksa|spiced local/.test(lower)) parts.push('南洋与马来风味');
  else if (/burger|quick western/.test(lower)) parts.push('现做美式汉堡与快餐');
  else if (/grill|steak|chicken chop|western|bistro|pasta|rösti|hamburg/.test(lower)) parts.push('西餐牛排与扒类');
  else if (/soup|congee|porridge|lei cha|herbal|seafood/.test(lower)) parts.push('鲜美汤品与养生粥');
  else if (/la mian|wanton|noodle/.test(lower)) parts.push('手工拉面与面食');
  else if (/kaya|toast|brunch|grain bowl|cafe|light/.test(lower)) parts.push('轻食简餐与南洋吐司');
  else if (/chinese dining/.test(lower)) parts.push('中式餐厅');
  else if (/local dining|nearby dining/.test(lower)) parts.push('附近人气餐饮');

  if (parts.length > 0) return parts.join(' · ');
  return inferChineseTypeTag(r.name, r);
}

export function getDisplayMallName(mallName: string, lang: 'en' | 'zh'): string {
  if (lang !== 'zh') return mallName;
  if (MALL_NAME_ZH[mallName]) return MALL_NAME_ZH[mallName];
  if (/[\u4e00-\u9fff]/.test(mallName)) return mallName;
  if (/^your current area$/i.test(mallName)) return '当前位置附近';
  for (const [pattern, zhPlace] of SG_PLACE_ZH) {
    if (pattern.test(mallName)) {
      return `${zhPlace} (${mallName})`;
    }
  }
  return mallName;
}

/**
 * Strips embedded Chinese/CJK characters from mixed bilingual names when displaying
 * in English mode (e.g. "Din Tai Fung 鼎泰丰" -> "Din Tai Fung"). Falls back to
 * the original text if the name is Chinese-only so it never becomes empty.
 */
function stripChineseForEnglish(text: string): string {
  const cleaned = text
    // Remove parenthesized Chinese/CJK chunks like "(小碗菜)" or "（思家客）"
    .replace(/\s*[(\（][^)\）]*[\u3400-\u9fff\uf900-\ufaff][^)\）]*[)\）]/g, '')
    // Remove remaining Chinese/CJK characters and CJK punctuation
    .replace(/[\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]+/g, ' ')
    // Clean up stray separators left between removed CJK segments
    .replace(/\s*[·•|/]\s*(?=[·•|/]|$)/g, '')
    .replace(/^\s*[·•|/–—-]\s*/, '')
    .replace(/\s*[·•|/–—-]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return cleaned.length > 0 ? cleaned : text;
}

export function getDisplayRestaurantName(
  restaurantOrName: Restaurant | string,
  lang: 'en' | 'zh'
): string {
  const isString = typeof restaurantOrName === 'string';
  const restaurant = isString ? undefined : restaurantOrName;
  const rawName: string = isString ? restaurantOrName : restaurantOrName.name;
  if (lang !== 'zh') return stripChineseForEnglish(rawName);

  // 1) Exact curated lookup (case & apostrophe insensitive)
  const norm = normalizeLookupKey(rawName);
  if (RESTAURANT_NAME_ZH_NORM[norm]) return RESTAURANT_NAME_ZH_NORM[norm];

  // 2) Official Data.gov.sg hawker centres
  if (
    restaurant?.dataSource === 'datagov' ||
    /\b(hawker centre|food centre|food village|market & food|market and food)\b/i.test(
      rawName
    )
  ) {
    return translateHawkerNameZh(rawName);
  }

  // 3) 150+ Singapore chains & popular OSM brands
  for (const [pattern, zhLabel] of SINGAPORE_BRAND_PATTERNS) {
    if (pattern.test(rawName)) {
      return zhLabel;
    }
  }

  // 4) Already contains Chinese characters (e.g. from OSM name:zh tag)
  if (/[\u4e00-\u9fff]/.test(rawName)) return rawName;

  // 5) Independent English eatery on OSM — append clear Chinese cuisine/type label
  const typeTag = inferChineseTypeTag(rawName, restaurant);
  return `${rawName} · ${typeTag}`;
}

export function getDisplayRestaurantSubtitle(
  restaurant: Restaurant,
  lang: 'en' | 'zh'
): string {
  if (lang !== 'zh') return stripChineseForEnglish(restaurant.subtitle);
  return translateSubtitlePhrase(restaurant.subtitle, restaurant);
}

export function getDisplayDishName(
  dishOrName: Pick<MenuDish, 'name'> | string,
  lang: 'en' | 'zh'
): string {
  const rawName = typeof dishOrName === 'string' ? dishOrName : dishOrName.name;
  if (lang !== 'zh') return stripChineseForEnglish(rawName);

  const norm = normalizeLookupKey(rawName);
  if (DISH_NAME_ZH_NORM[norm]) return DISH_NAME_ZH_NORM[norm];

  // Dynamic OpenStreetMap placeholder dish: "Restaurant Name — Signature Meal"
  const osmMealMatch = rawName.match(/^(.+?)\s*[—–-]\s*Signature Meal$/i);
  if (osmMealMatch) {
    const restZh = getDisplayRestaurantName(osmMealMatch[1].trim(), 'zh');
    return `${restZh} · 门店招牌餐`;
  }

  if (/[\u4e00-\u9fff]/.test(rawName)) return rawName;
  return rawName;
}

export function getDisplayPriceLabel(
  priceLabel: string,
  lang: 'en' | 'zh'
): string {
  const clean = priceLabel.replace(/S\$/g, '$');
  if (lang !== 'zh') return clean;
  if (/^under\s+\$10$/i.test(clean)) return '≤ $10';
  if (/^see live menu$/i.test(clean)) return '查看实时菜单';
  if (/^est\.\s*/i.test(clean)) {
    return clean.replace(/^est\.\s*/i, '约 ');
  }
  return clean;
}

export function getDisplayHours(hours: string, lang: 'en' | 'zh'): string {
  if (lang !== 'zh') return hours;
  if (/check google maps/i.test(hours)) {
    return '请点击下方 Google Maps 查看今日实时营业时间';
  }
  return hours
    .replace(/\bDaily\b/g, '每日')
    .replace(/\bMost stalls\b/gi, '多数档口')
    .replace(/\bMon\s*[-–]\s*Fri\b/gi, '周一至周五')
    .replace(/\bSat\s*[-–]\s*Sun\b/gi, '周末');
}

const CATEGORY_EXACT_ZH: Record<string, string> = {
  'Fish Soup': '鲜鱼汤',
  'Set Meals': '精选套餐',
  'Add-ons': '加点配菜',
  Ramen: '日式拉面',
  Sides: '小食配菜',
  'Pho Noodles': '越式河粉',
  'Banh Mi': '越式法棍',
  'Fresh Rolls': '鲜春卷',
  Noodles: '面食',
  Rice: '米饭',
  Soups: '汤品',
  'Mains & Rice': '主菜与米饭',
  Grill: '炭烤 / 扒类',
  'Claypot Porridge': '砂锅粥',
  'Claypot Rice': '煲仔饭',
  'Hotpot Sets': '火锅套餐',
  'Broth Upgrades': '锅底汤头',
  'Signature Mains': '招牌主菜',
  Seafood: '海鲜料理',
  'Grilled Chicken': '香烤鸡扒',
  'Seafood Grill': '海鲜烧烤',
  Steaks: '牛排扒类',
  'Biryani & Curry': '印度香饭与咖喱',
  'Tandoor & Naan': '烤鸡与烤饼',
  Prata: '印度煎饼',
  'Donburi Bowls': '日式盖饭',
  'Sushi Sets': '寿司拼盘',
  'Korean Stews': '韩式汤锅',
  'Rice Bowls': '盖饭 / 拌饭',
  'Asian Delights': '南洋风味',
  'Light Meals': '轻食简餐',
  'Noodles & Soup': '面食与汤品',
  'Fried Rice': '炒饭',
  'Steamed Dim Sum': '港式蒸点',
  'Hotpot Broths': '招牌锅底',
  'Seafood & Pastes': '海鲜与滑类',
  'Grill & Rösti': '扒类与瑞士薯饼',
  'Soups & Salads': '浓汤与沙拉',
  'Dum Biryani': '印度黄姜香饭',
  'Tandoor Grill': '坦都里炭烤',
  'Grill & Hamburg': '扒类与汉堡排',
  'Rice Classics': '经典米饭',
  'Stews & Rice': '汤锅与米饭',
  'Noodle Bowls': '招牌面食',
  'Pho & Soup': '河粉与汤面',
  'Rice Plates': '盖饭套餐',
  Signatures: '招牌推荐',
  'Noodles & Rice': '面食与米饭',
  'Hotpot Bases': '火锅汤底',
  'Signature Platters': '招牌拼盘',
  'Rice & Noodles': '饭面主食',
  'Soups & Grill': '汤品与烧烤',
  'Wood-Fired Grill': '炭火烧烤',
  'Army Stews & Hotpot': '部队锅与小火锅',
  Porridge: '粥品',
  'Roast & Rice': '烧腊饭',
  'Hong Kong Noodles': '港式云吞面',
  'Signature Ramen': '招牌拉面',
  Donburi: '日式盖饭',
  'Prawn Broth Ramen': '虾汤拉面',
  'Chilli Vinaigrette Noodles': '红油拌面',
  'Grilled Seafood': '炭烤海鲜',
  'Rice Platters': '米饭套餐',
  'Chicken Rice Sets': '海南鸡饭套餐',
  'Saigon Pho': '西贡牛肉河粉',
  'Rolls & Light Plates': '春卷与轻食',
  'Egg Fried Rice': '锅气蛋炒饭',
  'Fresh Ramen & Udon': '鲜炒拉面与乌冬',
  'Signature Broths': '招牌汤底',
  'Dry Mala Bowls': '干拌麻辣拌',
  'Braised Beef Noodles': '红烧牛肉面',
  'Pork Bone & Dry Noodles': '豚骨与干拌面',
  'Cantonese Noodles & Congee': '港式面粥',
  'Roast Meats & Dim Sum': '烧腊与点心',
  'Signature Bak Kut Teh': '招牌肉骨茶',
  'Braised Classics': '经典卤味',
  'Beef La Mian': '牛肉拉面',
  'Collagen & Fish Broths': '鲜鱼浓汤面',
  'Fried Rice Bowls': '炒饭系列',
  'Wok Noodles': '锅气炒面',
  'Signature Grilled Fish': '招牌烤鱼',
  'Sides & Rice': '配菜与米饭',
  'La Mian & Rice': '拉面与米饭',
  'Xiao Long Bao & Dim Sum': '小笼包与点心',
  'Fujian Noodles': '福建特色面食',
  'Signature Coastal Dishes': '招牌海鲜菜',
  'Dim Sum Favorites': '人气点心',
  'Congee & Steamed Rice': '生滚粥与蒸饭',
  'Herbal Roast Duck': '药材烤鸭',
  'Soups & Comfort Plates': '老火汤与家常菜',
  'Heritage Sets': '招牌套餐',
  'Traditional Boiled Soups': '传统老火靓汤',
  'Fried Rice & Noodles': '炒饭与面食',
  'Steamed Dumplings & Soups': '小笼包与汤品',
  'Herbal Duck Sets': '药材烤鸭套餐',
  'Tofu & Soups': '豆腐与老火汤',
  'Bak Kut Teh': '肉骨茶',
  'Braised Sides': '卤味小菜',
  'Yunnan Broths & Noodles': '云南汽锅汤与米线',
  'Highland Specialties': '云南特色菜',
  'Hawker Highlights': '小贩中心推荐',
  'Suggested Styles': '推荐风味',
};

export function getDisplayCategoryName(
  category: string,
  lang: 'en' | 'zh'
): string {
  if (lang !== 'zh') return category;
  if (CATEGORY_EXACT_ZH[category]) return CATEGORY_EXACT_ZH[category];
  if (/[\u4e00-\u9fff]/.test(category)) return category;
  const lower = category.toLowerCase();
  if (/mini bowl|steamed/.test(lower)) return '浏阳蒸菜 · 小碗菜';
  if (/pan mee|chilli/.test(lower)) return '招牌板面';
  if (/hokkien|prawn/.test(lower)) return '鲜虾福建面';
  if (/claypot/.test(lower)) return '传统煲仔饭';
  if (/fishball/.test(lower)) return '潮州鱼圆面';
  if (/fish soup|fish/.test(lower)) return '鲜鱼汤与米粉';
  if (/beef/.test(lower)) return '招牌牛肉面';
  if (/duck|roast|char siew/.test(lower)) return '港式烧腊';
  if (/chicken rice/.test(lower)) return '海南鸡饭';
  if (/kway teow|hor fun|lor mee/.test(lower)) return '招牌粉面';
  if (/sheng jian|dim sum|pau|dumpling|chee cheong fun/.test(lower))
    return '点心与小吃';
  if (/yong tow foo/.test(lower)) return '招牌酿豆腐';
  if (/curry|nasi|padang|rendang|indonesian|malay/.test(lower))
    return '咖喱与南洋饭';
  if (/bibimbap|korean|bbq|chicken/.test(lower)) return '韩式招牌菜';
  if (/sushi|sashimi|don|udon|japanese/.test(lower)) return '日料精选';
  if (/burger|fries|western|grill|steak/.test(lower)) return '西餐与汉堡';
  if (/thai|tom yum|pad thai/.test(lower)) return '泰式招牌';
  if (/pho|vietnamese/.test(lower)) return '越式河粉';
  if (/soup|congee|porridge|lei cha/.test(lower)) return '养生汤粥';
  if (/hotpot|mala/.test(lower)) return '火锅与麻辣烫';
  if (/noodle|la mian|ramen/.test(lower)) return '招牌面食';
  if (/rice/.test(lower)) return '招牌米饭';
  return '招牌菜品';
}

const FOOD_TYPE_DESC_ZH: Record<string, string> = {
  Noodles: '面食',
  Rice: '米饭',
  Soup: '汤品',
  Hotpot: '火锅',
  Grilled: '炭烤/扒类',
  Seafood: '海鲜',
  'Light Meals': '轻食',
};

const TASTE_DESC_ZH: Record<string, string> = {
  Spicy: '香辣开胃',
  Mild: '温和不辣',
  Light: '清淡爽口',
  Rich: '浓郁醇厚',
};

export function getDisplayDishDescription(
  dish: MenuDish,
  lang: 'en' | 'zh'
): string {
  if (lang !== 'zh') return dish.description;
  const zhName = getDisplayDishName(dish, 'zh');
  const tastes = dish.tastes
    .map((t) => TASTE_DESC_ZH[t])
    .filter(Boolean)
    .join('、');
  const types = dish.foodTypes
    .map((ft) => FOOD_TYPE_DESC_ZH[ft])
    .filter(Boolean)
    .join(' / ');
  const parts: string[] = [`人气${types || '招牌'}菜品「${zhName}」`];
  if (tastes) parts.push(`口味偏${tastes}`);
  if (dish.isPopular) parts.push('门店点单率很高的招牌推荐');
  return `${parts.join('，')}。`;
}

export function getDisplayRestaurantSummary(
  restaurant: Restaurant,
  lang: 'en' | 'zh'
): string {
  if (lang !== 'zh') return restaurant.summary;
  const sub = translateSubtitlePhrase(restaurant.subtitle, restaurant);
  const mall = getDisplayMallName(restaurant.mallName, 'zh');
  if (restaurant.dataSource === 'datagov') {
    return `位于 ${mall} 附近的官方小贩中心，汇聚多种平价本地美食档口。`;
  }
  if (restaurant.dataSource === 'osm') {
    return `位于 ${mall} 附近的实时地图收录门店，主打${sub}。`;
  }
  const topDishes = restaurant.dishes
    .slice(0, 2)
    .map((d) => getDisplayDishName(d, 'zh'));
  if (topDishes.length > 0) {
    return `位于 ${mall}，主打${sub}，人气推荐：${topDishes.join('、')}。`;
  }
  return `位于 ${mall}，主打${sub}。`;
}
