import type { LocationHub } from '../types';

export interface MrtStation {
  code: string;
  name: string;
  zhName: string;
  area: string;
  region: LocationHub['region'];
  lat: number;
  lng: number;
}

/**
 * Built-in Singapore MRT stations directory (East-West, North-South, North-East, Circle, Downtown, Thomson-East Coast).
 * Enables instant, zero-latency offline & online search by English name, Chinese name, or MRT station code (e.g. "Lakeside", "湖畔", "EW26").
 */
export const SG_MRT_STATIONS: MrtStation[] = [
  // East-West Line (EW)
  { code: 'EW1', name: 'Pasir Ris', zhName: '巴西立', area: 'Pasir Ris', region: 'east', lat: 1.3730, lng: 103.9493 },
  { code: 'EW2 / DT32', name: 'Tampines', zhName: '淡滨尼', area: 'Tampines', region: 'east', lat: 1.3533, lng: 103.9452 },
  { code: 'EW3', name: 'Simei', zhName: '四美', area: 'Simei', region: 'east', lat: 1.3432, lng: 103.9534 },
  { code: 'EW4 / CG', name: 'Tanah Merah', zhName: '丹那美拉', area: 'Bedok', region: 'east', lat: 1.3272, lng: 103.9463 },
  { code: 'EW5', name: 'Bedok', zhName: '勿洛', area: 'Bedok', region: 'east', lat: 1.3240, lng: 103.9300 },
  { code: 'EW6', name: 'Kembangan', zhName: '景万岸', area: 'Bedok', region: 'east', lat: 1.3210, lng: 103.9128 },
  { code: 'EW7', name: 'Eunos', zhName: '友诺士', area: 'Geylang', region: 'east', lat: 1.3198, lng: 103.9032 },
  { code: 'EW8 / CC9', name: 'Paya Lebar', zhName: '巴耶利峇', area: 'Paya Lebar', region: 'east', lat: 1.3181, lng: 103.8931 },
  { code: 'EW9', name: 'Aljunied', zhName: '阿裕尼', area: 'Geylang', region: 'east', lat: 1.3164, lng: 103.8829 },
  { code: 'EW10', name: 'Kallang', zhName: '加冷', area: 'Kallang', region: 'central', lat: 1.3115, lng: 103.8714 },
  { code: 'EW11', name: 'Lavender', zhName: '劳明达', area: 'Kallang', region: 'central', lat: 1.3074, lng: 103.8628 },
  { code: 'EW12 / DT14', name: 'Bugis', zhName: '武吉士', area: 'Bugis', region: 'central', lat: 1.3005, lng: 103.8557 },
  { code: 'EW13 / NS25', name: 'City Hall', zhName: '政府大厦', area: 'Civic District', region: 'central', lat: 1.2932, lng: 103.8522 },
  { code: 'EW14 / NS26', name: 'Raffles Place', zhName: '莱佛士坊', area: 'CBD', region: 'central', lat: 1.2839, lng: 103.8515 },
  { code: 'EW15', name: 'Tanjong Pagar', zhName: '丹戎巴葛', area: 'Tanjong Pagar', region: 'south', lat: 1.2764, lng: 103.8458 },
  { code: 'EW16 / NE3 / TE17', name: 'Outram Park', zhName: '欧南园', area: 'Outram', region: 'south', lat: 1.2802, lng: 103.8395 },
  { code: 'EW17', name: 'Tiong Bahru', zhName: '中峇鲁', area: 'Tiong Bahru', region: 'south', lat: 1.2862, lng: 103.8271 },
  { code: 'EW18', name: 'Redhill', zhName: '红山', area: 'Bukit Merah', region: 'south', lat: 1.2896, lng: 103.8168 },
  { code: 'EW19', name: 'Queenstown', zhName: '女皇镇', area: 'Queenstown', region: 'south', lat: 1.2946, lng: 103.8060 },
  { code: 'EW20', name: 'Commonwealth', zhName: '联邦', area: 'Queenstown', region: 'west', lat: 1.3024, lng: 103.7982 },
  { code: 'EW21 / CC22', name: 'Buona Vista', zhName: '波那维斯达', area: 'Buona Vista', region: 'west', lat: 1.3072, lng: 103.7902 },
  { code: 'EW22', name: 'Dover', zhName: '杜弗', area: 'Dover', region: 'west', lat: 1.3114, lng: 103.7786 },
  { code: 'EW23', name: 'Clementi', zhName: '金文泰', area: 'Clementi', region: 'west', lat: 1.3152, lng: 103.7652 },
  { code: 'EW24 / NS1', name: 'Jurong East', zhName: '裕廊东', area: 'Jurong East', region: 'west', lat: 1.3332, lng: 103.7422 },
  { code: 'EW25', name: 'Chinese Garden', zhName: '裕华园', area: 'Jurong East', region: 'west', lat: 1.3424, lng: 103.7326 },
  { code: 'EW26', name: 'Lakeside', zhName: '湖畔', area: 'Jurong West', region: 'west', lat: 1.3442, lng: 103.7209 },
  { code: 'EW27', name: 'Boon Lay', zhName: '文礼', area: 'Jurong West', region: 'west', lat: 1.3386, lng: 103.7061 },
  { code: 'EW28', name: 'Pioneer', zhName: '先驱', area: 'Jurong West', region: 'west', lat: 1.3376, lng: 103.6973 },
  { code: 'EW29', name: 'Joo Koon', zhName: '裕群', area: 'Jurong West', region: 'west', lat: 1.3277, lng: 103.6783 },
  { code: 'EW30', name: 'Gul Circle', zhName: '卡尔圈', area: 'Tuas', region: 'west', lat: 1.3195, lng: 103.6605 },
  { code: 'CG1 / DT35', name: 'Expo', zhName: '博览', area: 'Changi', region: 'east', lat: 1.3354, lng: 103.9615 },
  { code: 'CG2', name: 'Changi Airport', zhName: '樟宜机场', area: 'Changi', region: 'east', lat: 1.3574, lng: 103.9885 },

  // North-South Line (NS)
  { code: 'NS2', name: 'Bukit Batok', zhName: '武吉巴督', area: 'Bukit Batok', region: 'west', lat: 1.3490, lng: 103.7496 },
  { code: 'NS3', name: 'Bukit Gombak', zhName: '武吉甘柏', area: 'Bukit Batok', region: 'west', lat: 1.3586, lng: 103.7518 },
  { code: 'NS4 / BP1', name: 'Choa Chu Kang', zhName: '蔡厝港', area: 'Choa Chu Kang', region: 'west', lat: 1.3854, lng: 103.7443 },
  { code: 'NS5', name: 'Yew Tee', zhName: '油池', area: 'Choa Chu Kang', region: 'west', lat: 1.3975, lng: 103.7474 },
  { code: 'NS7', name: 'Kranji', zhName: '克兰芝', area: 'Kranji', region: 'west', lat: 1.4251, lng: 103.7621 },
  { code: 'NS8', name: 'Marsiling', zhName: '马西岭', area: 'Woodlands', region: 'central', lat: 1.4325, lng: 103.7741 },
  { code: 'NS9 / TE2', name: 'Woodlands', zhName: '兀兰', area: 'Woodlands', region: 'central', lat: 1.4370, lng: 103.7865 },
  { code: 'NS10', name: 'Admiralty', zhName: '海军部', area: 'Woodlands', region: 'central', lat: 1.4406, lng: 103.8009 },
  { code: 'NS11', name: 'Sembawang', zhName: '三巴旺', area: 'Sembawang', region: 'central', lat: 1.4491, lng: 103.8200 },
  { code: 'NS12', name: 'Canberra', zhName: '坎贝拉', area: 'Sembawang', region: 'central', lat: 1.4431, lng: 103.8297 },
  { code: 'NS13', name: 'Yishun', zhName: '义顺', area: 'Yishun', region: 'central', lat: 1.4295, lng: 103.8350 },
  { code: 'NS14', name: 'Khatib', zhName: '卡迪', area: 'Yishun', region: 'central', lat: 1.4174, lng: 103.8329 },
  { code: 'NS15', name: 'Yio Chu Kang', zhName: '杨厝港', area: 'Ang Mo Kio', region: 'central', lat: 1.3817, lng: 103.8449 },
  { code: 'NS16', name: 'Ang Mo Kio', zhName: '宏茂桥', area: 'Ang Mo Kio', region: 'central', lat: 1.3700, lng: 103.8496 },
  { code: 'NS17 / CC15', name: 'Bishan', zhName: '碧山', area: 'Bishan', region: 'central', lat: 1.3508, lng: 103.8481 },
  { code: 'NS18', name: 'Braddell', zhName: '布莱德', area: 'Toa Payoh', region: 'central', lat: 1.3405, lng: 103.8468 },
  { code: 'NS19', name: 'Toa Payoh', zhName: '大巴窑', area: 'Toa Payoh', region: 'central', lat: 1.3326, lng: 103.8475 },
  { code: 'NS20', name: 'Novena', zhName: '诺维娜', area: 'Novena', region: 'central', lat: 1.3204, lng: 103.8438 },
  { code: 'NS21 / DT11', name: 'Newton', zhName: '纽顿', area: 'Newton', region: 'central', lat: 1.3129, lng: 103.8380 },
  { code: 'NS22 / TE14', name: 'Orchard', zhName: '乌节', area: 'Orchard', region: 'central', lat: 1.3040, lng: 103.8318 },
  { code: 'NS23', name: 'Somerset', zhName: '索美塞', area: 'Orchard', region: 'central', lat: 1.3005, lng: 103.8390 },
  { code: 'NS24 / NE6 / CC1', name: 'Dhoby Ghaut', zhName: '多美歌', area: 'Orchard', region: 'central', lat: 1.2993, lng: 103.8458 },
  { code: 'NS27 / CE2 / TE20', name: 'Marina Bay', zhName: '滨海湾', area: 'Marina Bay', region: 'south', lat: 1.2764, lng: 103.8546 },

  // North-East Line (NE)
  { code: 'NE1 / CC29', name: 'HarbourFront', zhName: '港湾', area: 'HarbourFront', region: 'south', lat: 1.2654, lng: 103.8222 },
  { code: 'NE4 / DT19', name: 'Chinatown', zhName: '牛车水', area: 'Chinatown', region: 'south', lat: 1.2843, lng: 103.8435 },
  { code: 'NE5', name: 'Clarke Quay', zhName: '克拉码头', area: 'Singapore River', region: 'central', lat: 1.2887, lng: 103.8466 },
  { code: 'NE7 / DT12', name: 'Little India', zhName: '小印度', area: 'Little India', region: 'central', lat: 1.3067, lng: 103.8492 },
  { code: 'NE8', name: 'Farrer Park', zhName: '花拉公园', area: 'Farrer Park', region: 'central', lat: 1.3124, lng: 103.8542 },
  { code: 'NE9', name: 'Boon Keng', zhName: '文庆', area: 'Kallang', region: 'central', lat: 1.3194, lng: 103.8617 },
  { code: 'NE10', name: 'Potong Pasir', zhName: '波东巴西', area: 'Toa Payoh', region: 'central', lat: 1.3314, lng: 103.8690 },
  { code: 'NE11', name: 'Woodleigh', zhName: '兀里', area: 'Bidadari', region: 'central', lat: 1.3392, lng: 103.8708 },
  { code: 'NE12 / CC13', name: 'Serangoon', zhName: '实龙岗', area: 'Serangoon', region: 'central', lat: 1.3497, lng: 103.8736 },
  { code: 'NE13', name: 'Kovan', zhName: '高文', area: 'Hougang', region: 'east', lat: 1.3602, lng: 103.8851 },
  { code: 'NE14', name: 'Hougang', zhName: '后港', area: 'Hougang', region: 'east', lat: 1.3713, lng: 103.8924 },
  { code: 'NE15', name: 'Buangkok', zhName: '万国', area: 'Sengkang', region: 'east', lat: 1.3830, lng: 103.8931 },
  { code: 'NE16', name: 'Sengkang', zhName: '盛港', area: 'Sengkang', region: 'east', lat: 1.3917, lng: 103.8955 },
  { code: 'NE17', name: 'Punggol', zhName: '榜鹅', area: 'Punggol', region: 'east', lat: 1.4053, lng: 103.9023 },

  // Circle Line (CC)
  { code: 'CC2', name: 'Bras Basah', zhName: '百胜', area: 'Bugis', region: 'central', lat: 1.2969, lng: 103.8507 },
  { code: 'CC3', name: 'Esplanade', zhName: '滨海中心', area: 'Marina Centre', region: 'central', lat: 1.2937, lng: 103.8554 },
  { code: 'CC4 / DT15', name: 'Promenade', zhName: '宝门廊', area: 'Marina Centre', region: 'central', lat: 1.2931, lng: 103.8611 },
  { code: 'CC5', name: 'Nicoll Highway', zhName: '尼诰大道', area: 'Kallang', region: 'central', lat: 1.2998, lng: 103.8636 },
  { code: 'CC6', name: 'Stadium', zhName: '体育场', area: 'Kallang', region: 'central', lat: 1.3028, lng: 103.8753 },
  { code: 'CC7', name: 'Mountbatten', zhName: '蒙巴登', area: 'Kallang', region: 'east', lat: 1.3062, lng: 103.8825 },
  { code: 'CC8', name: 'Dakota', zhName: '达科达', area: 'Geylang', region: 'east', lat: 1.3085, lng: 103.8891 },
  { code: 'CC10 / DT26', name: 'MacPherson', zhName: '麦波申', area: 'Geylang', region: 'east', lat: 1.3266, lng: 103.8893 },
  { code: 'CC11', name: 'Tai Seng', zhName: '大成', area: 'Paya Lebar', region: 'east', lat: 1.3351, lng: 103.8884 },
  { code: 'CC12', name: 'Bartley', zhName: '巴特礼', area: 'Serangoon', region: 'east', lat: 1.3425, lng: 103.8802 },
  { code: 'CC14', name: 'Lorong Chuan', zhName: '罗弄泉', area: 'Serangoon', region: 'central', lat: 1.3516, lng: 103.8641 },
  { code: 'CC16', name: 'Marymount', zhName: '玛丽蒙', area: 'Bishan', region: 'central', lat: 1.3487, lng: 103.8394 },
  { code: 'CC17 / TE9', name: 'Caldecott', zhName: '加利谷', area: 'Toa Payoh', region: 'central', lat: 1.3377, lng: 103.8395 },
  { code: 'CC19 / DT9', name: 'Botanic Gardens', zhName: '植物园', area: 'Bukit Timah', region: 'central', lat: 1.3224, lng: 103.8150 },
  { code: 'CC20', name: 'Farrer Road', zhName: '花拉路', area: 'Bukit Timah', region: 'central', lat: 1.3174, lng: 103.8074 },
  { code: 'CC21', name: 'Holland Village', zhName: '荷兰村', area: 'Holland Village', region: 'west', lat: 1.3119, lng: 103.7962 },
  { code: 'CC23', name: 'one-north', zhName: '纬壹', area: 'Queenstown', region: 'west', lat: 1.2998, lng: 103.7875 },
  { code: 'CC24', name: 'Kent Ridge', zhName: '肯特岗', area: 'Queenstown', region: 'west', lat: 1.2935, lng: 103.7846 },
  { code: 'CC25', name: 'Haw Par Villa', zhName: '虎豹别墅', area: 'Pasir Panjang', region: 'west', lat: 1.2826, lng: 103.7817 },
  { code: 'CC26', name: 'Pasir Panjang', zhName: '巴西班让', area: 'Pasir Panjang', region: 'south', lat: 1.2762, lng: 103.7913 },
  { code: 'CC27', name: 'Labrador Park', zhName: '拉柏多公园', area: 'Bukit Merah', region: 'south', lat: 1.2723, lng: 103.8026 },
  { code: 'CC28', name: 'Telok Blangah', zhName: '直落布兰雅', area: 'Bukit Merah', region: 'south', lat: 1.2707, lng: 103.8098 },
  { code: 'CE1 / DT16', name: 'Bayfront', zhName: '海湾舫', area: 'Marina Bay', region: 'south', lat: 1.2819, lng: 103.8590 },

  // Downtown Line (DT)
  { code: 'DT1 / BP6', name: 'Bukit Panjang', zhName: '武吉班让', area: 'Bukit Panjang', region: 'west', lat: 1.3790, lng: 103.7615 },
  { code: 'DT2', name: 'Cashew', zhName: '凯秀', area: 'Bukit Panjang', region: 'west', lat: 1.3698, lng: 103.7644 },
  { code: 'DT3', name: 'Hillview', zhName: '山景', area: 'Bukit Batok', region: 'west', lat: 1.3623, lng: 103.7674 },
  { code: 'DT5', name: 'Beauty World', zhName: '美世界', area: 'Bukit Timah', region: 'west', lat: 1.3412, lng: 103.7758 },
  { code: 'DT6', name: 'King Albert Park', zhName: '阿尔柏王园', area: 'Bukit Timah', region: 'west', lat: 1.3357, lng: 103.7834 },
  { code: 'DT7', name: 'Sixth Avenue', zhName: '第六道', area: 'Bukit Timah', region: 'central', lat: 1.3309, lng: 103.7969 },
  { code: 'DT8', name: 'Tan Kah Kee', zhName: '陈嘉庚', area: 'Bukit Timah', region: 'central', lat: 1.3256, lng: 103.8078 },
  { code: 'DT10 / TE11', name: 'Stevens', zhName: '史蒂芬', area: 'Tanglin', region: 'central', lat: 1.3201, lng: 103.8260 },
  { code: 'DT13', name: 'Rochor', zhName: '梧槽', area: 'Rochor', region: 'central', lat: 1.3039, lng: 103.8528 },
  { code: 'DT17', name: 'Downtown', zhName: '市中心', area: 'CBD', region: 'south', lat: 1.2794, lng: 103.8528 },
  { code: 'DT18', name: 'Telok Ayer', zhName: '直落亚逸', area: 'CBD', region: 'south', lat: 1.2821, lng: 103.8486 },
  { code: 'DT20', name: 'Fort Canning', zhName: '福康宁', area: 'Singapore River', region: 'central', lat: 1.2925, lng: 103.8443 },
  { code: 'DT21', name: 'Bencoolen', zhName: '明古连', area: 'Bugis', region: 'central', lat: 1.2989, lng: 103.8504 },
  { code: 'DT22', name: 'Jalan Besar', zhName: '惹兰勿刹', area: 'Little India', region: 'central', lat: 1.3052, lng: 103.8553 },
  { code: 'DT23', name: 'Bendemeer', zhName: '明地迷亚', area: 'Kallang', region: 'central', lat: 1.3137, lng: 103.8630 },
  { code: 'DT24', name: 'Geylang Bahru', zhName: '芽笼巴鲁', area: 'Kallang', region: 'central', lat: 1.3213, lng: 103.8716 },
  { code: 'DT25', name: 'Mattar', zhName: '玛达', area: 'Geylang', region: 'east', lat: 1.3269, lng: 103.8832 },
  { code: 'DT27', name: 'Ubi', zhName: '乌美', area: 'Geylang', region: 'east', lat: 1.3299, lng: 103.8992 },
  { code: 'DT28', name: 'Kaki Bukit', zhName: '加基武吉', area: 'Bedok', region: 'east', lat: 1.3350, lng: 103.9085 },
  { code: 'DT29', name: 'Bedok North', zhName: '勿洛北', area: 'Bedok', region: 'east', lat: 1.3347, lng: 103.9179 },
  { code: 'DT30', name: 'Bedok Reservoir', zhName: '勿洛蓄水池', area: 'Bedok', region: 'east', lat: 1.3366, lng: 103.9322 },
  { code: 'DT31', name: 'Tampines West', zhName: '淡滨尼西', area: 'Tampines', region: 'east', lat: 1.3455, lng: 103.9384 },
  { code: 'DT33', name: 'Tampines East', zhName: '淡滨尼东', area: 'Tampines', region: 'east', lat: 1.3562, lng: 103.9546 },
  { code: 'DT34', name: 'Upper Changi', zhName: '樟宜上段', area: 'Changi', region: 'east', lat: 1.3417, lng: 103.9615 },

  // Thomson-East Coast Line (TE)
  { code: 'TE1', name: 'Woodlands North', zhName: '兀兰北', area: 'Woodlands', region: 'central', lat: 1.4483, lng: 103.7857 },
  { code: 'TE3', name: 'Woodlands South', zhName: '兀兰南', area: 'Woodlands', region: 'central', lat: 1.4274, lng: 103.7932 },
  { code: 'TE4', name: 'Springleaf', zhName: '春叶', area: 'Yishun', region: 'central', lat: 1.3976, lng: 103.8179 },
  { code: 'TE5', name: 'Lentor', zhName: '伦多', area: 'Ang Mo Kio', region: 'central', lat: 1.3855, lng: 103.8357 },
  { code: 'TE6', name: 'Mayflower', zhName: '美华', area: 'Ang Mo Kio', region: 'central', lat: 1.3715, lng: 103.8366 },
  { code: 'TE7', name: 'Bright Hill', zhName: '光明山', area: 'Bishan', region: 'central', lat: 1.3633, lng: 103.8329 },
  { code: 'TE8', name: 'Upper Thomson', zhName: '汤申路上段', area: 'Bishan', region: 'central', lat: 1.3544, lng: 103.8329 },
  { code: 'TE12', name: 'Napier', zhName: '纳比雅', area: 'Tanglin', region: 'central', lat: 1.3068, lng: 103.8190 },
  { code: 'TE13', name: 'Orchard Boulevard', zhName: '乌节林荫道', area: 'Orchard', region: 'central', lat: 1.3024, lng: 103.8239 },
  { code: 'TE15', name: 'Great World', zhName: '大世界', area: 'River Valley', region: 'central', lat: 1.2939, lng: 103.8337 },
  { code: 'TE16', name: 'Havelock', zhName: '合乐', area: 'Outram', region: 'south', lat: 1.2885, lng: 103.8336 },
  { code: 'TE18', name: 'Maxwell', zhName: '麦士威', area: 'Chinatown', region: 'south', lat: 1.2805, lng: 103.8439 },
  { code: 'TE19', name: 'Shenton Way', zhName: '珊顿道', area: 'CBD', region: 'south', lat: 1.2777, lng: 103.8504 },
  { code: 'TE22', name: 'Gardens by the Bay', zhName: '滨海湾花园', area: 'Marina Bay', region: 'south', lat: 1.2785, lng: 103.8675 },
  { code: 'TE23', name: 'Tanjong Rhu', zhName: '丹戎禺', area: 'Kallang', region: 'east', lat: 1.2973, lng: 103.8736 },
  { code: 'TE24', name: 'Katong Park', zhName: '加东公园', area: 'Marine Parade', region: 'east', lat: 1.2977, lng: 103.8861 },
  { code: 'TE25', name: 'Tanjong Katong', zhName: '丹戎加东', area: 'Marine Parade', region: 'east', lat: 1.2993, lng: 103.8973 },
  { code: 'TE26', name: 'Marine Parade', zhName: '马林百列', area: 'Marine Parade', region: 'east', lat: 1.3026, lng: 103.9050 },
  { code: 'TE27', name: 'Marine Terrace', zhName: '马林台', area: 'Marine Parade', region: 'east', lat: 1.3067, lng: 103.9151 },
  { code: 'TE28', name: 'Siglap', zhName: '实乞纳', area: 'Bedok', region: 'east', lat: 1.3100, lng: 103.9296 },
  { code: 'TE29', name: 'Bayshore', zhName: '碧湾', area: 'Bedok', region: 'east', lat: 1.3131, lng: 103.9423 },
];

