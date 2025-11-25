
import { DaySchedule, ActivityType, FlightInfo } from './types';

export const FLIGHTS: { outbound: FlightInfo; inbound: FlightInfo } = {
  outbound: {
    date: '05.03',
    airline: '中華航空',
    flightNumber: 'CI110',
    route: '台北 (TPE) → 福岡 (FUK)',
    time: '06:50 - 09:55',
    terminal: '2',
  },
  inbound: {
    date: '05.10',
    airline: '中華航空',
    flightNumber: 'CI117',
    route: '福岡 (FUK) → 台北 (TPE)',
    time: '21:00 - 22:25',
    terminal: '1',
  },
};

export const ITINERARY: DaySchedule[] = [
  {
    date: '05.03',
    dayOfWeek: '週三',
    title: '抵達 & 紫藤花海',
    items: [
      { id: '1-1', time: '04:50', title: '桃園機場集合', location: '桃園國際機場', type: ActivityType.Transport },
      { id: '1-2', time: '09:55', title: '抵達福岡機場', location: 'Fukuoka Airport', type: ActivityType.Transport, description: '領取租車或搭乘巴士。' },
      { id: '1-3', time: '11:55', title: '博多車站', location: 'Hakata Station', type: ActivityType.Transport, description: '從國際航廈搭乘巴士 (6/7號月台) 前往博多站 (約15-20分鐘)。' },
      { id: '1-4', time: '14:30', title: '河內藤園', location: 'Kawachi Wisteria Garden', type: ActivityType.Sightseeing, description: '著名的紫藤花隧道。擁有22種品種，包括110公尺與80公尺的長隧道。' },
      { id: '1-5', time: '17:00', title: '入住 Airbnb/飯店', location: 'Fukuoka', type: ActivityType.Accommodation },
    ],
  },
  {
    date: '05.04',
    dayOfWeek: '週四',
    title: '大分 & 由布院',
    items: [
      { id: '2-1', time: '09:00', title: '出發', location: 'Fukuoka', type: ActivityType.Transport },
      { id: '2-2', time: '09:30', title: '大分海洋宮殿水族館 (海之卵)', location: 'Oita Marine Palace Aquarium "Umitamago"', type: ActivityType.Sightseeing, description: '與別府灣景觀融合的現代化水族館。必看海象仰臥起坐表演！' },
      { id: '2-3', time: '14:00', title: '由布院花卉村 (Yufuin Floral Village)', location: 'Yufuin Floral Village', type: ActivityType.Sightseeing, description: '英國科茨沃爾德風格的童話村，有魔女宅急便的琪琪麵包店。' },
      { id: '2-4', time: '15:30', title: '金鱗湖', location: 'Kinrin Lake', type: ActivityType.Sightseeing, description: '溫泉與清水混合的湖泊，清晨時常霧氣繚繞。' },
      { id: '2-5', time: '16:00', title: '點心時間', location: 'Yufuin Street', type: ActivityType.Food, notes: ['B-speak 生乳捲', 'Milch 半熟起司蛋糕', '金賞可樂餅', '花麴菊家布丁銅鑼燒'] },
    ],
  },
  {
    date: '05.05',
    dayOfWeek: '週五',
    title: '野生動物園 & 地獄溫泉',
    items: [
      { id: '3-1', time: '08:00', title: '出發', location: 'Yufuin', type: ActivityType.Transport },
      { id: '3-2', time: '08:30', title: '九州自然動物公園', location: 'African Safari Kyushu', type: ActivityType.Sightseeing, description: '搭乘叢林巴士近距離餵食獅子和熊。園區廣達115萬平方公尺。' },
      { id: '3-3', time: '14:00', title: '別府地獄巡禮', location: 'Umi Jigoku', type: ActivityType.Sightseeing, description: '海地獄 (藍)、血池地獄 (紅)、龍卷地獄 (間歇泉)。' },
    ],
  },
  {
    date: '05.06',
    dayOfWeek: '週六',
    title: '高千穗秘境之旅',
    items: [
      { id: '4-1', time: '09:00', title: '出發', location: 'Beppu', type: ActivityType.Transport },
      { id: '4-2', time: '09:40', title: '九重夢大吊橋', location: 'Kokonoe Yume Suspension Bridge', type: ActivityType.Sightseeing, description: '日本最高的人行專用吊橋。' },
      { id: '4-3', time: '11:30', title: '原尻瀑布', location: 'Harajiri Falls', type: ActivityType.Sightseeing, description: '被譽為「東洋的尼加拉瓜瀑布」。' },
      { id: '4-4', time: '15:00', title: '上色見熊野座神社', location: 'Kamishikimi Kumanoimasu Shrine', type: ActivityType.Sightseeing, description: '充滿神秘氛圍，宛如動畫「螢火蟲之墓」場景的隱世神社。' },
      { id: '4-5', time: '16:50', title: '白川水源', location: 'Shirakawa Source', type: ActivityType.Sightseeing, description: '來自阿蘇山的純淨地下水，被選為日本名水百選。' },
      { id: '4-6', time: '18:00', title: '晚餐：高千穗牛', location: 'Takachiho', type: ActivityType.Food, description: '享用連續15年獲得內閣總理大臣賞的宮崎牛。' },
    ],
  },
  {
    date: '05.07',
    dayOfWeek: '週日',
    title: '峽谷划船 & 神話',
    items: [
      { id: '5-1', time: '04:40', title: '國見之丘 (日出)', location: 'Kunimigaoka Observation Deck', type: ActivityType.Sightseeing, description: '著名的雲海觀賞景點。' },
      { id: '5-2', time: '10:00', title: '高千穗峽划船', location: 'Takachiho Gorge', type: ActivityType.Sightseeing, description: '在斷崖絕壁間划船，近距離欣賞真名井瀑布。' },
      { id: '5-3', time: '11:30', title: '元祖流水麵', location: 'Chiho no Ie', type: ActivityType.Food, description: '體驗傳統竹管流水麵線。' },
      { id: '5-4', time: '14:30', title: '高千穗天照小火車', location: 'Takachiho Amaterasu Railway', type: ActivityType.Sightseeing, description: '搭乘無車頂小火車行駛在舊鐵道上，風景壯觀。' },
      { id: '5-5', time: '15:30', title: '天岩戶神社', location: 'Amanoiwato Shrine', type: ActivityType.Sightseeing, description: '傳說中太陽女神天照大神藏身的岩洞。' },
    ],
  },
  {
    date: '05.08',
    dayOfWeek: '週一',
    title: '返回博多 & 糸島',
    items: [
      { id: '6-1', time: '09:00', title: '出發', location: 'Takachiho', type: ActivityType.Transport },
      { id: '6-2', time: '11:00', title: '福島八幡宮', location: 'Fukushima Hachimangu', type: ActivityType.Sightseeing, description: '以特殊造型的御守聞名。' },
      { id: '6-3', time: '13:00', title: '高良大社', location: 'Kora Taisha', type: ActivityType.Sightseeing, description: '可遠眺整個久留米市區。' },
      { id: '6-4', time: '15:00', title: '糸島 (櫻井二見浦 夫婦岩)', location: 'Sakurai Futamigaura', type: ActivityType.Sightseeing, description: '入選日本夕陽百選，海上有白色鳥居與夫婦岩。' },
      { id: '6-5', time: '19:00', title: '博多還車', location: 'Hakata Station', type: ActivityType.Transport },
      { id: '6-6', time: '20:30', title: '晚餐：Nikunichi (肉いち)', location: 'Nikunichi Hakata', type: ActivityType.Food, description: '高CP值的頂級黑毛和牛燒肉店。' },
    ],
  },
  {
    date: '05.09',
    dayOfWeek: '週二',
    title: '博多市區購物',
    items: [
      { id: '7-1', time: '全日', title: '博多站周邊購物', location: 'Hakata', type: ActivityType.Shopping, description: '探索各大百貨商場。' },
      { id: '7-2', time: '10:00', title: '博多運河城', location: 'Canal City Hakata', type: ActivityType.Shopping, description: '有 Jump Shop、吉卜力商店及水舞秀。' },
      { id: '7-3', time: '14:00', title: '福岡 LaLaport', location: 'Lalaport Fukuoka', type: ActivityType.Shopping, description: '必看門口 1:1 RX-93 Nu 鋼彈立像與燈光秀。' },
      { id: '7-4', time: '18:00', title: '天神地下街', location: 'Tenjin Underground Shopping Center', type: ActivityType.Shopping, description: '全長600公尺，以雜貨及藥妝為主。' },
    ],
  },
  {
    date: '05.10',
    dayOfWeek: '週三',
    title: '最後採買 & 返家',
    items: [
      { id: '8-1', time: '10:00', title: 'MARK IS 福岡', location: 'MARK IS Fukuoka Momochi', type: ActivityType.Shopping, description: '鄰近福岡巨蛋的大型商場。' },
      { id: '8-2', time: '14:00', title: '最後伴手禮', location: 'Hakata Station', type: ActivityType.Shopping, description: 'Ming 百貨 (90+ 店家)。' },
      { id: '8-3', time: '18:00', title: '前往機場', location: 'Fukuoka Airport', type: ActivityType.Transport },
      { id: '8-4', time: '21:00', title: '搭機返家', location: 'Fukuoka Airport', type: ActivityType.Transport, description: 'CI117 飛往台北' },
    ],
  },
];
