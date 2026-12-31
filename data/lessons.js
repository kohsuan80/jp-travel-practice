window.JP_COURSE = {
  title: "日本旅遊日文實戰室",
  subtitle: "男聲語音 × 情境對話 × 盲聽實戰",
  voiceLabel: "日語男聲 (Keita)",
  scenarios: [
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
          tip: "4人去日本玩一定要記住這兩個數字發音：4個人是「よにん」（不是 しにん），點4份／4杯是「よっつ」！日本居酒屋文化是坐下來會先點一輪飲料，再慢慢看菜單點串燒或下酒菜喔！",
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
          tip: "日本星巴克（簡稱 スタバ / すたば）因為內用 10%、外帶 8% 稅率不同，店員一定會問內用還是外帶！只要記住「おもちかえり（外帶）」跟「てんない（內用）」，後面加上「で おねがいします」就百發百中！",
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
      id: "hotel",
      icon: "🏨",
      title: "飯店寄放行李",
      jpTitle: "ほてる",
      description: "還沒到入住時間先寄放行李、報姓名與告知回來時間",
      lessons: [
        {
          id: "hotel-luggage",
          stepNumber: 1,
          title: "到飯店先寄放行李",
          subtitle: "早上剛下飛機還沒辦法 Check-in，輕鬆把行李寄在櫃檯",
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
          tip: "櫃檯問「おなまえ（名字）」時，直接遞上護照說「ぱすぽーと です。おねがいします。」是最不會出錯的旅遊絕招！常用回來時間速記：3點＝さんじ、4點＝よじ、5點＝ごじ、6點＝ろくじ、7點＝しちじ、8點＝はちじ，後面加「ごろ です」就是「大概幾點」囉！",
          roleplay: [
            {
              scene: "中午 12 點你推著行李箱來到飯店大廳，還沒到下午 3 點入住時間。走到櫃檯前，你先主動開口說：",
              audio: "audio/l4_s1_user_luggage.mp3",
              transcriptHtml: "すみません。<mark>荷物（にもつ）</mark>を 預（あず）けても いいですか？",
              transcriptRomaji: "sumimasen. nimotsu o azuketemo ii desu ka?",
              transcriptMeaning: "不好意思，請問可以先寄放行李嗎？",
              question: "先聽一遍自己要開口的話！接著櫃檯點頭微笑，並對你說了以下這句（按下一題聽櫃檯回應，或先選出「我有預約」是哪句？）：",
              options: [
                {
                  text: "よやく しています。",
                  romaji: "yoyaku shite imasu.",
                  audio: "audio/l4_s1_user_reserved.mp3",
                  correct: true,
                  feedback: "沒錯！「よやく しています」就是「我有預約」，補上這句櫃檯就知道你是今天的房客！"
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
          title: "正式辦理入住 Check-in",
          subtitle: "領行李、早餐時間、Wi-Fi 與退房寄放",
          status: "upcoming"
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
          tip: "日本店員結帳講話通常很快，不用每個字都聽懂！只要耳朵捕捉到「ふくろ / ぶくろ」，就知道在問袋子。回答「おねがいします」（要）或「だいじょうぶです」（不用），這兩句全旅遊都通用！",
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