export function mrtToLocationHub(
  station: MrtStation,
  lang: 'en' | 'zh' = 'en'
): LocationHub {
  const idSlug = station.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id: `mrt-${idSlug}`,
    name:
      lang === 'zh'
        ? `${station.zhName}地铁站 (${station.name} MRT)`
        : `${station.name} MRT`,
    address:
      lang === 'zh'
        ? `${station.code} · ${station.area}, 新加坡`
        : `${station.code} · ${station.area}, Singapore`,
    area: station.area,
    postalCode: '',
    region: station.region,
    mrtExit: `${station.name} MRT (${station.code})`,
    lat: station.lat,
    lng: station.lng,
    isCustom: true,
  };
}

/**
 * Instant offline + online Singapore MRT station search.
 * Matches English name, Chinese name, station code (e.g. "EW26"), or area (e.g. "lakeside", "湖畔", "lakeside mrt").
 */
export function searchSingaporeMrtStations(
  query: string,
  lang: 'en' | 'zh' = 'en'
): LocationHub[] {
  const raw = query.trim().toLowerCase();
  if (!raw) return [];

  // Strip optional trailing "mrt", "station", "地铁站", "站" so "lakeside mrt" or "湖畔站" matches cleanly
  const cleaned = raw
    .replace(/\b(mrt|station|stn)\b/g, '')
    .replace(/(地铁站|地铁|站)/g, '')
    .trim();
  const token = cleaned || raw;

  const scored = SG_MRT_STATIONS.map((s) => {
    const en = s.name.toLowerCase();
    const zh = s.zhName.toLowerCase();
    const code = s.code.toLowerCase();
    const area = s.area.toLowerCase();

    let score = 0;
    if (en === token || zh === token || code === token) score = 100;
    else if (en.startsWith(token) || zh.startsWith(token) || code.startsWith(token))
      score = 80;
    else if (
      en.includes(token) ||
      zh.includes(token) ||
      code.includes(token) ||
      `${en} mrt`.includes(raw) ||
      `${zh}地铁站`.includes(raw)
    )
      score = 60;
    else if (area.includes(token)) score = 35;

    return { station: s, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return scored.map(({ station }) => mrtToLocationHub(station, lang));
}
