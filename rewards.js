/* 生地练 · 由同步后的答题记录推导打卡与静态收藏。照片复用 yan/geo，署名逐项保留。 */
"use strict";
const REWARD_CATALOG=[
  {
    "id": "ak47",
    "name": "AK-47",
    "country": "苏联",
    "kind": "步枪",
    "imageAlt": "AK-47 实物照片",
    "image": "./assets/rewards/ak47.png",
    "credit": {
      "author": "Cpl. D.A. Haynes",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:AK-47_type_II.png"
    }
  },
  {
    "id": "m4a1",
    "name": "M4A1",
    "country": "美国",
    "kind": "卡宾枪",
    "imageAlt": "M4A1 实物照片",
    "image": "./assets/rewards/m4a1.png",
    "credit": {
      "author": "Source: PEO Soldier Derivative: User:MathKnight",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M4A1-flattop.png"
    }
  },
  {
    "id": "mp5",
    "name": "MP5",
    "country": "德国",
    "kind": "冲锋枪",
    "imageAlt": "MP5 实物照片",
    "image": "./assets/rewards/mp5.jpg",
    "credit": {
      "author": "Heckler_&amp;_Koch_MP5.jpg : Samuli Silvennoinen derivative work: Regi51",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Heckler_%26_Koch_MP5-2.jpg"
    }
  },
  {
    "id": "aug",
    "name": "Steyr AUG",
    "country": "奥地利",
    "kind": "步枪",
    "imageAlt": "Steyr AUG 实物照片",
    "image": "./assets/rewards/aug.png",
    "credit": {
      "author": "MoserB",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Steyr_AUG_5,56_mm_noBG.png"
    }
  },
  {
    "id": "famas",
    "name": "FAMAS F1",
    "country": "法国",
    "kind": "步枪",
    "imageAlt": "FAMAS F1 实物照片",
    "image": "./assets/rewards/famas.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:FAMAS_F1_with_bayonet.jpg"
    }
  },
  {
    "id": "p90",
    "name": "FN P90",
    "country": "比利时",
    "kind": "个人防卫武器",
    "imageAlt": "FN P90 实物照片",
    "image": "./assets/rewards/p90.jpg",
    "credit": {
      "author": "DickClarkMises",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:FN_P90_PDW.jpg"
    }
  },
  {
    "id": "scar",
    "name": "FN SCAR-L",
    "country": "比利时",
    "kind": "步枪",
    "imageAlt": "FN SCAR-L 实物照片",
    "image": "./assets/rewards/scar.png",
    "credit": {
      "author": "Mitch Barrie；背景移除：Auge=mit",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:FN_SCAR-L_noBG.png"
    }
  },
  {
    "id": "g36",
    "name": "G36",
    "country": "德国",
    "kind": "步枪",
    "imageAlt": "G36 实物照片",
    "image": "./assets/rewards/g36.png",
    "credit": {
      "author": "Quelle: DomoK / Freisteller, Erweiterung, Bildbearbeitung &amp; Retusche von Auge=mit",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gewehr_G36_noBG.png"
    }
  },
  {
    "id": "glock",
    "name": "GLOCK 19",
    "country": "奥地利",
    "kind": "手枪",
    "imageAlt": "GLOCK 19 实物照片",
    "image": "./assets/rewards/glock.jpg",
    "credit": {
      "author": "Martin1998cz",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Glock_19_Gen_4_white_background.JPG"
    }
  },
  {
    "id": "deagle",
    "name": "Desert Eagle",
    "country": "美国 / 以色列",
    "kind": "手枪",
    "imageAlt": "Desert Eagle 实物照片",
    "image": "./assets/rewards/deagle.jpg",
    "credit": {
      "author": "DeepThunder",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Desert_Eagle_Chrome_(cropped).JPG"
    }
  },
  {
    "id": "aw",
    "name": "AW · Psg 90",
    "country": "英国",
    "kind": "狙击步枪",
    "imageAlt": "AW · Psg 90 实物照片",
    "image": "./assets/rewards/aw.png",
    "credit": {
      "author": "Mr Bullitt",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Accuracy_International_Arctic_Warfare_-_Psg_90_G24.png"
    }
  },
  {
    "id": "m16",
    "name": "M16A1",
    "country": "美国",
    "kind": "步枪",
    "imageAlt": "M16A1 实物照片",
    "image": "./assets/rewards/m16.jpg",
    "credit": {
      "author": "U.S. Marine Corps photo illustration by Sgt. James Stanfield",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M16A1_rifle.jpg"
    }
  }
];
const REWARD_V2_NEW_CATALOG=Object.freeze(
[
  {
    "id": "fedorov",
    "name": "Fedorov M1916",
    "kind": "历史经典",
    "imageAlt": "Fedorov M1916 实物照片",
    "image": "./assets/rewards/v2/fedorov.jpg",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Hmaag",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Avtomat_M1916_Fedorov_noBG.jpg"
    }
  },
  {
    "id": "bennett-haviland",
    "name": "Bennett & Haviland",
    "kind": "历史经典",
    "imageAlt": "Bennett & Haviland 实物照片",
    "image": "./assets/rewards/v2/bennett-haviland.jpg",
    "credit": {
      "author": "Auckland War Memorial Museum Tāmaki Paenga Hira",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Bennett_%26_Haviland_Many-Chambered_Revolving_Rifle_(left_side).jpg"
    }
  },
  {
    "id": "burnside",
    "name": "Burnside Carbine",
    "kind": "历史经典",
    "imageAlt": "Burnside Carbine 实物照片",
    "image": "./assets/rewards/v2/burnside.png",
    "credit": {
      "author": "David Cole",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Burnside_Carbine.png"
    }
  },
  {
    "id": "gewehr98",
    "name": "Gewehr 98",
    "kind": "历史经典",
    "imageAlt": "Gewehr 98 实物照片",
    "image": "./assets/rewards/v2/gewehr98.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gewehr_98_noBG.jpg"
    }
  },
  {
    "id": "g3",
    "name": "H&K G3",
    "kind": "步枪",
    "imageAlt": "H&K G3 实物照片",
    "image": "./assets/rewards/v2/g3.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:H%26K_G3FS.jpg"
    }
  },
  {
    "id": "henry",
    "name": "Henry Rifle",
    "kind": "历史经典",
    "imageAlt": "Henry Rifle 实物照片",
    "image": "./assets/rewards/v2/henry.png",
    "credit": {
      "author": "Stones River National Battlefield Tennessee, US NPS",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Henry_rifle.png"
    }
  },
  {
    "id": "tavor-x95",
    "name": "Tavor X95",
    "kind": "步枪",
    "imageAlt": "Tavor X95 实物照片",
    "image": "./assets/rewards/v2/tavor-x95.jpg",
    "credit": {
      "author": "Dr. Zachi Evenor",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:IDF_Tavor_X95_Flattop_-_Zachi_Evenor_2019.jpg"
    }
  },
  {
    "id": "kar98k",
    "name": "Kar 98k",
    "kind": "历史经典",
    "imageAlt": "Kar 98k 实物照片",
    "image": "./assets/rewards/v2/kar98k.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum) through the Digital Museum (http://www.digitaltmuseum.se)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kar_98K_noBG.jpg"
    }
  },
  {
    "id": "m1-garand",
    "name": "M1 Garand",
    "kind": "历史经典",
    "imageAlt": "M1 Garand 实物照片",
    "image": "./assets/rewards/v2/m1-garand.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:M1_Garand_rifle_USA_noBg_cropped.jpg"
    }
  },
  {
    "id": "m14",
    "name": "M14",
    "kind": "步枪",
    "imageAlt": "M14 实物照片",
    "image": "./assets/rewards/v2/m14.jpg",
    "credit": {
      "author": "U.S. Marine Corps photo illustration by Sgt. James Stanfield",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M14_rifle.jpg"
    }
  },
  {
    "id": "rk62",
    "name": "RK 62",
    "kind": "步枪",
    "imageAlt": "RK 62 实物照片",
    "image": "./assets/rewards/v2/rk62.jpg",
    "credit": {
      "author": "Gentlemanxxx",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:RK62.jpg"
    }
  },
  {
    "id": "sig550",
    "name": "SIG 550",
    "kind": "步枪",
    "imageAlt": "SIG 550 实物照片",
    "image": "./assets/rewards/v2/sig550.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:SIG_550_IMG_3272.jpg"
    }
  },
  {
    "id": "sks",
    "name": "SKS",
    "kind": "历史经典",
    "imageAlt": "SKS 实物照片",
    "image": "./assets/rewards/v2/sks.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Simonow_SKS_45_noBG.jpg"
    }
  },
  {
    "id": "springfield1903",
    "name": "Springfield 1903",
    "kind": "历史经典",
    "imageAlt": "Springfield 1903 实物照片",
    "image": "./assets/rewards/v2/springfield1903.jpg",
    "credit": {
      "author": "U.S. Marine Corps photo illustration by Sgt. James Stanfield",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Springfield_1903.jpg"
    }
  },
  {
    "id": "stg44",
    "name": "StG 44",
    "kind": "历史经典",
    "imageAlt": "StG 44 实物照片",
    "image": "./assets/rewards/v2/stg44.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sturmgewehr44_noBG(1).jpg"
    }
  },
  {
    "id": "svt40",
    "name": "SVT-40",
    "kind": "历史经典",
    "imageAlt": "SVT-40 实物照片",
    "image": "./assets/rewards/v2/svt40.jpg",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:SVT-40_(cropped,_nb).jpg"
    }
  },
  {
    "id": "sharps",
    "name": "Sharps Carbine",
    "kind": "历史经典",
    "imageAlt": "Sharps Carbine 实物照片",
    "image": "./assets/rewards/v2/sharps.jpg",
    "credit": {
      "author": "National Museum of American History",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Sharps_Carbine_at_the_National_Museum_of_American_History.jpg"
    }
  },
  {
    "id": "beretta92",
    "name": "Beretta 92FS",
    "kind": "手枪",
    "imageAlt": "Beretta 92FS 实物照片",
    "image": "./assets/rewards/v2/beretta92.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Beretta_92FS_hand_gun.jpg"
    }
  },
  {
    "id": "browning1900",
    "name": "FN Browning 1900",
    "kind": "历史经典",
    "imageAlt": "FN Browning 1900 实物照片",
    "image": "./assets/rewards/v2/browning1900.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Browning_1900_(6971783631).jpg"
    }
  },
  {
    "id": "browning-hp",
    "name": "Browning Hi-Power",
    "kind": "手枪",
    "imageAlt": "Browning Hi-Power 实物照片",
    "image": "./assets/rewards/v2/browning-hp.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Browning_High-Power_9mm_IMG_1526.jpg"
    }
  },
  {
    "id": "m1911",
    "name": "Colt M1911A1",
    "kind": "历史经典",
    "imageAlt": "Colt M1911A1 实物照片",
    "image": "./assets/rewards/v2/m1911.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Colt_1911A1_WW2_(6971785559).jpg"
    }
  },
  {
    "id": "fn57",
    "name": "FN Five-seveN",
    "kind": "手枪",
    "imageAlt": "FN Five-seveN 实物照片",
    "image": "./assets/rewards/v2/fn57.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:FN_Five_Seven_(cropped).jpg"
    }
  },
  {
    "id": "hk-p7",
    "name": "H&K P7",
    "kind": "手枪",
    "imageAlt": "H&K P7 实物照片",
    "image": "./assets/rewards/v2/hk-p7.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:H%26K_P7_(6825671856).jpg"
    }
  },
  {
    "id": "luger-p08",
    "name": "Luger P08",
    "kind": "历史经典",
    "imageAlt": "Luger P08 实物照片",
    "image": "./assets/rewards/v2/luger-p08.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Luger_P08_(6971793777).jpg"
    }
  },
  {
    "id": "mauser-c96",
    "name": "Mauser C96",
    "kind": "历史经典",
    "imageAlt": "Mauser C96 实物照片",
    "image": "./assets/rewards/v2/mauser-c96.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mauser_C96_7,63_(6971794467).jpg"
    }
  },
  {
    "id": "sig-p226",
    "name": "SIG Sauer P226",
    "kind": "手枪",
    "imageAlt": "SIG Sauer P226 实物照片",
    "image": "./assets/rewards/v2/sig-p226.jpg",
    "credit": {
      "author": "user:Rama, cropped and retouched by user:Atirador.",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:SIG_Sauer_P226.jpg"
    }
  },
  {
    "id": "walther-p38",
    "name": "Walther P38",
    "kind": "历史经典",
    "imageAlt": "Walther P38 实物照片",
    "image": "./assets/rewards/v2/walther-p38.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Walther_P38_(6971798779).jpg"
    }
  },
  {
    "id": "walther-p99",
    "name": "Walther P99",
    "kind": "手枪",
    "imageAlt": "Walther P99 实物照片",
    "image": "./assets/rewards/v2/walther-p99.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Walther_P99.jpg"
    }
  },
  {
    "id": "tokarev-tt33",
    "name": "Tokarev TT-33",
    "kind": "历史经典",
    "imageAlt": "Tokarev TT-33 实物照片",
    "image": "./assets/rewards/v2/tokarev-tt33.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Tokarev_TT33_(6825679152).jpg"
    }
  },
  {
    "id": "colt-python",
    "name": "Colt Python",
    "kind": "转轮手枪",
    "imageAlt": "Colt Python 实物照片",
    "image": "./assets/rewards/v2/colt-python.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Colt_Python_IMG_6783-4.jpg"
    }
  },
  {
    "id": "sig-sp2022",
    "name": "SIG SP 2022",
    "kind": "手枪",
    "imageAlt": "SIG SP 2022 实物照片",
    "image": "./assets/rewards/v2/sig-sp2022.jpg",
    "credit": {
      "author": "Franz 357",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:SIG_SAUER_SP_2022.jpg"
    }
  },
  {
    "id": "remington-army",
    "name": "Remington New Model Army",
    "kind": "历史经典",
    "imageAlt": "Remington New Model Army 实物照片",
    "image": "./assets/rewards/v2/remington-army.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:New_model_Army_IMG_3544.jpg"
    }
  },
  {
    "id": "enfield-no2",
    "name": "Enfield No. 2",
    "kind": "转轮手枪",
    "imageAlt": "Enfield No. 2 实物照片",
    "image": "./assets/rewards/v2/enfield-no2.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Enfield-No2.jpg"
    }
  },
  {
    "id": "mas1873",
    "name": "MAS 1873",
    "kind": "历史经典",
    "imageAlt": "MAS 1873 实物照片",
    "image": "./assets/rewards/v2/mas1873.jpg",
    "credit": {
      "author": "Springfield Armoury",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:MAS_mod%C3%A8le_1873_MOD_noBG.jpg"
    }
  },
  {
    "id": "sw686",
    "name": "Smith & Wesson 686",
    "kind": "转轮手枪",
    "imageAlt": "Smith & Wesson 686 实物照片",
    "image": "./assets/rewards/v2/sw686.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Smith_and_Wesson_686.jpg"
    }
  },
  {
    "id": "webley-mk6",
    "name": "Webley Mk VI",
    "kind": "历史经典",
    "imageAlt": "Webley Mk VI 实物照片",
    "image": "./assets/rewards/v2/webley-mk6.jpg",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Rama",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Webley-Mk-VI-p1030100_noBG.jpg"
    }
  },
  {
    "id": "colt-magnum",
    "name": "Colt Magnum Carry",
    "kind": "转轮手枪",
    "imageAlt": "Colt Magnum Carry 实物照片",
    "image": "./assets/rewards/v2/colt-magnum.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Colt_Mag_Carry.jpg"
    }
  },
  {
    "id": "mossberg590",
    "name": "Mossberg 590",
    "kind": "霰弹枪",
    "imageAlt": "Mossberg 590 实物照片",
    "image": "./assets/rewards/v2/mossberg590.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Mossberg_590.jpg"
    }
  },
  {
    "id": "remington1187",
    "name": "Remington Model 1187",
    "kind": "霰弹枪",
    "imageAlt": "Remington Model 1187 实物照片",
    "image": "./assets/rewards/v2/remington1187.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Remington_Model_1187.jpg"
    }
  },
  {
    "id": "savage511",
    "name": "Savage 511",
    "kind": "霰弹枪",
    "imageAlt": "Savage 511 实物照片",
    "image": "./assets/rewards/v2/savage511.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Savage_511.jpg"
    }
  },
  {
    "id": "winchester1200",
    "name": "Winchester 1200",
    "kind": "霰弹枪",
    "imageAlt": "Winchester 1200 实物照片",
    "image": "./assets/rewards/v2/winchester1200.png",
    "credit": {
      "author": "Shotgun",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Winchester_1200_Defender.png"
    }
  },
  {
    "id": "sten-mk2",
    "name": "STEN Mk II",
    "kind": "历史经典",
    "imageAlt": "STEN Mk II 实物照片",
    "image": "./assets/rewards/v2/sten-mk2.png",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:STEN_MK_II_submachinegun.png"
    }
  },
  {
    "id": "furrer",
    "name": "Furrer",
    "kind": "历史经典",
    "imageAlt": "Furrer 实物照片",
    "image": "./assets/rewards/v2/furrer.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Furrer_submachine_gun_IMG_3079.jpg"
    }
  },
  {
    "id": "vickers",
    "name": "Vickers",
    "kind": "历史经典",
    "imageAlt": "Vickers 实物照片",
    "image": "./assets/rewards/v2/vickers.jpg",
    "credit": {
      "author": "Rama.",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Vickers_machine_gun,_Mus%C3%A9e_de_l%27Arm%C3%A9e.jpg"
    }
  },
  {
    "id": "hotchkiss1914",
    "name": "Hotchkiss 1914",
    "kind": "历史经典",
    "imageAlt": "Hotchkiss 1914 实物照片",
    "image": "./assets/rewards/v2/hotchkiss1914.jpg",
    "credit": {
      "author": "historicair 19:33, 17 September 2007 (UTC)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:French_machine-gun_Hotchkiss_model_1914.JPG"
    }
  },
  {
    "id": "m240b",
    "name": "M240B",
    "kind": "机枪",
    "imageAlt": "M240B 实物照片",
    "image": "./assets/rewards/v2/m240b.jpg",
    "credit": {
      "author": "US Air Force from USA",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M240B_Medium_Machine_Gun_(7414626696).jpg"
    }
  },
  {
    "id": "m60",
    "name": "M60",
    "kind": "机枪",
    "imageAlt": "M60 实物照片",
    "image": "./assets/rewards/v2/m60.jpg",
    "credit": {
      "author": "US Air Force from USA",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M60_Medium_Machine_Gun_(7414626098).jpg"
    }
  },
  {
    "id": "french1766",
    "name": "French Model 1766",
    "kind": "历史经典",
    "imageAlt": "French Model 1766 实物照片",
    "image": "./assets/rewards/v2/french1766.jpg",
    "credit": {
      "author": "G.Garitan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Fusil_d%27infanterie_1766.jpg"
    }
  },
  {
    "id": "beryl",
    "name": "wz. 96 Beryl",
    "kind": "步枪",
    "imageAlt": "wz. 96 Beryl 实物照片",
    "image": "./assets/rewards/v2/beryl.png",
    "credit": {
      "author": "Silar",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:02014_Kbs_wz_1996_Beryl_noBG.png"
    }
  },
  {
    "id": "mannlicher-m95",
    "name": "Mannlicher M95",
    "kind": "历史经典",
    "imageAlt": "Mannlicher M95 实物照片",
    "image": "./assets/rewards/v2/mannlicher-m95.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Thisisbossi",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:1672_-_Salzburg_-_Festung_Hohensalzburg_-_Repetierstutzen_M95-30_noBG.png"
    }
  },
  {
    "id": "ak12",
    "name": "AK-12",
    "kind": "步枪",
    "imageAlt": "AK-12 实物照片",
    "image": "./assets/rewards/v2/ak12.png",
    "credit": {
      "author": "Vitaly V. Kuzmin",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:5,45mm_AK-12_6P70_assault_rifle_at_Military-technical_forum_ARMY-2016_03_noBG.png"
    }
  },
  {
    "id": "ar10",
    "name": "ArmaLite AR-10",
    "kind": "步枪",
    "imageAlt": "ArmaLite AR-10 实物照片",
    "image": "./assets/rewards/v2/ar10.png",
    "credit": {
      "author": "Le-boulanger",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:AR10_Armalite_vue_d%27ensemble_noBG.png"
    }
  },
  {
    "id": "ar18",
    "name": "ArmaLite AR-18",
    "kind": "步枪",
    "imageAlt": "ArmaLite AR-18 实物照片",
    "image": "./assets/rewards/v2/ar18.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Rama",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Armalite_AR18-IMG_6519_noBG.png"
    }
  },
  {
    "id": "as-val",
    "name": "AS Val",
    "kind": "步枪",
    "imageAlt": "AS Val 实物照片",
    "image": "./assets/rewards/v2/as-val.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:VitalyKuzmin",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:AS_Val_(541-03)_noBG.png"
    }
  },
  {
    "id": "ak5",
    "name": "Automatkarbin 5",
    "kind": "步枪",
    "imageAlt": "Automatkarbin 5 实物照片",
    "image": "./assets/rewards/v2/ak5.png",
    "credit": {
      "author": "Armémuseum: AM.068401\n\nShisha",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Automatkarbin_5_mod_noBG.png"
    }
  },
  {
    "id": "avs36",
    "name": "AVS-36",
    "kind": "历史经典",
    "imageAlt": "AVS-36 实物照片",
    "image": "./assets/rewards/v2/avs36.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:AVS-36_-_Ryssland_-_AM.123596_noBG.png"
    }
  },
  {
    "id": "barrett-mrad",
    "name": "Barrett MRAD",
    "kind": "步枪",
    "imageAlt": "Barrett MRAD 实物照片",
    "image": "./assets/rewards/v2/barrett-mrad.png",
    "credit": {
      "author": "Source: Barrett Firearms Company\n\nDerivative: User:MathKnight",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Barrett-MRAD.png"
    }
  },
  {
    "id": "beretta38",
    "name": "Beretta Model 38",
    "kind": "历史经典",
    "imageAlt": "Beretta Model 38 实物照片",
    "image": "./assets/rewards/v2/beretta38.png",
    "credit": {
      "author": "https://en.wikipedia.org/wiki/User:Gerd_72",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Beretta_38_noBG.png"
    }
  },
  {
    "id": "bergmann-mp18",
    "name": "Bergmann MP18",
    "kind": "历史经典",
    "imageAlt": "Bergmann MP18 实物照片",
    "image": "./assets/rewards/v2/bergmann-mp18.png",
    "credit": {
      "author": "Edmond HUET",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Bergmann_MP18.1_noBG.png"
    }
  },
  {
    "id": "berthier",
    "name": "Berthier M1916",
    "kind": "历史经典",
    "imageAlt": "Berthier M1916 实物照片",
    "image": "./assets/rewards/v2/berthier.png",
    "credit": {
      "author": "http://digitaltmuseum.se/011024389358?rows=72&query=karbin%20frankrike%20arm%C3%A9museum&pos=0",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Carbine_Berthier_M1916_(Swedish_Army_Museum)_noBG.png"
    }
  },
  {
    "id": "carcano",
    "name": "Carcano Model 91",
    "kind": "历史经典",
    "imageAlt": "Carcano Model 91 实物照片",
    "image": "./assets/rewards/v2/carcano.png",
    "credit": {
      "author": "Auge=mit",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Carcano_Moschetto_Mod91TS_Compo2_noBG.png"
    }
  },
  {
    "id": "cetme-l",
    "name": "CETME L",
    "kind": "步枪",
    "imageAlt": "CETME L 实物照片",
    "image": "./assets/rewards/v2/cetme-l.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Juanantonaya",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:CETME_L_noBG.png"
    }
  },
  {
    "id": "gras",
    "name": "Gras Model 1874",
    "kind": "历史经典",
    "imageAlt": "Gras Model 1874 实物照片",
    "image": "./assets/rewards/v2/gras.png",
    "credit": {
      "author": "The Smithsonian Institution",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Chatellerault_Model_1874-80_Gras_Rifle-NMAH_noBG.png"
    }
  },
  {
    "id": "daewoo-k2",
    "name": "Daewoo K2",
    "kind": "步枪",
    "imageAlt": "Daewoo K2 实物照片",
    "image": "./assets/rewards/v2/daewoo-k2.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Shotgunlee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Daewoo_K2_rifle_1_noBG.png"
    }
  },
  {
    "id": "mg34",
    "name": "MG 34",
    "kind": "历史经典",
    "imageAlt": "MG 34 实物照片",
    "image": "./assets/rewards/v2/mg34.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Digital_Museum_MG_34_Right_noBG.png"
    }
  },
  {
    "id": "fara83",
    "name": "FARA 83",
    "kind": "步枪",
    "imageAlt": "FARA 83 实物照片",
    "image": "./assets/rewards/v2/fara83.png",
    "credit": {
      "author": "https://en.wikipedia.org/wiki/User:Sravps",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:FARA_83_noBG.png"
    }
  },
  {
    "id": "fn-f2000",
    "name": "FN F2000",
    "kind": "步枪",
    "imageAlt": "FN F2000 实物照片",
    "image": "./assets/rewards/v2/fn-f2000.png",
    "credit": {
      "author": "https://sl.wikipedia.org/wiki/Uporabnik:5er",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:FN_F2000S_noBG.png"
    }
  },
  {
    "id": "fn-fal",
    "name": "FN FAL",
    "kind": "步枪",
    "imageAlt": "FN FAL 实物照片",
    "image": "./assets/rewards/v2/fn-fal.png",
    "credit": {
      "author": "Esquerroa",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:FN-FAL_belgian_noBG.png"
    }
  },
  {
    "id": "cei-rigotti",
    "name": "Cei-Rigotti",
    "kind": "历史经典",
    "imageAlt": "Cei-Rigotti 实物照片",
    "image": "./assets/rewards/v2/cei-rigotti.png",
    "credit": {
      "author": "https://it.wikipedia.org/wiki/Utente:Fulvio314",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Fucile_Cei_Rigotti_noBG.png"
    }
  },
  {
    "id": "fx05",
    "name": "FX-05",
    "kind": "步枪",
    "imageAlt": "FX-05 实物照片",
    "image": "./assets/rewards/v2/fx05.png",
    "credit": {
      "author": "https://commons.wikimedia.org/w/index.php?title=User:JonVelz&action=edit&redlink=1",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Fusil_FX-05_noBG.png"
    }
  },
  {
    "id": "galil",
    "name": "Galil",
    "kind": "步枪",
    "imageAlt": "Galil 实物照片",
    "image": "./assets/rewards/v2/galil.png",
    "credit": {
      "author": "Péter Boné",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Galil_noBG.png"
    }
  },
  {
    "id": "haenel-rs9",
    "name": "Haenel RS9",
    "kind": "步枪",
    "imageAlt": "Haenel RS9 实物照片",
    "image": "./assets/rewards/v2/haenel-rs9.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Reise_Reise",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Haenel_RS9_noBG.png"
    }
  },
  {
    "id": "hk-mp7",
    "name": "H&K MP7",
    "kind": "冲锋枪",
    "imageAlt": "H&K MP7 实物照片",
    "image": "./assets/rewards/v2/hk-mp7.png",
    "credit": {
      "author": "KrisfromGermany",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:HK_MP7_Bundeswehr_noBG_(cropped).png"
    }
  },
  {
    "id": "hk416",
    "name": "HK416",
    "kind": "步枪",
    "imageAlt": "HK416 实物照片",
    "image": "./assets/rewards/v2/hk416.png",
    "credit": {
      "author": "https://commons.wikimedia.org/w/index.php?title=User:Dybdal&action=edit&redlink=1",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:HK416N_noBG.png"
    }
  },
  {
    "id": "hk-usp",
    "name": "H&K USP",
    "kind": "手枪",
    "imageAlt": "H&K USP 实物照片",
    "image": "./assets/rewards/v2/hk-usp.png",
    "credit": {
      "author": "Dybdal / Miroslav Pragl",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:HKUSP_P10_noBG.png"
    }
  },
  {
    "id": "insas",
    "name": "INSAS",
    "kind": "步枪",
    "imageAlt": "INSAS 实物照片",
    "image": "./assets/rewards/v2/insas.png",
    "credit": {
      "author": "https://commons.wikimedia.org/w/index.php?title=User:Saurabh1212&action=edit&redlink=1",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:INSAS_Standard_Issue_Assualt_Rifle_noBG.png"
    }
  },
  {
    "id": "krag-jorgensen",
    "name": "Krag–Jørgensen",
    "kind": "历史经典",
    "imageAlt": "Krag–Jørgensen 实物照片",
    "image": "./assets/rewards/v2/krag-jorgensen.png",
    "credit": {
      "author": "Digitalmuseum Norwegen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Krag_J%C3%B8rgensen_rifle_M_1894_noBG.png"
    }
  },
  {
    "id": "lebel",
    "name": "Lebel Mle 1886",
    "kind": "历史经典",
    "imageAlt": "Lebel Mle 1886 实物照片",
    "image": "./assets/rewards/v2/lebel.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Lebel_Mle_1886_noBG.png"
    }
  },
  {
    "id": "lee-enfield",
    "name": "Lee–Enfield Mk III",
    "kind": "历史经典",
    "imageAlt": "Lee–Enfield Mk III 实物照片",
    "image": "./assets/rewards/v2/lee-enfield.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Lee-Enfield_Mk_III_(No_1_Mk_3)_AM032056_noBG.png"
    }
  },
  {
    "id": "m1-carbine",
    "name": "M1 Carbine",
    "kind": "历史经典",
    "imageAlt": "M1 Carbine 实物照片",
    "image": "./assets/rewards/v2/m1-carbine.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)\n\nhttps://commons.wikimedia.org/wiki/User:Rama",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:M1_Carbine_Mk_I_USA_Arm%C3%A9museum_noBG_new.png"
    }
  },
  {
    "id": "m3-grease",
    "name": "M3",
    "kind": "历史经典",
    "imageAlt": "M3 实物照片",
    "image": "./assets/rewards/v2/m3-grease.png",
    "credit": {
      "author": "Curiosandrelics",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:M3-SMG_noBG.png"
    }
  },
  {
    "id": "mas36",
    "name": "MAS 36",
    "kind": "历史经典",
    "imageAlt": "MAS 36 实物照片",
    "image": "./assets/rewards/v2/mas36.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:MAS_Mod%C3%A8le_36_noBG.png"
    }
  },
  {
    "id": "mas38",
    "name": "MAS 38",
    "kind": "历史经典",
    "imageAlt": "MAS 38 实物照片",
    "image": "./assets/rewards/v2/mas38.png",
    "credit": {
      "author": "Natan Flayer",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:MAS38_noBG.png"
    }
  },
  {
    "id": "mosin-nagant",
    "name": "Mosin–Nagant M1891",
    "kind": "历史经典",
    "imageAlt": "Mosin–Nagant M1891 实物照片",
    "image": "./assets/rewards/v2/mosin-nagant.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Mosin-Nagant_M1891_-_Ryssland_-_AM.032971_(NB)_(cropped).png"
    }
  },
  {
    "id": "ppsh41",
    "name": "PPSh-41",
    "kind": "历史经典",
    "imageAlt": "PPSh-41 实物照片",
    "image": "./assets/rewards/v2/ppsh41.png",
    "credit": {
      "author": "Lposka",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:PPSh-41_from_soviet_noBG.png"
    }
  },
  {
    "id": "qbz95",
    "name": "QBZ-95",
    "kind": "步枪",
    "imageAlt": "QBZ-95 实物照片",
    "image": "./assets/rewards/v2/qbz95.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Tyg728",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:QBZ95_automatic_rifle_mod_noBG.png"
    }
  },
  {
    "id": "reising-m50",
    "name": "Reising Model 50",
    "kind": "历史经典",
    "imageAlt": "Reising Model 50 实物照片",
    "image": "./assets/rewards/v2/reising-m50.png",
    "credit": {
      "author": "Curiosandrelics",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Reising_SMG_Model_50_noBG.png"
    }
  },
  {
    "id": "rsc1917",
    "name": "RSC Mle 1917",
    "kind": "历史经典",
    "imageAlt": "RSC Mle 1917 实物照片",
    "image": "./assets/rewards/v2/rsc1917.png",
    "credit": {
      "author": "Quickload (photo)Sumek101 (photo editing)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:RSC_Mle_1917_(no_BG).png"
    }
  },
  {
    "id": "vz58",
    "name": "vz. 58",
    "kind": "步枪",
    "imageAlt": "vz. 58 实物照片",
    "image": "./assets/rewards/v2/vz58.png",
    "credit": {
      "author": "https://en.wikipedia.org/wiki/User:Hrd10",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sa_58-JH01_noBG.png"
    }
  },
  {
    "id": "sg540",
    "name": "SIG SG 540",
    "kind": "步枪",
    "imageAlt": "SIG SG 540 实物照片",
    "image": "./assets/rewards/v2/sg540.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Sanandros",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:SG_540_Manurhin_noBG.png"
    }
  },
  {
    "id": "thompson",
    "name": "Thompson 1921",
    "kind": "历史经典",
    "imageAlt": "Thompson 1921 实物照片",
    "image": "./assets/rewards/v2/thompson.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Hmaag",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Thompson_1921_submachine_gun_noBG.png"
    }
  },
  {
    "id": "walther-p5",
    "name": "Walther P5",
    "kind": "手枪",
    "imageAlt": "Walther P5 实物照片",
    "image": "./assets/rewards/v2/walther-p5.png",
    "credit": {
      "author": "Martin Jansen in der Wikipedia auf Niederländisch",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Walther_P5_noBG.png"
    }
  },
  {
    "id": "winchester94",
    "name": "Winchester Model 94",
    "kind": "历史经典",
    "imageAlt": "Winchester Model 94 实物照片",
    "image": "./assets/rewards/v2/winchester94.png",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:Waltherppx",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Winchester-94-32spl_noBG.png"
    }
  },
  {
    "id": "dreyse",
    "name": "Dreyse M1841",
    "kind": "历史经典",
    "imageAlt": "Dreyse M1841 实物照片",
    "image": "./assets/rewards/v2/dreyse.png",
    "credit": {
      "author": "Armémuseum (The Swedish Army Museum)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Z%C3%BCndnadelgewehr_m-1841_-_Preussen_-_Arm%C3%A9museum_(NB)_(cropped).png"
    }
  },
  {
    "id": "beretta34",
    "name": "Beretta Model 1934",
    "kind": "历史经典",
    "imageAlt": "Beretta Model 1934 实物照片",
    "image": "./assets/rewards/v2/beretta34.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Beretta_34_(6825664724).jpg"
    }
  },
  {
    "id": "browning1910",
    "name": "FN Browning 1910",
    "kind": "历史经典",
    "imageAlt": "FN Browning 1910 实物照片",
    "image": "./assets/rewards/v2/browning1910.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Browning_FN_1910_img_1630.jpg"
    }
  },
  {
    "id": "cz75",
    "name": "CZ 75 B",
    "kind": "手枪",
    "imageAlt": "CZ 75 B 实物照片",
    "image": "./assets/rewards/v2/cz75.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:CZ75B-p1030137_(cropped).jpg"
    }
  },
  {
    "id": "sig-p220",
    "name": "SIG P220",
    "kind": "手枪",
    "imageAlt": "SIG P220 实物照片",
    "image": "./assets/rewards/v2/sig-p220.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:SIG_P220_IMG_3089.jpg"
    }
  },
  {
    "id": "steyr1912",
    "name": "Steyr M1912",
    "kind": "历史经典",
    "imageAlt": "Steyr M1912 实物照片",
    "image": "./assets/rewards/v2/steyr1912.jpg",
    "credit": {
      "author": "Atirador",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Steyr_M1912.jpg"
    }
  },
  {
    "id": "walther-ppk",
    "name": "Walther PPK",
    "kind": "手枪",
    "imageAlt": "Walther PPK 实物照片",
    "image": "./assets/rewards/v2/walther-ppk.jpg",
    "credit": {
      "author": "Askild Antonsen",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Walther_PPk.jpg"
    }
  },
  {
    "id": "ruger-sr9",
    "name": "Ruger SR9",
    "kind": "手枪",
    "imageAlt": "Ruger SR9 实物照片",
    "image": "./assets/rewards/v2/ruger-sr9.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Ruger_SR9_(cropped).jpg"
    }
  },
  {
    "id": "sw5906",
    "name": "Smith & Wesson Model 5906",
    "kind": "手枪",
    "imageAlt": "Smith & Wesson Model 5906 实物照片",
    "image": "./assets/rewards/v2/sw5906.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Smith_and_Wesson_Model_5906.jpg"
    }
  },
  {
    "id": "lefaucheux-norway",
    "name": "Lefaucheux Revolver",
    "kind": "历史经典",
    "imageAlt": "Lefaucheux Revolver 实物照片",
    "image": "./assets/rewards/v2/lefaucheux-norway.png",
    "credit": {
      "author": "Petter Bøckman",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Norwegian_Lefaucheux,_blank_bakground.png"
    }
  },
  {
    "id": "adams-revolver",
    "name": "Adams Revolver",
    "kind": "历史经典",
    "imageAlt": "Adams Revolver 实物照片",
    "image": "./assets/rewards/v2/adams-revolver.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Percussion_revolver_Adams_system_IMG_3246.jpg"
    }
  },
  {
    "id": "r92",
    "name": "R-92",
    "kind": "转轮手枪",
    "imageAlt": "R-92 实物照片",
    "image": "./assets/rewards/v2/r92.jpg",
    "credit": {
      "author": "https://commons.wikimedia.org/wiki/User:VitalyKuzmin",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:R-92_revolver_at_Tula_State_Museum_of_Weapons_noBG.jpg"
    }
  },
  {
    "id": "taurus-tracker",
    "name": "Taurus Tracker",
    "kind": "转轮手枪",
    "imageAlt": "Taurus Tracker 实物照片",
    "image": "./assets/rewards/v2/taurus-tracker.jpg",
    "credit": {
      "author": "U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Taurus_Tracker.jpg"
    }
  },
  {
    "id": "pistolet-anix",
    "name": "Pistolet An IX",
    "kind": "历史经典",
    "imageAlt": "Pistolet An IX 实物照片",
    "image": "./assets/rewards/v2/pistolet-anix.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 3.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Pistolet_An_IX_IMG_5539.jpg"
    }
  },
  {
    "id": "fillon",
    "name": "Fillon Officer Pistol",
    "kind": "历史经典",
    "imageAlt": "Fillon Officer Pistol 实物照片",
    "image": "./assets/rewards/v2/fillon.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Pistolet_officier_Fillon_IMG_3201.jpg"
    }
  }
]
.map(Object.freeze));
const REWARD_EXPANDED_CATALOG=Object.freeze([...REWARD_CATALOG,...REWARD_V2_NEW_CATALOG]);
// Published rules are append-only: never edit an effective historical rule.
const REWARD_RULES=Object.freeze([
  Object.freeze({version:1,from:"2026-12-24",target:20}),
  Object.freeze({version:2,from:"2026-12-28",target:20,mode:"multiple",catalog:"expanded"})
]);
const REWARD_START=REWARD_RULES[0].from;
function rewardRuleForDay(day,rules=REWARD_RULES){
  let active=null;
  for(const rule of rules){if(rule.from>day)break;active=rule}
  return active;
}
const REWARD_AUDIO="./assets/rewards/checkin.mp3";
const REWARD_SOUND_KEY="shengdi-reward-sound-v1", REWARD_CELEBRATED_KEY="shengdi-reward-celebrated-v1:";
const REWARD_EIGHT_HOURS=8*3600000;
function rewardDay(ts){return new Date(ts+REWARD_EIGHT_HOURS).toISOString().slice(0,10)}
function rewardPrev(day){return new Date(Date.parse(day+"T00:00:00Z")-86400000).toISOString().slice(0,10)}
function rewardEditionName(n){return ["经典卡","银辉卡","金边卡","星空典藏卡"][n]||"第 "+(n+1)+" 辑纪念卡"}
function rewardCard(i){const edition=Math.floor(i/REWARD_CATALOG.length),card=REWARD_CATALOG[i%REWARD_CATALOG.length];return {...card,edition,editionName:rewardEditionName(edition),index:i}}
function rewardLegacyCard(i){return {...rewardCard(i),key:"v1:"+i}}
function rewardExpandedCard(i){
  if(i<REWARD_CATALOG.length)return rewardLegacyCard(i);
  const edition=Math.floor(i/12),series=Math.floor(i/REWARD_EXPANDED_CATALOG.length)+1,group=edition%10+1;
  return {...REWARD_EXPANDED_CATALOG[i%REWARD_EXPANDED_CATALOG.length],edition,
    editionName:series===1?"新图鉴 · 第 "+group+" 辑":"第 "+series+" 套 · 第 "+group+" 辑",index:i,key:"v2:"+i};
}
function rewardRounds(rule,count){return rule?Math.min(rule.mode==="multiple"?Infinity:1,Math.floor(count/rule.target)):0}
function rewardCompute(attempts,knownIds,now=Date.now(),rules=REWARD_RULES){
  const today=rewardDay(now),todayRule=rewardRuleForDay(today,rules),todayTarget=todayRule?.target??rules[0].target,todayMulti=todayRule?.mode==="multiple",byDate=new Map(),wrong=new Set(),corrected=new Set();
  // Immutable answer events are already synchronized. Derive deterministic, nonduplicate reward dates,
  // counting at most one graded response per question per China calendar day.
  const ordered=attempts.filter(a=>a&&knownIds.has(a.id)&&typeof a.correct==="boolean"&&Number.isSafeInteger(a.time)&&a.time>=0&&a.time<=now&&((Number.isInteger(a.choice)&&a.choice>=0&&a.choice<=15)||(typeof a.choice==="string"&&a.choice.trim().length>0)))
    .slice().sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)||Number(a.correct)-Number(b.correct));
  for(const a of ordered){
    const day=rewardDay(a.time);
    if(a.correct){if(wrong.has(a.id)&&rewardRuleForDay(day,rules))corrected.add(a.id);wrong.delete(a.id)}else wrong.add(a.id);
    if(!rewardRuleForDay(day,rules))continue;
    if(!byDate.has(day))byDate.set(day,new Set());
    byDate.get(day).add(a.id);
  }
  const days=[...byDate.entries()].filter(([day,ids])=>rewardRounds(rewardRuleForDay(day,rules),ids.size)>0).map(([day])=>day).sort();
  const full=new Set(days),todayIds=byDate.get(today)||new Set();
  let run=0,best=0,previous="";
  for(const day of days){run=previous===rewardPrev(day)?run+1:1;best=Math.max(best,run);previous=day}
  let streak=0,cur=full.has(today)?today:rewardPrev(today);
  while(full.has(cur)){streak++;cur=rewardPrev(cur)}
  // Historic rewards retain their V1 slots (including silver/gold editions). The expanded
  // sequence skips only the classic prefix already owned, not other legacy editions.
  const legacy=[],expanded=[];
  for(const date of days){
    const rule=rewardRuleForDay(date,rules),rounds=rewardRounds(rule,byDate.get(date).size);
    for(let round=1;round<=rounds;round++){
      if(rule.catalog==="expanded")expanded.push({date,round});
      else legacy.push({...rewardLegacyCard(legacy.length),date,round});
    }
  }
  const offset=Math.min(legacy.length,REWARD_CATALOG.length);
  const cards=[...legacy,...expanded.map((slot,i)=>({...rewardExpandedCard(offset+i),...slot}))];
  const todayRounds=rewardRounds(todayRule,todayIds.size),todayComplete=todayRounds>0;
  const todayProgress=todayMulti?todayIds.size%todayTarget:Math.min(todayIds.size,todayTarget);
  return {today,todayTarget,todayIds,todayCount:todayIds.size,todayComplete,todayRounds,todayMulti,todayProgress,todayLeft:todayTarget-todayProgress,days,cards,streak,best,corrected:corrected.size,
    next:todayRule?.catalog==="expanded"?rewardExpandedCard(offset+expanded.length):rewardLegacyCard(legacy.length)};
}
let rewardEditionView=null, rewardAudio=null,rewardDialog=null,rewardSoundFallback=true;
const rewardMemorySeen=new Set();
function rewardStatus(now=Date.now()){return rewardCompute(state.attempts,new Set(questionBank().map(q=>q.id)),now)}
function rewardSoundEnabled(){
  try{const v=localStorage.getItem(REWARD_SOUND_KEY);return v===null?rewardSoundFallback:v!=="0"}catch(_){return rewardSoundFallback}
}
function rewardSetSound(on){rewardSoundFallback=on;try{localStorage.setItem(REWARD_SOUND_KEY,on?"1":"0")}catch(_){}if(!on)rewardStopSound()}
function rewardMarkSeen(day,round=null){
  const key=round===null?REWARD_CELEBRATED_KEY+day:"shengdi-reward-celebrated-v2:"+day+":"+round;
  if(rewardMemorySeen.has(key))return false;
  try{if(localStorage.getItem(key)==="1")return false;localStorage.setItem(key,"1")}catch(_){}
  rewardMemorySeen.add(key);return true;
}
function rewardStopSound(){
  if(rewardAudio){try{rewardAudio.pause();rewardAudio.currentTime=0}catch(_){}}
}
function rewardPlaySound(force=false){
  if(!force&&!rewardSoundEnabled())return Promise.resolve(false);
  try{
    if(!rewardAudio){rewardAudio=new Audio(REWARD_AUDIO);rewardAudio.preload="auto"}
    rewardStopSound();rewardAudio.volume=0.8;
    return Promise.resolve(rewardAudio.play()).then(()=>true).catch(()=>false);
  }catch(_){return Promise.resolve(false)}
}
const DAILY_GROUPS=Object.freeze([
  Object.freeze({id:"english",name:"英语打卡",subjects:Object.freeze(["英语"])}),
  // Keep the existing combined launcher key; it now covers only biology and geography.
  Object.freeze({id:"combined",name:"生地打卡",subjects:Object.freeze(["生物","地理"])}),
  Object.freeze({id:"history",name:"历史打卡",subjects:Object.freeze(["历史"])})
]);
function dailyGroupPool(group,bank,r){return bank.filter(q=>group.subjects.includes(q.subject)&&practiceEligible(q)&&!r.todayIds.has(q.id))}
function rewardStartDaily(id="combined"){
  const group=DAILY_GROUPS.find(g=>g.id===id);if(!group)return;
  const r=rewardStatus(),bank=questionBank(),pool=dailyGroupPool(group,bank,r);
  if(!pool.length)return;
  // Rotate the light subject by Beijing calendar day and completed mixed batches,
  // without introducing device-specific state or new synchronized fields.
  const completed=bank.filter(q=>group.subjects.includes(q.subject)&&r.todayIds.has(q.id)).length;
  const rotation=(Math.floor(Date.parse(r.today+"T00:00:00Z")/86400000)+Math.floor(completed/20))%group.subjects.length;
  start(practiceMix(pool,20,progress(bank),group.subjects,rotation),group.name);
}
function dailyLaunches(r,bank){
  return '<div class="daily-launches">'+DAILY_GROUPS.map((g,i)=>{
    const n=Math.min(20,dailyGroupPool(g,bank,r).length);
    return '<button class="daily-launch '+(i===0?'primary':'secondary')+'" data-act="daily" data-daily-group="'+g.id+'" '+(!n?'disabled':'')+'><span class="daily-label"><strong>'+h(g.name)+'</strong><small>'+(n?(g.id==='combined'?'生物 · 地理 · ':'')+'目标 30% 错题 · 优先薄弱题':'今日可练的不同题已全部完成')+'</small></span><span class="daily-count">'+(n?'开始 '+n+' 题':'已完成')+'</span></button>';
  }).join("")+'</div><button class="secondary checkin-collection" data-page="collection">收藏馆</button>';
}
function rewardHome(){
  const r=rewardStatus(),n=r.todayProgress,left=r.todayLeft,more=r.todayMulti||!r.todayComplete;
  const bank=questionBank(),available=bank.filter(q=>practiceEligible(q)&&!r.todayIds.has(q.id)).length;
  return '<section class="card checkin-card"><div class="checkin-top"><div><div class="small">每日打卡 · 北京时间</div><h3>'+(r.todayComplete?(r.todayMulti?'今日已获 '+r.todayRounds+' 张 · 继续挑战':'今日打卡成功'):'今天的学习挑战')+'</h3></div><span class="checkin-count">'+n+'<small> / '+r.todayTarget+'</small></span></div>'+bar(pct(n,r.todayTarget))+
  '<div class="checkin-prize"><img alt="" src="'+h(r.next.image)+'"><div><strong>下一张收藏卡 · '+h(r.next.name)+'</strong><small>'+h(r.next.editionName)+' · '+(more?(available>=left?'再答 '+left+' 道不同的题即可解锁':'今日可练的不同题不足 '+left+' 道'):'明日继续打卡解锁')+'</small><button class="reward-text-button" data-reward="detail" data-key="'+h(r.next.key)+'" data-index="'+r.next.index+'">图鉴与图片署名</button></div></div>'+
  dailyLaunches(r,bank)+'<div class="checkin-meta"><span>连续打卡 '+r.streak+' 天</span><span>已收藏 '+r.cards.length+' 张</span><button class="reward-text-button" data-reward="sound" aria-pressed="'+rewardSoundEnabled()+'">'+(rewardSoundEnabled()?'♫ 音乐开':'♫ 音乐关')+'</button></div>'+(r.todayMulti?'<div class="small">今日累计 '+r.todayCount+' 道不同题 · 每满 '+r.todayTarget+' 题解锁一张，跨学科累计</div>':'')+'</section>';
}
function rewardSessionHint(){
  const r=rewardStatus(),n=r.todayProgress;
  return '<div class="checkin-session"><span>'+(r.todayMulti?(r.todayRounds?'✓ 今日已获 '+r.todayRounds+' 张 · ':'')+n+' / '+r.todayTarget:r.todayComplete?'✓ 今日打卡成功':'今日打卡 '+n+' / '+r.todayTarget)+'</span><span>'+(r.todayComplete&&!r.todayMulti?'奖励已解锁':'还差 '+r.todayLeft+' 题')+'</span></div>';
}
function rewardCredit(c){return '<details class="reward-credit"><summary>图片来源与授权</summary><p>'+h(c.credit.author)+' · <a href="'+h(c.credit.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+h(c.credit.license)+'</a> · <a href="'+h(c.credit.source)+'" target="_blank" rel="noopener noreferrer">原始照片</a></p></details>'}
function rewardCardArt(c,unlocked){
  return '<div class="reward-art '+(unlocked?'':'locked')+'">'+(unlocked?'<img src="'+h(c.image)+'" alt="'+h(c.imageAlt)+'" loading="lazy">':'<span aria-hidden="true">◇</span>')+'</div>';
}
function rewardGroups(r){
  const groups=[];
  const group=(cardAt,ed,archived=false)=>{
    const items=Array.from({length:12},(_,i)=>cardAt(ed*12+i));
    groups.push({name:items[0].editionName,items,archived,style:Math.min(ed,3)});
  };
  if(!r.todayMulti){
    const last=Math.max(3,Math.floor(r.next.index/12));
    for(let ed=0;ed<=last;ed++)group(rewardLegacyCard,ed);
    return groups;
  }
  const last=Math.max(9,Math.floor(r.next.index/12));
  for(let ed=0;ed<=last;ed++)group(rewardExpandedCard,ed);
  const oldLast=Math.max(0,...r.cards.filter(c=>c.key.startsWith("v1:")).map(c=>c.edition));
  for(let ed=1;ed<=oldLast;ed++)group(rewardLegacyCard,ed,true);
  return groups;
}
function rewardCollection(){
  const r=rewardStatus(),groups=rewardGroups(r),owned=new Map(r.cards.map(c=>[c.key,c]));
  const active=Math.max(0,groups.findIndex(g=>g.items.some(c=>c.key===r.next.key)));
  const ed=Math.max(0,Math.min(groups.length-1,rewardEditionView===null?active:rewardEditionView));
  const g=groups[ed],count=g.items.filter(c=>owned.has(c.key)).length;
  const achieved=(label,done,detail)=>'<div class="reward-achievement '+(done?'earned':'')+'"><span>'+ (done?'✓':'◇')+'</span><div><strong>'+label+'</strong><small>'+detail+'</small></div></div>';
  return header("装备收藏馆",r.cards.length+" 张已收藏")+'<section class="card collection-head"><div><h3>'+h(g.name)+(g.archived?' · 旧版纪念':'')+'</h3><p>'+count+' / '+g.items.length+' 张 · '+(r.todayMulti?'每 '+r.todayTarget+' 道不同题解锁一张 · 不同款式 '+new Set(r.cards.map(c=>c.id)).size+' / '+REWARD_EXPANDED_CATALOG.length:'每日达标解锁一张 · 今日目标 '+r.todayTarget+' 题')+'</p></div>'+bar(pct(count,g.items.length))+'<div class="reward-edition-nav"><button class="quiet" data-reward="edition" data-edition="'+(ed-1)+'" '+(ed===0?'disabled':'')+'>‹ 上一辑</button><span>第 '+(ed+1)+' / '+groups.length+' 辑</span><button class="quiet" data-reward="edition" data-edition="'+(ed+1)+'" '+(ed===groups.length-1?'disabled':'')+'>下一辑 ›</button></div></section>'+
  '<div class="reward-grid">'+g.items.map(c=>{const got=owned.get(c.key);return '<button class="reward-card edition-'+g.style+' '+(got?'owned':'unowned')+'" data-reward="detail" data-key="'+h(c.key)+'" data-index="'+c.index+'" aria-label="'+h(c.name)+'，'+(got?'已解锁':'未解锁')+'">'+rewardCardArt(c,!!got)+'<div class="reward-card-name">'+h(c.name)+'</div><div class="reward-card-meta">'+(got?h(got.date)+(got.round>1?' · 第 '+got.round+' 轮':''):g.archived?'旧版未获得':c.key===r.next.key?'下一张解锁':'后续达标解锁')+'</div></button>'}).join("")+'</div>'+
  header("学习成就","")+'<div class="card reward-achievements">'+achieved("七日坚持",r.best>=7,Math.min(r.best,7)+" / 7 天连续打卡")+achieved("错题攻克",r.corrected>=30,Math.min(r.corrected,30)+" / 30 道不同错题已复习答对")+achieved("三十日探索",r.best>=30,Math.min(r.best,30)+" / 30 天连续打卡")+'</div>'+
  '<p class="small reward-footnote">卡片按答题日期与达标轮次自动解锁，已收集的款式不会因断签而清空。图鉴仅作静态收藏。照片作者与授权见每张卡片。同步答题记录后即可在其他设备恢复打卡与收藏进度。</p>';
}
function rewardSettings(){
  return '<section class="card reward-settings"><div class="row"><div><h3>打卡音乐</h3><p>TAKEDISKRUSH（嘉豪进行曲）· 15 秒</p></div><button class="secondary" data-reward="sound" aria-pressed="'+rewardSoundEnabled()+'">'+(rewardSoundEnabled()?'已开启':'已静音')+'</button></div><div class="actions"><button class="quiet" data-reward="preview">试听片段</button><button class="quiet" data-reward="stop">停止播放</button></div><p class="small">本机每次新达标时播放；音乐开关仅影响本机，不影响奖励或同步。</p><p class="small" data-reward-audio-status role="status"></p></section>';
}
function rewardClose(){
  rewardStopSound();const d=rewardDialog;if(!d)return;
  rewardDialog=null;
  if(typeof d.close==="function"&&d.open)d.close();else d.remove();
}
function rewardOpen(content){
  if(rewardDialog)rewardClose();
  const d=document.createElement("dialog");d.className="reward-dialog";d.setAttribute("aria-label","收藏奖励");d.innerHTML=content;
  d.addEventListener("close",()=>{if(rewardDialog===d){rewardDialog=null;rewardStopSound()}d.remove()});
  document.body.appendChild(d);rewardDialog=d;
  if(typeof d.showModal==="function")try{d.showModal()}catch(_){d.setAttribute("open","")}else d.setAttribute("open","");
  return d;
}
function rewardShowDetail(key){
  if(Number.isInteger(key))key="v1:"+key;
  const r=rewardStatus(),groups=rewardGroups(r),g=groups.find(g=>g.items.some(c=>c.key===key));
  const c=g?.items.find(c=>c.key===key);if(!c)return;
  const owned=r.cards.find(c=>c.key===key),preview=key===r.next.key;
  rewardOpen('<div class="reward-modal-body"><div class="reward-modal-top"><span class="reward-kicker">'+h(c.editionName)+'</span><button class="quiet" data-reward="close" aria-label="关闭">×</button></div><h2>'+h(c.name)+'</h2>'+rewardCardArt(c,!!owned||preview)+'<p>'+[c.country,c.kind].filter(Boolean).map(h).join(" · ")+'</p><p class="small">'+(owned?'打卡解锁于 '+h(owned.date)+(owned.round>1?' · 第 '+owned.round+' 轮':''):g.archived?'旧版未获得，已停止发放':preview?'下一轮达标即可解锁':'后续达标解锁')+'</p>'+((owned||preview)?rewardCredit(c):'')+'<button class="primary wide" data-reward="close">返回收藏馆</button></div>');
}
function rewardCelebrate(before,after){
  if(!before||!after||before.today!==after.today)return false;
  const prior=before.todayRounds??Number(before.todayComplete),round=after.todayRounds??Number(after.todayComplete);
  if(round<=prior)return false;
  const c=after.cards.find(x=>x.date===after.today&&(x.round??1)===round);
  if(!c||!rewardMarkSeen(after.today,after.todayMulti?round:null))return false;
  // Play synchronously within the answer button's trusted user gesture, before any async save.
  const d=rewardOpen('<div class="reward-modal-body reward-reveal edition-'+Math.min(c.edition,3)+'"><div class="reward-modal-top"><span class="reward-kicker">'+(after.todayMulti?'今日第 '+round+' 轮达标':'今日学习任务完成')+'</span><button class="quiet" data-reward="close" aria-label="关闭">×</button></div><h2>打卡成功！</h2><p>'+(after.todayTarget??REWARD_RULES[0].target)+' 道不同题已完成 · 新收藏卡解锁</p>'+rewardCardArt(c,true)+'<div class="reward-unlock-name">'+h(c.name)+'</div><p class="small">'+h(c.editionName)+' · 累计 '+after.cards.length+' 张</p>'+rewardCredit(c)+'<div class="reward-modal-actions"><button class="quiet" data-reward="replay">♫ 播放音乐</button><button class="quiet" data-reward="stop">停止播放</button></div><p class="small" data-reward-audio-status role="status"></p><button class="primary wide" data-reward="close">继续学习</button></div>');
  if(rewardSoundEnabled())rewardPlaySound().then(ok=>{if(!ok&&rewardDialog===d){const s=d.querySelector("[data-reward-audio-status]");if(s)s.textContent="自动播放受限制，点击“播放音乐”即可。"}});
  else {const s=d.querySelector("[data-reward-audio-status]");if(s)s.textContent="本机已静音。"}
  return true;
}
function rewardAudioStatus(message){
  const root=rewardDialog||document;
  const el=root.querySelector("[data-reward-audio-status]");if(el)el.textContent=message;
}
document.addEventListener("click", e=>{
  const b=e.target.closest?.("[data-reward]");if(!b||b.disabled)return;
  switch(b.dataset.reward){
    case "sound":rewardSetSound(!rewardSoundEnabled());render();break;
    case "edition":rewardEditionView=Number(b.dataset.edition);render();break;
    case "detail":rewardShowDetail(b.dataset.key||Number(b.dataset.index));break;
    case "close":rewardClose();break;
    case "stop":rewardStopSound();rewardAudioStatus("已停止播放");break;
    case "preview":case "replay":rewardPlaySound(true).then(ok=>rewardAudioStatus(ok?"正在播放15秒打卡片段":"无法播放，请检查浏览器音频权限。"));break;
  }
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)rewardStopSound()});
