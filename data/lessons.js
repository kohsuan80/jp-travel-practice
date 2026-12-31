window.JP_COURSE = {
  title: "日本旅遊日文實戰室",
  subtitle: "男聲語音 × 情境對話 × 盲聽實戰",
  voiceLabel: "日語男聲 (Keita)",
  scenarios: [
    {
      id: "hotel",
      icon: "🏨",
      title: "飯店住宿",
      jpTitle: "ほてる",
      description: "從提早寄放行李、辦理入住、房內需求求助到退房再寄放，一次全包！",
      lessons: [
        {
          id: "hotel-luggage",
          stepNumber: 1,
          title: "到飯店先寄放行李",
          subtitle: "還沒到 Check-in 時間，輕鬆把行李先寄在櫃檯",
          status: "ready",
          userFirst: true,
          userSectionLabel: "🗣️ 你先主動開口＆回答櫃檯（最實用的4句）",
          clerkSectionLabel: "👂 飯店櫃檯接著會問這兩句（抓關鍵字就好）",
          keywords: [
            {
              id: "nimotsu",
              jp: "にもつ",
              romaji: "nimotsu",
              meaning: "行李",
              audio: "audio/l4_s1_kw_nimotsu.mp3"
            },
            {
              id: "onamae",
              jp: "おなまえ",
              romaji: "o-namae",
              meaning: "您的大名（櫃檯核對訂房用）",
              audio: "audio/l4_s1_kw_onamae.mp3"
            },
            {
              id: "nanji",
              jp: "なんじ",
              romaji: "nanji",
              meaning: "幾點（問你大概幾點回來 Check-in）",
              audio: "audio/l4_s1_kw_nanji.mp3"
            }
          ],
          userLines: [
            {
              id: "user_luggage",
              badge: "🧳 開口核心句",
              tone: "positive",
              jp: "すみません。にもつ を あずけても いいですか？",
              romaji: "sumimasen. nimotsu o azuketemo ii desu ka?",
              meaning: "不好意思，請問可以先寄放行李嗎？",
              audio: "audio/l4_s1_user_luggage.mp3"
            },
            {
              id: "user_reserved",
              badge: "📅 補充說明",
              tone: "positive",
              jp: "よやく しています。",
              romaji: "yoyaku shite imasu.",
              meaning: "我有預約（今天會入住）。",
              audio: "audio/l4_s1_user_reserved.mp3"
            },
            {
              id: "user_passport",
              badge: "🛂 遞護照超省事",
              tone: "neutral",
              jp: "ぱすぽーと です。おねがいします。",
              romaji: "pasupōto desu. onegai shimasu.",
              meaning: "這是我的護照，麻煩您了。（免擔心英文姓名唸不準！）",
              audio: "audio/l4_s1_user_passport.mp3"
            },
            {
              id: "user_time",
              badge: "🕕 告知回來時間",
              tone: "neutral",
              jp: "ろくじ ごろ です。",
              romaji: "roku-ji goro desu.",
              meaning: "大概 6 點左右。（ごろ＝左右）",
              audio: "audio/l4_s1_user_time.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_name",
              tag: "核對訂房姓名",
              jpHtml: "かしこまりました。<mark>お名前（なまえ）</mark>を お願（ねが）いします。",
              romaji: "kashikomarimashita. o-namae o onegai shimasu.",
              meaning: "好的沒問題。請問您的大名是？",
              audio: "audio/l4_s1_clerk_name.mp3"
            },
            {
              id: "clerk_time",
              tag: "確認回來時間",
              jpHtml: "チェックイン（ちぇっくいん）は <mark>何時（なんじ）</mark>ごろ ですか？",
              romaji: "chekkuin wa nanji goro desu ka?",
              meaning: "請問您大概幾點會回來辦理入住呢？",
              audio: "audio/l4_s1_clerk_time.mp3"
            }
          ],
          tip: `櫃檯問 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s1_kw_onamae.mp3">🔊 おなまえ</button>（名字）時，直接遞上護照說 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s1_user_passport.mp3">🔊 ぱすぽーと です。おねがいします。</button> 是最不會出錯的旅遊絕招！常用時間速記：3點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_sanji.mp3">🔊 さんじ</button>、4點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_yoji.mp3">🔊 よじ</button>、5點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_goji.mp3">🔊 ごじ</button>、6點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_rokuji.mp3">🔊 ろくじ</button>、7點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_shichiji.mp3">🔊 しちじ</button>、8點＝<button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_hachiji.mp3">🔊 はちじ</button>，後面加 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_gorodesu.mp3">🔊 ごろ です</button> 就是「大概幾點」！`,
          roleplay: [
            {
              scene: "中午 12 點你推著行李箱來到飯店大廳，還沒到下午 3 點入住時間。走到櫃檯前，你先主動開口說：",
              audio: "audio/l4_s1_user_luggage.mp3",
              transcriptHtml: "すみません。<mark>荷物（にもつ）</mark>を 預（あず）けても いいですか？",
              transcriptRomaji: "sumimasen. nimotsu o azuketemo ii desu ka?",
              transcriptMeaning: "不好意思，請問可以先寄放行李嗎？",
              question: "想同時補一句「我有預約（今天的房客）」，應該接哪一句？",
              options: [
                {
                  text: "よやく しています。",
                  romaji: "yoyaku shite imasu.",
                  audio: "audio/l4_s1_user_reserved.mp3",
                  correct: true,
                  feedback: "沒錯！「よやく しています」就是「我有預約」，補上這句櫃檯馬上知道你是今天的房客！"
                },
                {
                  text: "ろくじ ごろ です。",
                  romaji: "roku-ji goro desu.",
                  audio: "audio/l4_s1_user_time.mp3",
                  correct: false,
                  feedback: "這句是「大概 6 點左右」喔！「我有預約」是「よやく しています」。"
                }
              ]
            },
            {
              scene: "你說完想寄放行李後，飯店櫃檯人員有禮貌地回問你：",
              audio: "audio/l4_s1_clerk_name.mp3",
              transcriptHtml: "かしこまりました。<mark>お名前（なまえ）</mark>を お願（ねが）いします。",
              transcriptRomaji: "kashikomarimashita. o-namae o onegai shimasu.",
              transcriptMeaning: "好的沒問題。請問您的大名是？",
              question: "聽到關鍵字「おなまえ」了！你想直接遞護照請他核對，怎麼說最俐落？",
              options: [
                {
                  text: "ぱすぽーと です。おねがいします。",
                  romaji: "pasupōto desu. onegai shimasu.",
                  audio: "audio/l4_s1_user_passport.mp3",
                  correct: true,
                  feedback: "超完美！直接遞護照加這句，雙方都省事又清楚！"
                },
                {
                  text: "ろくじ ごろ です。",
                  romaji: "roku-ji goro desu.",
                  audio: "audio/l4_s1_user_time.mp3",
                  correct: false,
                  feedback: "櫃檯剛剛問的是「おなまえ（名字）」，不是問時間喔！"
                }
              ]
            },
            {
              scene: "櫃檯查到你的訂房資料、貼好行李吊牌後，接著問最後一句：",
              audio: "audio/l4_s1_clerk_time.mp3",
              transcriptHtml: "チェックイン（ちぇっくいん）は <mark>何時（なんじ）</mark>ごろ ですか？",
              transcriptRomaji: "chekkuin wa nanji goro desu ka?",
              transcriptMeaning: "請問您大概幾點會回來辦理入住呢？",
              question: "你打算先去逛街，傍晚大概 6 點回來 Check-in，該怎麼回答？",
              options: [
                {
                  text: "ろくじ ごろ です。",
                  romaji: "roku-ji goro desu.",
                  audio: "audio/l4_s1_user_time.mp3",
                  correct: true,
                  feedback: "答對了！拿到號碼牌後就能雙手空空輕鬆去玩啦！"
                },
                {
                  text: "すみません。にもつ を あずけても いいですか？",
                  romaji: "sumimasen. nimotsu o azuketemo ii desu ka?",
                  audio: "audio/l4_s1_user_luggage.mp3",
                  correct: false,
                  feedback: "這是剛開始問能不能寄放行李的話喔！聽到「なんじ（幾點）」就回答時間「ろくじ ごろ です」。"
                }
              ]
            }
          ]
        },
        {
          id: "hotel-checkin",
          stepNumber: 2,
          title: "辦理入住 Check-in",
          subtitle: "晚上回到飯店辦入住、拿房卡、問早餐與 Wi-Fi",
          status: "ready",
          userFirst: true,
          userSectionLabel: "🗣️ 辦理入住時你會說的5句萬用句",
          clerkSectionLabel: "👂 櫃檯人員會說的三個步驟（抓關鍵字）",
          keywords: [
            {
              id: "passport",
              jp: "ぱすぽーと",
              romaji: "pasupōto",
              meaning: "護照（外國旅客入住依法必影印）",
              audio: "audio/l4_s2_kw_passport.mp3"
            },
            {
              id: "sign",
              jp: "さいん",
              romaji: "sain",
              meaning: "簽名（平板或住宿單上簽名）",
              audio: "audio/l4_s2_kw_sign.mp3"
            },
            {
              id: "cardkey",
              jp: "かーどきー",
              romaji: "kādo-kī",
              meaning: "房卡（卡片鑰匙）",
              audio: "audio/l4_s2_kw_cardkey.mp3"
            }
          ],
          userLines: [
            {
              id: "user_checkin",
              badge: "🛎️ 開口入住",
              tone: "positive",
              jp: "ちぇっくいん、おねがいします。",
              romaji: "chekkuin, onegai shimasu.",
              meaning: "麻煩幫我辦理入住。",
              audio: "audio/l4_s2_user_checkin.mp3"
            },
            {
              id: "user_leftbag",
              badge: "🧳 提醒有寄行李",
              tone: "positive",
              jp: "にもつ を あずけて います。",
              romaji: "nimotsu o azukete imasu.",
              meaning: "我稍早有寄放行李。（順手遞上行李號碼牌！）",
              audio: "audio/l4_s2_user_leftbag.mp3"
            },
            {
              id: "user_breakfast",
              badge: "🍳 問早餐時間",
              tone: "neutral",
              jp: "あさごはん は なんじ から ですか？",
              romaji: "asagohan wa nanji kara desu ka?",
              meaning: "請問早餐幾點開始呢？",
              audio: "audio/l4_s2_user_breakfast.mp3"
            },
            {
              id: "user_wifi",
              badge: "📶 問 Wi-Fi 密碼",
              tone: "neutral",
              jp: "わいふぁい の ぱすわーど は どこ ですか？",
              romaji: "waifai no pasuwādo wa doko desu ka?",
              meaning: "請問 Wi-Fi 的密碼在哪裡呢？",
              audio: "audio/l4_s2_user_wifi.mp3"
            },
            {
              id: "user_thanks",
              badge: "🙏 聽懂回禮",
              tone: "positive",
              jp: "わかりました。ありがとう ございます。",
              romaji: "wakarimashita. arigatō gozaimasu.",
              meaning: "我知道了，謝謝您！（拿完房卡最自然的結尾）",
              audio: "audio/l4_s2_user_thanks.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_passport",
              tag: "步驟1：看護照",
              jpHtml: "<mark>パスポート（ぱすぽーと）</mark>を お願（ねが）いします。",
              romaji: "pasupōto o onegai shimasu.",
              meaning: "請給我您的護照。",
              audio: "audio/l4_s2_clerk_passport.mp3"
            },
            {
              id: "clerk_sign",
              tag: "步驟2：簽名",
              jpHtml: "こちらに <mark>サイン（さいん）</mark>を お願（ねが）いします。",
              romaji: "kochira ni sain o onegai shimasu.",
              meaning: "麻煩請在這邊簽名。",
              audio: "audio/l4_s2_clerk_sign.mp3"
            },
            {
              id: "clerk_key",
              tag: "步驟3：給房卡",
              jpHtml: "お部屋（へや）は 5階（ごかい）です。こちらが <mark>カードキー（かーどきー）</mark>です。",
              romaji: "o-heya wa gokai desu. kochira ga kādo-kī desu.",
              meaning: "您的房間在 5 樓，這是您的房卡。",
              audio: "audio/l4_s2_clerk_key.mp3"
            }
          ],
          tip: `日本飯店 Check-in 流程超固定：看護照 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s2_kw_passport.mp3">🔊 ぱすぽーと</button> → 簽名 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s2_kw_sign.mp3">🔊 さいん</button> → 拿房卡 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s2_kw_cardkey.mp3">🔊 かーどきー</button>。如果早上已經先寄放行李，順口補一句 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s2_user_leftbag.mp3">🔊 にもつ を あずけて います</button> 並遞出號碼牌，有些飯店已經先幫你把行李送進房間了喔！`,
          roleplay: [
            {
              scene: "傍晚 6 點你回到飯店準備辦理入住，走到櫃檯說「ちぇっくいん、おねがいします」後，櫃檯對你說：",
              audio: "audio/l4_s2_clerk_passport.mp3",
              transcriptHtml: "<mark>パスポート（ぱすぽーと）</mark>を お願（ねが）いします。",
              transcriptRomaji: "pasupōto o onegai shimasu.",
              transcriptMeaning: "請給我您的護照。",
              question: "聽到「ぱすぽーと」了！遞上護照的同時，你想提醒櫃檯早上已經先寄放行李，該補哪句？",
              options: [
                {
                  text: "にもつ を あずけて います。",
                  romaji: "nimotsu o azukete imasu.",
                  audio: "audio/l4_s2_user_leftbag.mp3",
                  correct: true,
                  feedback: "太順了！櫃檯馬上會幫你確認寄放的行李！"
                },
                {
                  text: "あさごはん は なんじ から ですか？",
                  romaji: "asagohan wa nanji kara desu ka?",
                  audio: "audio/l4_s2_user_breakfast.mp3",
                  correct: false,
                  feedback: "這句是問「早餐幾點開始」喔！提醒有寄放行李是「にもつ を あずけて います」。"
                }
              ]
            },
            {
              scene: "簽完名後，櫃檯把房卡套交給你並說明房間樓層：",
              audio: "audio/l4_s2_clerk_key.mp3",
              transcriptHtml: "お部屋（へや）は 5階（ごかい）です。こちらが <mark>カードキー（かーどきー）</mark>です。",
              transcriptRomaji: "o-heya wa gokai desu. kochira ga kādo-kī desu.",
              transcriptMeaning: "您的房間在 5 樓，這是您的房卡。",
              question: "你還想順便問「明天早餐幾點開始？」，該說哪一句？",
              options: [
                {
                  text: "わいふぁい の ぱすわーど は どこ ですか？",
                  romaji: "waifai no pasuwādo wa doko desu ka?",
                  audio: "audio/l4_s2_user_wifi.mp3",
                  correct: false,
                  feedback: "這句是問「Wi-Fi 密碼在哪裡」喔！問早餐要找「あさごはん（早餐）」。"
                },
                {
                  text: "あさごはん は なんじ から ですか？",
                  romaji: "asagohan wa nanji kara desu ka?",
                  audio: "audio/l4_s2_user_breakfast.mp3",
                  correct: true,
                  feedback: "答對了！櫃檯回答完之後，再補一句「わかりました。ありがとうございます」就超有禮貌！"
                }
              ]
            }
          ]
        },
        {
          id: "hotel-stay",
          stepNumber: 3,
          title: "住宿期間：毛巾、打掃與求助",
          subtitle: "連住多天常遇到的打掃確認、多要毛巾、忘帶房卡或借充電器",
          status: "ready",
          clerkSectionLabel: "👂 連住時櫃檯或房務常問的兩句",
          userSectionLabel: "🗣️ 房內需求＆緊急救命句（記起來超安心）",
          keywords: [
            {
              id: "soji",
              jp: "おそうじ",
              romaji: "o-sōji",
              meaning: "打掃房間",
              audio: "audio/l4_s3_kw_soji.mp3"
            },
            {
              id: "towel",
              jp: "たおる",
              romaji: "taoru",
              meaning: "毛巾（外來語 Towel）",
              audio: "audio/l4_s3_kw_towel.mp3"
            },
            {
              id: "kagi",
              jp: "かぎ",
              romaji: "kagi",
              meaning: "鑰匙／房卡",
              audio: "audio/l4_s3_kw_kagi.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_soji",
              tag: "連住確認打掃",
              jpHtml: "明日（あした）の <mark>お掃除（そうじ）</mark>は いかが なさいますか？",
              romaji: "ashita no o-sōji wa ikaga nasaimasu ka?",
              meaning: "請問明天需要打掃房間嗎？",
              audio: "audio/l4_s3_clerk_soji.mp3"
            },
            {
              id: "clerk_towel",
              tag: "確認換毛巾",
              jpHtml: "<mark>タオル（たおる）</mark>の 交換（こうかん）は 必要（ひつよう）ですか？",
              romaji: "taoru no kōkan wa hitsuyō desu ka?",
              meaning: "請問需要更換毛巾嗎？",
              audio: "audio/l4_s3_clerk_towel.mp3"
            }
          ],
          userLines: [
            {
              id: "user_nosoji",
              badge: "🛏️ 不用打掃",
              tone: "neutral",
              jp: "おそうじ は だいじょうぶ です。",
              romaji: "o-sōji wa daijōbu desu.",
              meaning: "不用打掃沒關係。（日本商旅連住常走環保不打掃！）",
              audio: "audio/l4_s3_user_nosoji.mp3"
            },
            {
              id: "user_towel",
              badge: "🛁 多要一條毛巾",
              tone: "positive",
              jp: "たおる を もう いちまい おねがいします。",
              romaji: "taoru o mō ichi-mai onegai shimasu.",
              meaning: "麻煩再給我一條毛巾。（もういちまい＝再一張/條）",
              audio: "audio/l4_s3_user_towel.mp3"
            },
            {
              id: "user_lockout",
              badge: "🆘 房卡鎖在房內",
              tone: "positive",
              jp: "かぎ を へや に わすれました。",
              romaji: "kagi o heya ni wasuremashita.",
              meaning: "我把鑰匙（房卡）忘在房間裡了！",
              audio: "audio/l4_s3_user_lockout.mp3"
            },
            {
              id: "user_charger",
              badge: "🔌 借手機充電器",
              tone: "neutral",
              jp: "じゅうでんき を かして いただけますか？",
              romaji: "jūdenki o kashite itadakemasu ka?",
              meaning: "請問可以借我充電器嗎？",
              audio: "audio/l4_s3_user_charger.mp3"
            }
          ],
          tip: `日本很多商務飯店連住時預設「不進房打掃，只把新毛巾掛在門把上」。聽到 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s3_kw_soji.mp3">🔊 おそうじ</button>（打掃）時，不需要就說萬用句 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s3_user_nosoji.mp3">🔊 おそうじ は だいじょうぶ です</button>。萬一不小心被反鎖在門外，走到櫃檯說 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s3_user_lockout.mp3">🔊 かぎ を へや に わすれました</button>，報房號就會馬上幫你開門！`,
          roleplay: [
            {
              scene: "你在飯店連住三晚，辦理入住或經過櫃檯時，櫃檯人員問你：",
              audio: "audio/l4_s3_clerk_soji.mp3",
              transcriptHtml: "明日（あした）の <mark>お掃除（そうじ）</mark>は いかが なさいますか？",
              transcriptRomaji: "ashita no o-sōji wa ikaga nasaimasu ka?",
              transcriptMeaning: "請問明天需要打掃房間嗎？",
              question: "你的東西攤在房間裡，明天不想讓人進房打掃，怎麼回答最自然？",
              options: [
                {
                  text: "おそうじ は だいじょうぶ です。",
                  romaji: "o-sōji wa daijōbu desu.",
                  audio: "audio/l4_s3_user_nosoji.mp3",
                  correct: true,
                  feedback: "漂亮！「だいじょうぶ です」在飯店一樣是婉拒神器！"
                },
                {
                  text: "かぎ を へや に わすれました。",
                  romaji: "kagi o heya ni wasuremashita.",
                  audio: "audio/l4_s3_user_lockout.mp3",
                  correct: false,
                  feedback: "這句是「我把鑰匙忘在房間裡了」喔！不用打掃要選「おそうじ は だいじょうぶ です」。"
                }
              ]
            },
            {
              scene: "晚上洗完澡發現毛巾弄濕了，你走到櫃檯想多要一條毛巾，該說哪一句？",
              audio: "audio/l4_s3_clerk_towel.mp3",
              transcriptHtml: "<mark>タオル（たおる）</mark>の 交換（こうかん）は 必要（ひつよう）ですか？",
              transcriptRomaji: "taoru no kōkan wa hitsuyō desu ka?",
              transcriptMeaning: "請問需要更換毛巾嗎？",
              question: "選出「麻煩再給我一條毛巾」：",
              options: [
                {
                  text: "じゅうでんき を かして いただけますか？",
                  romaji: "jūdenki o kashite itadakemasu ka?",
                  audio: "audio/l4_s3_user_charger.mp3",
                  correct: false,
                  feedback: "「じゅうでんき」是充電器喔！毛巾是「たおる」。"
                },
                {
                  text: "たおる を もう いちまい おねがいします。",
                  romaji: "taoru o mō ichi-mai onegai shimasu.",
                  audio: "audio/l4_s3_user_towel.mp3",
                  correct: true,
                  feedback: "答對了！櫃檯會立刻拿一條乾淨的新毛巾給你！"
                }
              ]
            }
          ]
        },
        {
          id: "hotel-checkout",
          stepNumber: 4,
          title: "退房 Check-out＆領取行李",
          subtitle: "最後一天退房、再寄放行李去逛街，以及回來領行李道別",
          status: "ready",
          userFirst: true,
          userSectionLabel: "🗣️ 最後一天從退房到領行李的4句神句",
          clerkSectionLabel: "👂 退房時櫃檯會說的話（安心聽懂！）",
          keywords: [
            {
              id: "checkout",
              jp: "ちぇっくあうと",
              romaji: "chekkuauto",
              meaning: "退房（Check-out）",
              audio: "audio/l4_s4_kw_checkout.mp3"
            },
            {
              id: "ryokin",
              jp: "ついかりょうきん",
              romaji: "tsuika-ryōkin",
              meaning: "額外費用（聽到「ございません」代表不用再付錢！）",
              audio: "audio/l4_s4_kw_ryokin.mp3"
            }
          ],
          userLines: [
            {
              id: "user_checkout",
              badge: "🔑 辦理退房",
              tone: "positive",
              jp: "ちぇっくあうと、おねがいします。",
              romaji: "chekkuauto, onegai shimasu.",
              meaning: "麻煩幫我辦理退房。（同時遞出房卡）",
              audio: "audio/l4_s4_user_checkout.mp3"
            },
            {
              id: "user_leave_evening",
              badge: "🧳 退房後寄放到傍晚",
              tone: "positive",
              jp: "きょう の ゆうがた まで、にもつ を あずけても いいですか？",
              romaji: "kyō no yūgata made, nimotsu o azuketemo ii desu ka?",
              meaning: "請問可以把行李寄放到今天傍晚嗎？",
              audio: "audio/l4_s4_user_leave_evening.mp3"
            },
            {
              id: "user_pickup",
              badge: "🎫 回來領行李",
              tone: "neutral",
              jp: "にもつ を とりに きました。",
              romaji: "nimotsu o tori ni kimashita.",
              meaning: "我來領取行李了！（遞上行李號碼牌）",
              audio: "audio/l4_s4_user_pickup.mp3"
            },
            {
              id: "user_farewell",
              badge: "🙇 超加分道別",
              tone: "positive",
              jp: "おせわに なりました。ありがとう ございました。",
              romaji: "o-sewa ni narimashita. arigatō gozaimashita.",
              meaning: "這幾天承蒙照顧了，非常感謝！（日本人聽到會超開心！）",
              audio: "audio/l4_s4_user_farewell.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_ok",
              tag: "退房完成確認",
              jpHtml: "カードキー（かーどきー）を お預（あず）かりします。<mark>追加料金（ついかりょうきん）</mark>は ございません。",
              romaji: "kādo-kī o o-azukari shimasu. tsuika-ryōkin wa gozaimasen.",
              meaning: "幫您收下房卡，沒有額外費用喔。",
              audio: "audio/l4_s4_clerk_ok.mp3"
            },
            {
              id: "clerk_bye",
              tag: "歡送道別",
              jpHtml: "ご利用（りよう）ありがとう ございました。お気（き）をつけて！",
              romaji: "go-riyō arigatō gozaimashita. o-ki o tsukete!",
              meaning: "感謝您的入住，路上小心！",
              audio: "audio/l4_s4_clerk_bye.mp3"
            }
          ],
          tip: `最後一天搭晚班機時，退房後幾乎所有日本飯店都免費讓你寄放行李到傍晚！把 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_yugata_made.mp3">🔊 きょう の ゆうがた まで</button>（到今天傍晚）＋ <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_azuketemo.mp3">🔊 にもつ を あずけても いいですか？</button> 記起來，最後一天也能輕鬆逛街；傍晚回來遞出號碼牌說 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l4_s4_user_pickup.mp3">🔊 にもつ を とりに きました</button> 就能帥氣領行李去機場！`,
          roleplay: [
            {
              scene: "最後一天早上 10 點你拿著房卡走到櫃檯，說完「ちぇっくあうと、おねがいします」後，櫃檯對你說：",
              audio: "audio/l4_s4_clerk_ok.mp3",
              transcriptHtml: "カードキー（かーどきー）を お預（あず）かりします。<mark>追加料金（ついかりょうきん）</mark>は ございません。",
              transcriptRomaji: "kādo-kī o o-azukari shimasu. tsuika-ryōkin wa gozaimasen.",
              transcriptMeaning: "幫您收下房卡，沒有額外費用喔。",
              question: "你的飛機是晚上，退房後想把行李先寄放到今天傍晚再來拿，該接哪一句？",
              options: [
                {
                  text: "きょう の ゆうがた まで、にもつ を あずけても いいですか？",
                  romaji: "kyō no yūgata made, nimotsu o azuketemo ii desu ka?",
                  audio: "audio/l4_s4_user_leave_evening.mp3",
                  correct: true,
                  feedback: "太實用了！這句學起來，最後一天逛街完全不用拖行李箱！"
                },
                {
                  text: "にもつ を とりに きました。",
                  romaji: "nimotsu o tori ni kimashita.",
                  audio: "audio/l4_s4_user_pickup.mp3",
                  correct: false,
                  feedback: "「とりに きました」是「來拿行李」喔！現在是要先寄放到傍晚。"
                }
              ]
            },
            {
              scene: "傍晚逛街回來，你拿著行李號碼牌回到櫃檯，櫃檯親切地準備幫你拿行李並道別：",
              audio: "audio/l4_s4_clerk_bye.mp3",
              transcriptHtml: "ご利用（りよう）ありがとう ございました。お気（き）をつけて！",
              transcriptRomaji: "go-riyō arigatō gozaimashita. o-ki o tsukete!",
              transcriptMeaning: "感謝您的入住，路上小心！",
              question: "領完行李準備去機場，想用最道地溫暖的一句感謝飯店這幾天的照顧，選哪句？",
              options: [
                {
                  text: "おせわに なりました。ありがとう ございました。",
                  romaji: "o-sewa ni narimashita. arigatō gozaimashita.",
                  audio: "audio/l4_s4_user_farewell.mp3",
                  correct: true,
                  feedback: "一百分！飯店人員聽到這句一定會笑著向你深深鞠躬送行！"
                },
                {
                  text: "ちぇっくあうと、おねがいします。",
                  romaji: "chekkuauto, onegai shimasu.",
                  audio: "audio/l4_s4_user_checkout.mp3",
                  correct: false,
                  feedback: "早上已經退過房囉！道別致謝用「おせわに なりました。ありがとうございました」。"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "izakaya",
      icon: "🍻",
      title: "4人去居酒屋",
      jpTitle: "いざかや",
      description: "4人進門報人數、確認預約、先點飲料與指菜單點菜",
      lessons: [
        {
          id: "izakaya-4people",
          stepNumber: 1,
          title: "進門報人數＆先點飲料",
          subtitle: "4個人走進居酒屋，從帶位到乾杯必聽必說的實戰句",
          status: "ready",
          clerkSectionLabel: "👂 居酒屋店員會這樣問（抓這三個關鍵字就穩了）",
          userSectionLabel: "🗣️ 4人同行的萬用回答（點擊循環跟唸）",
          keywords: [
            {
              id: "nanmei",
              jp: "なんめいさま",
              romaji: "nanmei-sama",
              meaning: "幾位？（進餐廳幾乎必聽）",
              audio: "audio/l2_s1_kw_nanmei.mp3"
            },
            {
              id: "yoyaku",
              jp: "よやく",
              romaji: "yoyaku",
              meaning: "預約（有沒有訂位）",
              audio: "audio/l2_s1_kw_yoyaku.mp3"
            },
            {
              id: "nomimono",
              jp: "おのみもの",
              romaji: "o-nomimono",
              meaning: "飲料（日本居酒屋習慣一入座先點飲料）",
              audio: "audio/l2_s1_kw_nomimono.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_people",
              tag: "進門第一句",
              jpHtml: "いらっしゃいませ！<mark>何名様（なんめいさま）</mark>ですか？",
              romaji: "irasshaimase! nanmei-sama desu ka?",
              meaning: "歡迎光臨！請問幾位呢？",
              audio: "audio/l2_s1_clerk_people.mp3"
            },
            {
              id: "clerk_reserve",
              tag: "確認訂位",
              jpHtml: "ご<mark>予約（よやく）</mark>は されていますか？",
              romaji: "go-yoyaku wa sarete imasu ka?",
              meaning: "請問有預約嗎？",
              audio: "audio/l2_s1_clerk_reserve.mp3"
            },
            {
              id: "clerk_drink",
              tag: "入座必問",
              jpHtml: "<mark>お飲（の）み物（もの）</mark>は いかがですか？",
              romaji: "o-nomimono wa ikaga desu ka?",
              meaning: "請問要先點什麼飲料呢？",
              audio: "audio/l2_s1_clerk_drink.mp3"
            }
          ],
          userLines: [
            {
              id: "user_4people",
              badge: "👥 報人數（4人）",
              tone: "positive",
              jp: "よにん です。",
              romaji: "yonin desu.",
              meaning: "我們4個人。（記住：4人唸「よにん」，比個 4 更清楚！）",
              audio: "audio/l2_s1_user_4people.mp3"
            },
            {
              id: "user_no_reserve",
              badge: "📋 沒預約",
              tone: "neutral",
              jp: "よやく は ありません。",
              romaji: "yoyaku wa arimasen.",
              meaning: "沒有預約。（如果有預約可以說「よやく しています」）",
              audio: "audio/l2_s1_user_no_reserve.mp3"
            },
            {
              id: "user_beer",
              badge: "🍺 先點4杯生啤",
              tone: "positive",
              jp: "なまびーる、よっつ おねがいします。",
              romaji: "nama-bīru, yottsu onegai shimasu.",
              meaning: "麻煩給我4杯生啤酒！（4個／4杯唸「よっつ」）",
              audio: "audio/l2_s1_user_beer.mp3"
            },
            {
              id: "user_this",
              badge: "👉 指菜單點菜",
              tone: "positive",
              jp: "これ と これ、おねがいします。",
              romaji: "kore to kore, onegai shimasu.",
              meaning: "麻煩給我這個和這個。（指著菜單照片萬用神句！）",
              audio: "audio/l2_s1_user_this.mp3"
            }
          ],
          tip: `4人去日本玩一定要記住這兩個數字發音：4個人是 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_yonin.mp3">🔊 よにん</button>（不是 しにん），點4份／4杯是 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_yottsu.mp3">🔊 よっつ</button>！日本居酒屋文化是坐下來會先點一輪飲料，再慢慢看菜單點串燒或下酒菜喔！`,
          roleplay: [
            {
              scene: "你們4個朋友晚上走到一間熱鬧的居酒屋，拉開門，店員熱情地迎上來說：",
              audio: "audio/l2_s1_clerk_people.mp3",
              transcriptHtml: "いらっしゃいませ！<mark>何名様（なんめいさま）</mark>ですか？",
              transcriptRomaji: "irasshaimase! nanmei-sama desu ka?",
              transcriptMeaning: "歡迎光臨！請問幾位呢？",
              question: "聽到「なんめいさま」了嗎？你們有4個人，該怎麼回答？",
              options: [
                {
                  text: "よにん です。",
                  romaji: "yonin desu.",
                  audio: "audio/l2_s1_user_4people.mp3",
                  correct: true,
                  feedback: "答對了！邊比 4 邊說「よにん です」，店員馬上就幫你們安排四人桌！"
                },
                {
                  text: "よやく は ありません。",
                  romaji: "yoyaku wa arimasen.",
                  audio: "audio/l2_s1_user_no_reserve.mp3",
                  correct: false,
                  feedback: "這句是「沒有預約」喔！店員剛剛問的是「なんめいさま（幾位）」，要先報人數。"
                }
              ]
            },
            {
              scene: "接著店員看了一下訂位本，微笑問你們：",
              audio: "audio/l2_s1_clerk_reserve.mp3",
              transcriptHtml: "ご<mark>予約（よやく）</mark>は されていますか？",
              transcriptRomaji: "go-yoyaku wa sarete imasu ka?",
              transcriptMeaning: "請問有預約嗎？",
              question: "你們是臨時路過進來的，沒有事先訂位，怎麼回答？",
              options: [
                {
                  text: "なまびーる、よっつ おねがいします。",
                  romaji: "nama-bīru, yottsu onegai shimasu.",
                  audio: "audio/l2_s1_user_beer.mp3",
                  correct: false,
                  feedback: "哈哈還沒入座就點啤酒太急啦！店員聽到「よやく」是在問有沒有預約喔。"
                },
                {
                  text: "よやく は ありません。",
                  romaji: "yoyaku wa arimasen.",
                  audio: "audio/l2_s1_user_no_reserve.mp3",
                  correct: true,
                  feedback: "完全正確！有禮貌又清楚，店員確認有空位就會帶你們入座了！"
                }
              ]
            },
            {
              scene: "順利入座後，店員遞上濕毛巾和菜單，問你們：",
              audio: "audio/l2_s1_clerk_drink.mp3",
              transcriptHtml: "<mark>お飲（の）み物（もの）</mark>は いかがですか？",
              transcriptRomaji: "o-nomimono wa ikaga desu ka?",
              transcriptMeaning: "請問要先點什麼飲料呢？",
              question: "4個人決定先各來一杯生啤酒乾杯！該怎麼說？",
              options: [
                {
                  text: "なまびーる、よっつ おねがいします。",
                  romaji: "nama-bīru, yottsu onegai shimasu.",
                  audio: "audio/l2_s1_user_beer.mp3",
                  correct: true,
                  feedback: "太帥了！道地日本居酒屋開局就是這句：「なまびーる、よっつ おねがいします！」"
                },
                {
                  text: "よにん です。",
                  romaji: "yonin desu.",
                  audio: "audio/l2_s1_user_4people.mp3",
                  correct: false,
                  feedback: "「よにん」是4個人；點4杯東西要用「よっつ」喔！"
                }
              ]
            }
          ]
        },
        {
          id: "izakaya-bill",
          stepNumber: 2,
          title: "加點菜色與結帳",
          subtitle: "呼叫店員、要冰水與說「おかいけい（結帳）」",
          status: "upcoming"
        }
      ]
    },
    {
      id: "starbucks",
      icon: "☕",
      title: "星巴克點咖啡",
      jpTitle: "すたば",
      description: "點飲料必聽三連問：冷熱、尺寸、內用或外帶",
      lessons: [
        {
          id: "starbucks-order",
          stepNumber: 1,
          title: "冷熱、尺寸與內用外帶",
          subtitle: "日本星巴克店員最標準的三個問題，聽懂就能流暢點餐",
          status: "ready",
          clerkSectionLabel: "👂 星巴克店員必問三連發（聽懂關鍵字就過關）",
          userSectionLabel: "🗣️ 點咖啡萬用回答（直接套用你的飲料）",
          keywords: [
            {
              id: "hotice",
              jp: "ほっと ／ あいす",
              romaji: "hotto / aisu",
              meaning: "熱的（ホット）／ 冰的（アイス）",
              audio: "audio/l3_s1_kw_hotice.mp3"
            },
            {
              id: "size",
              jp: "さいず",
              romaji: "saizu",
              meaning: "尺寸（ショート小 / トール中 / グランデ大）",
              audio: "audio/l3_s1_kw_size.mp3"
            },
            {
              id: "takeout",
              jp: "おもちかえり",
              romaji: "o-mochikaeri",
              meaning: "外帶（對應內用是「てんない」店內）",
              audio: "audio/l3_s1_kw_takeout.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_hotice",
              tag: "問冰熱",
              jpHtml: "<mark>ホット（ほっと）</mark>と <mark>アイス（あいす）</mark>、どちらに なさいますか？",
              romaji: "hotto to aisu, dochira ni nasaimasu ka?",
              meaning: "請問要熱的還是冰的呢？",
              audio: "audio/l3_s1_clerk_hotice.mp3"
            },
            {
              id: "clerk_size",
              tag: "問尺寸",
              jpHtml: "<mark>サイズ（さいず）</mark>は いかが なさいますか？",
              romaji: "saizu wa ikaga nasaimasu ka?",
              meaning: "請問要什麼尺寸呢？",
              audio: "audio/l3_s1_clerk_size.mp3"
            },
            {
              id: "clerk_dine",
              tag: "問內用外帶",
              jpHtml: "<mark>店内（てんない）</mark>で お召（め）し上（あ）がりですか？<mark>お持（も）ち帰（かえ）り</mark>ですか？",
              romaji: "tennai de o-meshiagari desu ka? o-mochikaeri desu ka?",
              meaning: "請問是內用還是外帶呢？",
              audio: "audio/l3_s1_clerk_dine.mp3"
            }
          ],
          userLines: [
            {
              id: "user_latte",
              badge: "🧊 一次點完示範",
              tone: "positive",
              jp: "あいす らて の とーる、おねがいします。",
              romaji: "aisu rate no tōru, onegai shimasu.",
              meaning: "麻煩一杯中杯冰拿鐵。（公式：冰/熱＋飲料＋の＋尺寸）",
              audio: "audio/l3_s1_user_latte.mp3"
            },
            {
              id: "user_hot",
              badge: "🔥 回答要熱的",
              tone: "positive",
              jp: "ほっと で おねがいします。",
              romaji: "hotto de onegai shimasu.",
              meaning: "麻煩做熱的。（要冰的就換成「あいす で おねがいします」）",
              audio: "audio/l3_s1_user_hot.mp3"
            },
            {
              id: "user_takeout",
              badge: "🛍️ 外帶",
              tone: "neutral",
              jp: "おもちかえり で おねがいします。",
              romaji: "o-mochikaeri de onegai shimasu.",
              meaning: "麻煩外帶。（外帶稅率 8%）",
              audio: "audio/l3_s1_user_takeout.mp3"
            },
            {
              id: "user_dinein",
              badge: "🪑 內用",
              tone: "neutral",
              jp: "てんない で おねがいします。",
              romaji: "tennai de onegai shimasu.",
              meaning: "麻煩內用。（內用稅率 10%）",
              audio: "audio/l3_s1_user_dinein.mp3"
            }
          ],
          tip: `日本星巴克（簡稱 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_sutaba.mp3">🔊 スタバ（すたば）</button>）因為內用 10%、外帶 8% 稅率不同，店員一定會問內用還是外帶！只要記住 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l3_s1_kw_takeout.mp3">🔊 おもちかえり</button>（外帶）跟 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_tennai.mp3">🔊 てんない</button>（內用），後面加上 <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_de_onegaishimasu.mp3">🔊 で おねがいします</button> 就百發百中！`,
          roleplay: [
            {
              scene: "你在日本星巴克櫃檯點了一杯拿鐵（ラテ），店員笑著問你：",
              audio: "audio/l3_s1_clerk_hotice.mp3",
              transcriptHtml: "<mark>ホット（ほっと）</mark>と <mark>アイス（あいす）</mark>、どちらに なさいますか？",
              transcriptRomaji: "hotto to aisu, dochira ni nasaimasu ka?",
              transcriptMeaning: "請問要熱的還是冰的呢？",
              question: "今天天氣微涼，你想喝「熱的」，怎麼回答？",
              options: [
                {
                  text: "ほっと で おねがいします。",
                  romaji: "hotto de onegai shimasu.",
                  audio: "audio/l3_s1_user_hot.mp3",
                  correct: true,
                  feedback: "答對了！簡短自然，店員馬上聽懂你要熱飲！"
                },
                {
                  text: "おもちかえり で おねがいします。",
                  romaji: "o-mochikaeri de onegai shimasu.",
                  audio: "audio/l3_s1_user_takeout.mp3",
                  correct: false,
                  feedback: "「おもちかえり」是外帶喔！剛剛店員問的是「ホットとアイス（熱的還是冰的）」。"
                }
              ]
            },
            {
              scene: "接著點完尺寸後，店員在收銀機前確認最後一個問題：",
              audio: "audio/l3_s1_clerk_dine.mp3",
              transcriptHtml: "<mark>店内（てんない）</mark>で お召（め）し上（あ）がりですか？<mark>お持（も）ち帰（かえ）り</mark>ですか？",
              transcriptRomaji: "tennai de o-meshiagari desu ka? o-mochikaeri desu ka?",
              transcriptMeaning: "請問是內用還是外帶呢？",
              question: "你想要帶走邊走邊喝（外帶），怎麼回答？",
              options: [
                {
                  text: "てんない で おねがいします。",
                  romaji: "tennai de onegai shimasu.",
                  audio: "audio/l3_s1_user_dinein.mp3",
                  correct: false,
                  feedback: "「てんない」是店內（內用）喔！外帶要選「おもちかえり」。"
                },
                {
                  text: "おもちかえり で おねがいします。",
                  romaji: "o-mochikaeri de onegai shimasu.",
                  audio: "audio/l3_s1_user_takeout.mp3",
                  correct: true,
                  feedback: "滿分！這句不只星巴克，去麥當勞、麵包店、咖啡廳全都通用！"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "konbini",
      icon: "🏪",
      title: "便利商店",
      jpTitle: "こんびに",
      description: "結帳必聽問句：袋子、微波加熱、餐具與付款方式",
      lessons: [
        {
          id: "konbini-bag",
          stepNumber: 1,
          title: "要不要袋子？",
          subtitle: "進超商結帳幾乎百分之百會被問到的第一句",
          status: "ready",
          keywords: [
            {
              id: "keyword",
              jp: "ふくろ",
              romaji: "fukuro",
              meaning: "袋子（塑膠袋／購物袋，前面接「レジ」時唸 ぶくろ）",
              audio: "audio/l1_s1_keyword.mp3"
            }
          ],
          clerkLines: [
            {
              id: "clerk_full",
              tag: "完整敬語版",
              jpHtml: "いらっしゃいませ！レジ<mark>袋（ぶくろ）</mark>は ご利用（りよう）ですか？",
              romaji: "irasshaimase! reji-bukuro wa goriyō desu ka?",
              meaning: "歡迎光臨！請問需要購物袋嗎？",
              audio: "audio/l1_s1_clerk_full.mp3"
            },
            {
              id: "clerk_simple",
              tag: "簡單口語版",
              jpHtml: "<mark>袋（ふくろ）</mark>は いりますか？",
              romaji: "fukuro wa irimasu ka?",
              meaning: "需要袋子嗎？",
              audio: "audio/l1_s1_clerk_simple.mp3"
            }
          ],
          userLines: [
            {
              id: "ans_yes",
              badge: "✅ 要袋子",
              tone: "positive",
              jp: "おねがいします。",
              romaji: "onegai shimasu.",
              meaning: "麻煩您了／請給我（需要袋子）",
              audio: "audio/l1_s1_ans_yes.mp3"
            },
            {
              id: "ans_no",
              badge: "❌ 不用袋子",
              tone: "neutral",
              jp: "だいじょうぶです。",
              romaji: "daijōbu desu.",
              meaning: "不用了、沒關係（比「いいえ」更自然禮貌）",
              audio: "audio/l1_s1_ans_no.mp3"
            }
          ],
          tip: `日本店員結帳講話通常很快，不用每個字都聽懂！只要耳朵捕捉到 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l1_s1_keyword.mp3">🔊 ふくろ</button> / <button type="button" class="tip-jp-btn" data-tip-audio="audio/tip_bukuro.mp3">🔊 ぶくろ</button>，就知道在問袋子。回答 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l1_s1_ans_yes.mp3">🔊 おねがいします</button>（要）或 <button type="button" class="tip-jp-btn" data-tip-audio="audio/l1_s1_ans_no.mp3">🔊 だいじょうぶです</button>（不用），這兩句全旅遊都通用！`,
          roleplay: [
            {
              scene: "你拿著一瓶綠茶和飯糰走到收銀台，店員刷完條碼後對你說了一句話：",
              audio: "audio/l1_s1_clerk_full.mp3",
              transcriptHtml: "いらっしゃいませ！レジ<mark>袋（ぶくろ）</mark>は ご利用（りよう）ですか？",
              transcriptRomaji: "irasshaimase! reji-bukuro wa goriyō desu ka?",
              transcriptMeaning: "歡迎光臨！請問需要購物袋嗎？",
              question: "先按播放聽聽看！你現在「不需要袋子」，該怎麼回答最自然？",
              options: [
                {
                  text: "おねがいします。",
                  romaji: "onegai shimasu.",
                  audio: "audio/l1_s1_ans_yes.mp3",
                  correct: false,
                  feedback: "「おねがいします」是「麻煩給我（需要）」喔！如果不想買袋子，要選另一句。"
                },
                {
                  text: "だいじょうぶです。",
                  romaji: "daijōbu desu.",
                  audio: "audio/l1_s1_ans_no.mp3",
                  correct: true,
                  feedback: "答對了！用「だいじょうぶです」禮貌婉拒最自然，店員馬上就懂！"
                }
              ]
            },
            {
              scene: "隔天你在另一家便利商店買了便當跟兩瓶飲料，兩手拿不下，店員問你：",
              audio: "audio/l1_s1_clerk_simple.mp3",
              transcriptHtml: "<mark>袋（ふくろ）</mark>は いりますか？",
              transcriptRomaji: "fukuro wa irimasu ka?",
              transcriptMeaning: "需要袋子嗎？",
              question: "這次你「需要袋子」，該怎麼回答？",
              options: [
                {
                  text: "おねがいします。",
                  romaji: "onegai shimasu.",
                  audio: "audio/l1_s1_ans_yes.mp3",
                  correct: true,
                  feedback: "太棒了！「おねがいします」清楚又客氣，跟著聲音再唸一遍吧！"
                },
                {
                  text: "だいじょうぶです。",
                  romaji: "daijōbu desu.",
                  audio: "audio/l1_s1_ans_no.mp3",
                  correct: false,
                  feedback: "這句是「不用了、沒關係」喔！需要袋子時記得說「おねがいします」。"
                }
              ]
            }
          ]
        },
        {
          id: "konbini-heat",
          stepNumber: 2,
          title: "要微波加熱嗎？",
          subtitle: "便當、飯糰、炸物常被問的「あたため」",
          status: "upcoming"
        }
      ]
    },
    {
      id: "shopping",
      icon: "🛍️",
      title: "逛街購物",
      jpTitle: "かいもの",
      description: "問價錢、試穿、找尺寸與免稅結帳",
      lessons: [
        {
          id: "shop-taxfree",
          stepNumber: 1,
          title: "試穿、尺寸與免稅",
          subtitle: "可以試穿嗎？有新的嗎？可以免稅嗎？",
          status: "upcoming"
        }
      ]
    },
    {
      id: "transit",
      icon: "🚃",
      title: "搭車問路",
      jpTitle: "でんしゃ・みち",
      description: "問車站、月台、轉車與廁所在哪裡",
      lessons: [
        {
          id: "transit-ask",
          stepNumber: 1,
          title: "禮貌問路與找廁所",
          subtitle: "不好意思，請問～在哪裡？",
          status: "upcoming"
        }
      ]
    }
  ]
};
