/* Subject registry. Keep published IDs/names stable; add future subjects here. */
"use strict";
const SUBJECTS = Object.freeze([
  {
    "id": "biology",
    "name": "生物",
    "enabled": true,
    "mark": "生",
    "style": "bio",
    "lessonOrder": 2,
    "legacyPrefix": "BIO",
    "lessonHome": "https://www.tabyue.com/bio/",
    "exam": {
      "label": "会考预计倒计时",
      "date": "2027-06-28",
      "note": "预计 6月28日，正式日期待公布"
    },
    "chapters": [
      [
        "生物的特征与细胞分裂",
        "https://www.tabyue.com/bio/life.html"
      ],
      [
        "显微镜与细胞",
        "https://www.tabyue.com/bio/cell.html"
      ],
      [
        "植物、动物与微生物的类群",
        "https://www.tabyue.com/bio/groups.html"
      ],
      [
        "生物的分类",
        "https://www.tabyue.com/bio/classify.html"
      ],
      [
        "植物的一生与蒸腾作用",
        "https://www.tabyue.com/bio/grow.html"
      ],
      [
        "光合作用与呼吸作用",
        "https://www.tabyue.com/bio/plant.html"
      ],
      [
        "人的生殖、青春期与营养",
        "https://www.tabyue.com/bio/human.html"
      ],
      [
        "消化与血液循环",
        "https://www.tabyue.com/bio/body.html"
      ],
      [
        "人体的呼吸与废物排出",
        "https://www.tabyue.com/bio/breath.html"
      ],
      [
        "反射与眼睛",
        "https://www.tabyue.com/bio/nerve.html"
      ],
      [
        "运动、听觉与激素调节",
        "https://www.tabyue.com/bio/move.html"
      ],
      [
        "健康地生活",
        "https://www.tabyue.com/bio/health.html"
      ],
      [
        "深圳湾的生态系统",
        "https://www.tabyue.com/bio/eco.html"
      ],
      [
        "生物的生殖和发育",
        "https://www.tabyue.com/bio/repro.html"
      ],
      [
        "遗传与变异",
        "https://www.tabyue.com/bio/gene.html"
      ],
      [
        "生物的进化与多样性保护",
        "https://www.tabyue.com/bio/evolve.html"
      ]
    ],
    "legacyQuestionLessons": [
      2,
      2,
      1,
      2,
      13,
      13,
      13,
      13,
      6,
      5,
      5,
      6,
      9,
      8,
      9,
      8,
      10,
      9,
      14,
      15,
      15,
      15,
      3,
      16,
      12,
      12,
      5,
      0,
      3,
      3
    ],
    "topicLessons": {
      "细胞与生物体": 2,
      "生态与环境": 13,
      "健康与免疫": 12,
      "微生物与发酵": 3,
      "生物的分类": 4,
      "遗传与变异": 15,
      "光合作用": 6,
      "显微镜与细胞": 2,
      "传染病与免疫": 12
    },
    "questionBank": "banks/biology.json"
  },
  {
    "id": "geography",
    "name": "地理",
    "enabled": true,
    "mark": "地",
    "style": "geo",
    "lessonOrder": 1,
    "legacyPrefix": "GEO",
    "lessonHome": "https://www.tabyue.com/geo/",
    "exam": {
      "label": "会考预计倒计时",
      "date": "2027-06-28",
      "note": "预计 6月28日，正式日期待公布"
    },
    "chapters": [
      [
        "地图与地形",
        "https://www.tabyue.com/geo/terrain.html"
      ],
      [
        "地球与经纬网",
        "https://www.tabyue.com/geo/earth.html"
      ],
      [
        "公转与四季",
        "https://www.tabyue.com/geo/seasons.html"
      ],
      [
        "中国与世界地理",
        "https://www.tabyue.com/geo/regions.html"
      ],
      [
        "海陆变迁与板块运动",
        "https://www.tabyue.com/geo/plates.html"
      ],
      [
        "世界的居民与文化",
        "https://www.tabyue.com/geo/people.html"
      ],
      [
        "天气与气候",
        "https://www.tabyue.com/geo/climate.html"
      ],
      [
        "天气预报与自然灾害",
        "https://www.tabyue.com/geo/hazards.html"
      ],
      [
        "认识大洲",
        "https://www.tabyue.com/geo/continents.html"
      ],
      [
        "了解地区",
        "https://www.tabyue.com/geo/areas.html"
      ],
      [
        "走近国家",
        "https://www.tabyue.com/geo/countries.html"
      ],
      [
        "中国的疆域与人口",
        "https://www.tabyue.com/geo/china.html"
      ],
      [
        "水循环与河流",
        "https://www.tabyue.com/geo/water.html"
      ],
      [
        "中国的自然资源",
        "https://www.tabyue.com/geo/resources.html"
      ],
      [
        "中国的产业与交通",
        "https://www.tabyue.com/geo/economy.html"
      ],
      [
        "中国的地域差异与区域发展",
        "https://www.tabyue.com/geo/zones.html"
      ],
      [
        "东北地区",
        "https://www.tabyue.com/geo/northeast.html"
      ],
      [
        "粤港澳大湾区与深圳",
        "https://www.tabyue.com/geo/bayarea.html"
      ],
      [
        "区域地理环境与未来图景",
        "https://www.tabyue.com/geo/places.html"
      ],
      [
        "建设永续发展的美丽中国",
        "https://www.tabyue.com/geo/green.html"
      ]
    ],
    "legacyQuestionLessons": [
      2,
      2,
      1,
      1,
      3,
      3,
      8,
      7,
      7,
      7,
      9,
      10,
      11,
      5,
      16,
      12,
      4,
      16,
      13,
      14,
      14,
      16,
      15,
      15,
      18,
      18,
      8,
      13,
      7,
      12
    ],
    "topicLessons": {
      "地球运动": 3,
      "天气与气候": 7,
      "中国疆域与人口": 12,
      "产业与交通": 15,
      "粤港澳大湾区": 18,
      "等高线": 1,
      "等高线地形图": 1,
      "中国的自然资源": 14,
      "区域差异与区域发展": 16,
      "地图与地形": 1
    },
    "questionBank": "banks/geography.json"
  },
  {
    "id": "history",
    "name": "历史",
    "enabled": true,
    "mark": "史",
    "style": "history",
    "lessonOrder": 3,
    "legacyPrefix": null,
    "lessonHome": null,
    "exam": null,
    "chapters": [
      [
        "第01课 鸦片战争",
        null
      ],
      [
        "第02课 第二次鸦片战争",
        null
      ],
      [
        "第03课 太平天国运动",
        null
      ],
      [
        "第04课 洋务运动和边疆危机",
        null
      ],
      [
        "第05课 甲午中日战争与列强瓜分中国狂潮",
        null
      ],
      [
        "第06课 戊戌变法",
        null
      ],
      [
        "第07课 义和团运动和八国联军侵华",
        null
      ],
      [
        "第08课 中国同盟会",
        null
      ],
      [
        "第09课 辛亥革命",
        null
      ],
      [
        "第10课 帝制复辟与军阀割据",
        null
      ],
      [
        "第11课 五四运动",
        null
      ],
      [
        "第12课 中国共产党诞生",
        null
      ],
      [
        "第13课 国共合作与北伐战争",
        null
      ],
      [
        "第14课 毛泽东开辟井冈山道路",
        null
      ],
      [
        "第15课 中国工农红军长征与遵义会议",
        null
      ],
      [
        "第16课 从九一八事变到西安事变",
        null
      ],
      [
        "第17课 七七事变与全民族抗战",
        null
      ],
      [
        "第18课 全民族抗战中的正面战场与敌后战场",
        null
      ],
      [
        "第19课 抗日战争的胜利",
        null
      ],
      [
        "第20课 国民党挑起内战",
        null
      ],
      [
        "第21课 人民解放战争的胜利",
        null
      ]
    ],
    "legacyQuestionLessons": [],
    "topicLessons": {},
    "questionBank": "banks/history.json"
  },
  {
    "id": "english",
    "name": "英语",
    "enabled": true,
    "mark": "英",
    "style": "eng",
    "lessonOrder": 4,
    "legacyPrefix": "ENG",
    "lessonHome": null,
    "exam": null,
    "chapters": [
      [
        "Unit 1 · Look it up!",
        null
      ],
      [
        "Unit 2 · Amazing numbers",
        null
      ],
      [
        "Unit 3 · Our digital lives",
        null
      ],
      [
        "Unit 4 · Inventions",
        null
      ],
      [
        "Unit 5 · Going on an exchange trip",
        null
      ],
      [
        "Unit 6 · Wisdom counts",
        null
      ],
      [
        "Unit 7 · The secret of memory",
        null
      ],
      [
        "Unit 8 · Pets and us",
        null
      ]
    ],
    "legacyQuestionLessons": [],
    "topicLessons": {},
    "questionBank": "banks/english.json"
  }
].map(Object.freeze));
