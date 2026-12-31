window.DALBIT = {
  "base": "../assets/img/dalbit/",
  "sections": [
    {
      "id": "01-ai-workflow",
      "label": "AI workflow · Unreal Engine + Maya",
      "title": "The wrist passed. Why did the elbow jump?",
      "media": [
        {
          "video": "01-ai-workflow/Return.mp4",
          "poster": "01-ai-workflow/Return.jpg",
          "alt": "Original on the left, Maya revision on the right. Playback at one-third speed.",
          "width": 1920,
          "height": 1080,
          "seconds": 4.3,
          "zh": {
            "alt": "左侧为原始动作，右侧为 Maya 调整后的动作，均以三分之一速度播放。"
          }
        }
      ],
      "zh": {
        "toc": "AI 工作流",
        "label": "AI 工作流 · Unreal Engine + Maya",
        "title": "手腕角度正常，手肘为什么会跳？",
        "quick": "便利店刷卡时，手还贴在读卡器上，肩膀已经开始后撤。只看腕部角度会漏掉这个问题。我让 AI 协助追溯源动画，用 Python 检查相邻帧的变化，再在 Maya 调整四个手部关键帧。"
      }
    },
    {
      "id": "02-snow",
      "label": "Interactive snow",
      "title": "A footprint that crosses tile seams",
      "media": [
        {
          "video": "02-snow/crossing.mp4",
          "poster": "02-snow/crossing.jpg",
          "alt": "Haneul walks uphill from wet asphalt into snow, leaving a trail of footprints.",
          "width": 1920,
          "height": 1080,
          "seconds": 11,
          "zh": {
            "alt": "Haneul 从湿润的柏油路走上雪坡，留下一串脚印。"
          }
        }
      ],
      "zh": {
        "toc": "雪地",
        "label": "积雪交互",
        "title": "一行跨过地块边界的脚印",
        "quick": "鞋尖擦过雪面时，脚还在向前摆。我在 C++ 里同时检查脚掌离地高度和水平滑动速度，等脚真正落稳，再把鞋底压痕和隆起的雪边写进整条街共享的高度图。"
      },
      "assist": {
        "label": "AI review",
        "body": "Compare the first clear print with the next heel strike. I use AI-selected frames to check the rim and the sole without scrubbing the whole walk.",
        "zh": {
          "label": "AI 辅助审片",
          "body": "我让 AI 从回放中选出脚印清晰的片段，直接对比落脚前后的鞋底凹陷和隆起的雪边，省去逐帧拖动整段路程的时间。"
        },
        "at": 8.9
      }
    },
    {
      "id": "03-wind",
      "label": "Foliage",
      "title": "Watch the light between the leaves",
      "media": [
        {
          "video": "03-wind/Wind_AB.mp4",
          "poster": "03-wind/Wind_AB.jpg",
          "alt": "Two views of the same wet canopy show the effect of wind on a light behind the leaves.",
          "width": 1920,
          "height": 1080,
          "seconds": 5.533,
          "zh": {
            "alt": "同一树冠在无风和有风时，对背后灯光的遮挡变化。"
          }
        }
      ],
      "zh": {
        "toc": "风场",
        "label": "植被与风场",
        "title": "从树叶间看见风",
        "quick": "我用高度遮罩让树根保持稳定，用世界坐标错开每棵树的摆动相位。树枝缓慢弯曲，叶尖叠加更快的抖动。看树冠后的药房灯牌，就能分辨两种频率。"
      },
      "assist": {
        "label": "AI review",
        "body": "Use the pharmacy light as a fixed reference. The AI-selected view puts both canopies at the same instant so rain movement is easier to separate from leaf motion.",
        "zh": {
          "label": "AI 辅助审片",
          "body": "AI 选取同一时刻的两组树冠画面，以药房灯牌为固定参照，方便分辨哪些明暗变化来自雨丝，哪些来自树叶。"
        },
        "at": 3.8
      }
    },
    {
      "id": "04-lighting",
      "label": "Lighting and rendering",
      "title": "Reading a street after dark",
      "media": [
        {
          "label": "Mid-street",
          "image": "04-lighting/MidStreet.png",
          "width": 1920,
          "height": 1080,
          "alt": "Haneul in a tan coat beneath an amber streetlight, facing a wet road lined with shops.",
          "caption": "Mid-street · The nearest lamp lights the coat. A strip of dark pavement separates its reflection from the next pool of light.",
          "zh": {
            "label": "街道中段",
            "alt": "暖黄色路灯照亮了身穿风衣的主角，前方是雨后湿润的商业街。",
            "caption": "街道中段 · 近处的路灯照亮风衣，路面上保留了一段暗部，把两盏灯的光斑分开。"
          }
        },
        {
          "label": "Uphill",
          "image": "04-lighting/Uphill.png",
          "width": 1920,
          "height": 1080,
          "alt": "A bright green storefront to the left of Haneul casts a cool reflection across the uphill road.",
          "caption": "Uphill · The storefront casts a cool reflection across the curb. Its light picks out the edge of the coat against the darker street.",
          "zh": {
            "label": "上坡",
            "alt": "左侧明亮的绿色店招在上坡路面投下冷色倒影。",
            "caption": "上坡 · 店面的冷光从路沿延伸到湿地面，也勾出了风衣在暗处的轮廓。"
          }
        },
        {
          "video": "04-lighting/Lighting.mp4",
          "poster": "04-lighting/Lighting.jpg",
          "alt": "Three passes show the changing balance between streetlights, windows and asphalt.",
          "width": 1920,
          "height": 1080,
          "seconds": 6,
          "zh": {
            "alt": "三轮灯光调整中，路灯、橱窗和柏油路面的明暗关系逐渐变化。",
            "label": "早期灯光迭代"
          },
          "label": "Early lighting passes"
        }
      ],
      "zh": {
        "toc": "灯光与 GPU",
        "label": "灯光与渲染",
        "title": "夜色里，哪些细节应该看得清？",
        "quick": "换上最终版风衣和路灯后，我回到街道中段和上坡两个固定机位，检查雨丝是否清晰、路灯的光斑能否分开，以及水面的倒影能否对应到真实光源。"
      },
      "assist": {
        "label": "AI + local scripts",
        "body": "I used AI to check the pixel counts against the original PNGs and flag runs where GPU clocks drifted. I kept engine GPU timings separate from the intervals recorded by the walking script.",
        "zh": {
          "label": "AI 与本地脚本",
          "body": "我让 AI 从原始 PNG 复算像素占比，并标出 GPU 频率不稳定的测试。引擎记录的 GPU 耗时和行走脚本记录的回调间隔分开统计。"
        }
      }
    },
    {
      "id": "05-rain-shell",
      "label": "Raincoat material",
      "title": "Keeping the hood transparent",
      "media": [
        {
          "video": "05-rain-shell/RainShell.mp4",
          "poster": "05-rain-shell/RainShell.jpg",
          "alt": "Streetlight catches the rim of a transparent hood over a trench coat.",
          "width": 1920,
          "height": 1080,
          "seconds": 8,
          "zh": {
            "alt": "风衣外的透明兜帽边缘映出路灯的光。"
          }
        }
      ],
      "zh": {
        "toc": "雨衣",
        "label": "透明材质",
        "title": "在透明兜帽下看清眼睛",
        "quick": "我把水滴和流痕分别接入法线、粗糙度和透明度，让兜帽边缘反光，眼睛仍保持清晰。上坡时，流动的雨水逐渐减少，朝上的褶皱开始积雪。"
      },
      "assist": {
        "label": "AI review",
        "body": "The turnaround gives two competing checks. At the selected angle, look for the lit edge of the hood and the eyes behind it in the same frame.",
        "zh": {
          "label": "AI 辅助审片",
          "body": "让 AI 从转头镜头中选出兜帽边缘迎光的一帧，一次检查高光轮廓和眼部可见度，避免分开调整时顾此失彼。"
        },
        "at": 4.5
      }
    },
    {
      "id": "06-atm",
      "label": "ATM interaction",
      "title": "The last centimeter of a receipt",
      "media": [
        {
          "video": "06-atm/receipt.mp4",
          "poster": "06-atm/receipt.jpg",
          "alt": "A hand takes a printed receipt from the ATM.",
          "width": 1920,
          "height": 1080,
          "seconds": 9,
          "zh": {
            "alt": "手指从取款机出纸口抽走收据。"
          }
        }
      ],
      "zh": {
        "toc": "取款机",
        "label": "取款机交互",
        "title": "捏住收据的最后一厘米",
        "quick": "取收据时，食指一度穿过纸面。压低手的轨迹反而让侧面穿模更明显。我把撤手方向改成在键盘高度向侧面退出，再回看纸张离开出纸口的时机。"
      },
      "assist": {
        "label": "MediaPipe",
        "body": "I ran MediaPipe Hand Landmarker on the receipt shot. It tracked the hand for 26 consecutive frames. The gap between the two markers narrows as the thumb closes. The paper hides part of the index finger, so I use this interval to review the grip in Unreal.",
        "zh": {
          "label": "MediaPipe",
          "body": "我用 MediaPipe 连续跟踪了取收据时的 26 帧。拇指合拢时，两个指尖标记逐渐靠近。纸张挡住了部分食指，所以这段数据用来定位需要在虚幻引擎里复查的握持动作。"
        },
        "tool": "hand",
        "review": {
          "fps": 30,
          "start": 212,
          "frame": 220,
          "points": [
            [
              510,
              514,
              482,
              753
            ],
            [
              655,
              479,
              642,
              719
            ],
            [
              796,
              462,
              767,
              707
            ],
            [
              906,
              446,
              865,
              698
            ],
            [
              1001,
              434,
              941,
              698
            ],
            [
              1044,
              432,
              999,
              673
            ],
            [
              1039,
              432,
              1011,
              677
            ],
            [
              1035,
              441,
              1020,
              664
            ],
            [
              1025,
              449,
              1037,
              655
            ],
            [
              1029,
              451,
              1018,
              661
            ],
            [
              1025,
              458,
              1000,
              668
            ],
            [
              1025,
              458,
              989,
              660
            ],
            [
              1025,
              464,
              1014,
              676
            ],
            [
              1008,
              474,
              1010,
              684
            ],
            [
              986,
              483,
              968,
              685
            ],
            [
              952,
              505,
              966,
              720
            ],
            [
              919,
              529,
              918,
              753
            ],
            [
              872,
              558,
              869,
              773
            ],
            [
              830,
              575,
              826,
              803
            ],
            [
              783,
              607,
              779,
              827
            ],
            [
              722,
              621,
              708,
              843
            ],
            [
              666,
              627,
              661,
              871
            ],
            [
              608,
              627,
              598,
              887
            ],
            [
              513,
              629,
              505,
              846
            ],
            [
              432,
              623,
              458,
              863
            ],
            [
              301,
              601,
              346,
              853
            ]
          ]
        }
      }
    },
    {
      "id": "07-afterglow",
      "label": "Afterglow",
      "title": "Following a pour from bottle to glass",
      "media": [
        {
          "video": "07-afterglow/Afterglow.mp4",
          "poster": "07-afterglow/Afterglow.jpg",
          "alt": "A mechanical arm pours a drink at the bar and presents the glass for pickup.",
          "width": 1920,
          "height": 1080,
          "seconds": 18.1,
          "zh": {
            "alt": "酒吧里的机械臂倒好饮品，把杯子送到顾客面前。"
          }
        }
      ],
      "zh": {
        "toc": "机械臂调酒",
        "label": "Afterglow 酒吧",
        "title": "从瓶口到杯中的一股酒液",
        "quick": "两条机械臂分别用两段式逆向运动学求解。一只夹爪举杯，另一只倾斜酒瓶。杯中液面升高时，酒液下落的距离也随之缩短。"
      },
      "assist": {
        "label": "SAM 2",
        "body": "I tracked the bottle and glass across 54 frames from two pours. SAM 2 initially included the gripper in the orange bottle mask. I marked the gripper as background and ran the second pour again. The two masks help me review the spout and rim as the bottle tilts.",
        "zh": {
          "label": "SAM 2",
          "body": "我用 SAM 2 跟踪了两次倾倒中的 54 帧。第一轮把夹爪也算进了橙色酒瓶的遮罩。我把夹爪标为背景，单独重跑了第二段。沿着酒瓶和杯子的轮廓，可以检查倾倒时瓶口与杯沿的相对位置。"
        },
        "tool": "sam",
        "review": {
          "fps": 30,
          "frame": 237,
          "atlas": "07-afterglow/PourMasks.png",
          "columns": 6,
          "ranges": [
            [
              45,
              70,
              0
            ],
            [
              218,
              245,
              26
            ]
          ]
        }
      }
    },
    {
      "id": "08-store",
      "label": "Night Shift",
      "title": "Packing a small purchase",
      "media": [
        {
          "gif": "08-store/Night_Shift.gif",
          "poster": "08-store/Night_Shift.jpg",
          "alt": "A clerk in a green vest moves a yellow cup toward an open bag.",
          "width": 1920,
          "height": 1080,
          "seconds": 2.267,
          "zh": {
            "alt": "穿绿马甲的店员把黄色杯装商品移向撑开的购物袋。"
          }
        }
      ],
      "zh": {
        "toc": "便利店",
        "label": "便利店夜班",
        "title": "同一只手，怎么拿不同的商品？",
        "quick": "店员用一只手撑开袋口，另一只手根据商品形状调整抓握。拿瓶子时捏住瓶颈，拿纸盒时用手指托住两侧。"
      },
      "assist": {
        "label": "AI playtest review",
        "body": "I wanted to keep E for pickup, but I couldn’t tell which item I was reaching for. The assistant proposed a focus dot, name and price as I cycled through the shelf. I kept hand clipping as a separate test during pickup.",
        "zh": {
          "label": "AI 协助拆解试玩反馈",
          "body": "我希望保留 E 键拿取，但试玩时很难看出角色会拿哪件商品。AI 提出的方案是在切换商品时同步更新选中圆点、品名和价格。手指是否穿过包装，则单独在拿取动作里检查。"
        }
      }
    },
    {
      "id": "09-ramen",
      "label": "Ramyeon",
      "title": "From the card tap to the first bite",
      "media": [
        {
          "label": "At the counter",
          "video": "09-ramen/Counter.mp4",
          "poster": "09-ramen/Shell.jpg",
          "alt": "Haneul taps her card, fills the bowl, cracks an egg with both hands and lifts the noodles.",
          "caption": "The water looked like it was climbing out of the bowl. The nozzle sits at the high end of the mesh’s V axis, so I reversed the direction in the material. The leading edge, taper and highlights now travel down together.",
          "width": 1280,
          "height": 544,
          "seconds": 5.767,
          "zh": {
            "label": "柜台制作",
            "alt": "Haneul 刷卡后往碗里注水，双手打入一颗蛋，再用筷子挑起面条。",
            "caption": "第一版的水看起来像是从碗里往上流。我检查了网格，发现喷嘴在 V 坐标较大的一端。反转材质中的流动方向后，水流前缘、高光和收细的部分就能一起向下移动。"
          }
        },
        {
          "label": "Reverse angle",
          "image": "09-ramen/Grip.webp",
          "alt": "Looking up from under the reader, four fingertips curl behind the payment card.",
          "caption": "A knuckle broke the silhouette under the thumb. I adjusted the index finger in Maya and shifted the grip along the reader. The camera below the card revealed how the other fingers curled against the palm.",
          "credit": "AI retouch on the little finger · still image only",
          "width": 1440,
          "height": 926,
          "zh": {
            "label": "反向机位",
            "alt": "从读卡器下方仰视，四根手指弯曲在卡片背面。",
            "caption": "从正面看，拇指下面多露出了一截指关节。我在 Maya 里调整了食指根部，又沿着读卡器移动了握卡位置。换到下方机位，就能看清手指如何向掌心弯曲。",
            "credit": "此静帧的小拇指经过 AI 局部修图"
          }
        },
        {
          "label": "First bite",
          "caption": "Holding the lift input froze the chopsticks. A shorter press let the Maya animation play through. Watch the strands shorten at Haneul’s lips before her hand pulls away.",
          "video": "09-ramen/Seated.mp4",
          "poster": "09-ramen/Seated.jpg",
          "alt": "Seated by a rain-streaked window, Haneul lifts noodles from her bowl, takes a bite and lowers her chopsticks.",
          "width": 1920,
          "height": 1080,
          "seconds": 3.7,
          "zh": {
            "label": "第一口面",
            "alt": "Haneul 坐在挂满雨滴的窗边，夹起面条吃了一口，随后放下筷子。",
            "caption": "一直按住挑面键会让筷子停在半空。改成短按后，Maya 动画就能完整播放。注意筷子收回之前，面条是怎样在唇边一点点变短的。"
          }
        }
      ],
      "zh": {
        "toc": "拉面店",
        "label": "拉面店交互",
        "title": "从刷卡到第一口面",
        "quick": "刷卡、注水、双手打蛋，再用筷子挑起面条。我给读卡器加了一个仰拍机位，专门检查正面看不到的手指。"
      },
      "assist": {
        "label": "AI + material review",
        "body": "Give the assistant the nozzle position and UV direction. Check the sign of the flow first, then reuse the corrected coordinate for the taper and highlights.",
        "zh": {
          "label": "AI 与材质排查",
          "body": "把喷嘴位置和 UV 方向交给 AI 分析，先查水流方向是否反了。确认后让收细效果和高光共用同一坐标，避免分头调参。"
        }
      }
    },
    {
      "id": "10-karaoke",
      "label": "Coin karaoke",
      "title": "Light follows the song",
      "media": [
        {
          "gif": "10-karaoke/microphone.gif",
          "poster": "10-karaoke/microphone.jpg",
          "alt": "A handheld microphone catches changing light in a Korean karaoke room.",
          "width": 1920,
          "height": 1080,
          "seconds": 3.2,
          "zh": {
            "alt": "练歌房里，手持麦克风映出变化的灯光。"
          }
        }
      ],
      "zh": {
        "toc": "练歌房",
        "label": "投币练歌房",
        "title": "让灯光跟着音乐走",
        "quick": "我把歌曲的不同频段映射到房间灯光上。麦克风表面的反光能看出节奏变化，点歌器上的按键也要始终清晰。"
      },
      "assist": {
        "label": "AI review",
        "body": "Compare two small regions across the loop — the microphone for changing highlights and the keypad for legibility. Keep audio sync as a separate in-game check.",
        "zh": {
          "label": "AI 辅助审片",
          "body": "给 AI 两个固定观察区，分别检查麦克风上的高光变化和按键是否清晰。这样可以把灯光问题和需要在实机中验证的音画同步分开。"
        }
      }
    },
    {
      "id": "11-four-cuts",
      "label": "Four Cuts",
      "title": "Saving the portrait before the flash",
      "media": [
        {
          "label": "Portrait",
          "warning": "Contains one flash",
          "video": "11-four-cuts/Flash.mp4",
          "poster": "11-four-cuts/Flash.jpg",
          "alt": "Haneul raises two fingers in front of the lens. A single flash gives way to her finished photo strip.",
          "caption": "The ring light, softbox, lamp and camera flash together. Watch the light catch Haneul’s fingers, then look at the exposure on the printed faces.",
          "width": 1280,
          "height": 544,
          "seconds": 3.4,
          "zh": {
            "label": "拍照",
            "alt": "Haneul 对镜头比出剪刀手。一次闪光后，四格照片出现在画面中。",
            "caption": "环形灯、柔光箱、照明灯和相机同步闪光。可以先看手指上的亮光，再看印出来的人脸曝光。",
            "warning": "含一次闪光"
          }
        },
        {
          "id": "visitor-wall",
          "label": "Visitor wall",
          "warning": "Contains a flash",
          "caption": "I set a minimum gap of 30 cm between copies of the same strip. Look for repeated faces at the edges of the wall.",
          "video": "11-four-cuts/Wall.mp4",
          "poster": "11-four-cuts/Wall.jpg",
          "alt": "A shutter flash reveals photo strips of different visitors pinned to a red wall.",
          "width": 1920,
          "height": 816,
          "seconds": 6.3,
          "zh": {
            "label": "访客照片墙",
            "alt": "快门闪光照亮红墙上不同访客的四格照片。",
            "caption": "同一组照片的副本之间至少相隔 30 厘米。可以沿着照片墙边缘找一找重复出现的面孔。",
            "warning": "含闪光"
          }
        }
      ],
      "zh": {
        "toc": "人生四格",
        "label": "人生四格照相亭",
        "title": "闪光之前，先存下人像",
        "quick": "我希望闪光能照亮镜头前的手，又不让成片过曝。照相亭会在灯光脉冲前保存人像，让打印出来的照片保留原来的曝光。"
      },
      "assist": {
        "label": "AI portraits",
        "body": "I grouped 64 AI portraits into 16 strips. A placement script spread 300 prints across the wall, keeping copies of each strip at least 30 cm apart. I reviewed the composition at room scale.",
        "zh": {
          "label": "AI 人像制作",
          "body": "我把 64 张 AI 人像编成 16 组四格照，再用脚本排布 300 张照片。相同照片至少间隔 30 厘米，最后由我检查整面墙的构图。"
        }
      }
    },
    {
      "id": "12-face",
      "label": "Facial animation",
      "title": "One blink, two views",
      "media": [
        {
          "video": "12-face/FaceControls.mp4",
          "poster": "12-face/FaceControls.jpg",
          "alt": "A neutral face blinks alongside a graph of Maya facial controls.",
          "width": 1280,
          "height": 720,
          "seconds": 6.042,
          "zh": {
            "alt": "眨眼动作与 Maya 面部控制器曲线同步播放。"
          }
        },
        {
          "video": "12-face/Face.mp4",
          "poster": "12-face/Face.jpg",
          "alt": "Vertex displacement shown with head motion removed.",
          "width": 1280,
          "height": 720,
          "seconds": 6.042,
          "zh": {
            "alt": "去除头部整体运动后的面部顶点位移。"
          }
        }
      ],
      "zh": {
        "toc": "面部动画",
        "label": "面部动画",
        "title": "一次眨眼，两个视角",
        "quick": "拖动时间轴，同时查看 Maya 控制器和 MetaHuman 网格。先看眨眼曲线如何上升，再看眼睑周围的顶点怎样移动。"
      },
      "assist": {
        "label": "AI review",
        "body": "I used AI to match the blink peaks to frames 27 and 83. Jump to either frame to check the curve and the eyelid deformation together.",
        "zh": {
          "label": "AI 辅助审片",
          "body": "我用 AI 核对了眨眼曲线的两个峰值。直接跳到第 27 或 83 帧，同时检查控制器曲线和眼睑变形。"
        }
      }
    },
    {
      "id": "13-clothing",
      "label": "Clothing",
      "title": "Three layers at the shoulder",
      "media": [
        {
          "video": "13-clothing/TrenchConstruction.mp4",
          "poster": "13-clothing/TrenchConstruction.jpg",
          "alt": "A simulated coat and the game mesh rotate side by side against a dark background.",
          "width": 1280,
          "height": 720,
          "seconds": 6,
          "zh": {
            "alt": "深色背景上，模拟风衣和游戏网格并排旋转。"
          }
        }
      ],
      "zh": {
        "toc": "服装",
        "label": "服装制作",
        "title": "肩部的三层轮廓",
        "quick": "我让模拟出的风衣和 Maya 里的游戏网格同步旋转，从相同角度检查肩线、袖窿接缝和背部开衩。"
      },
      "assist": {
        "label": "SAM 2",
        "body": "I marked both coats in the first frame. SAM 2 kept separate masks for the simulation and the game mesh through all 144 frames. I compare the shoulder and sleeve silhouettes at the same angle before checking the fit in Maya.",
        "zh": {
          "label": "SAM 2",
          "body": "我在首帧框选两件风衣，SAM 2 在完整的 144 帧里分别跟踪模拟服装和游戏网格。先在同一角度对比肩线与袖口，再回到 Maya 检查版型。"
        },
        "tool": "sam",
        "review": {
          "fps": 24,
          "frame": 81,
          "atlas": "13-clothing/CoatMasks.png",
          "columns": 8,
          "ranges": [
            [
              0,
              143,
              0
            ]
          ]
        }
      }
    },
    {
      "id": "14-home",
      "label": "No. 32",
      "title": "The light inside No. 32",
      "media": [
        {
          "label": "Downstairs",
          "video": "14-home/Downstairs.mp4",
          "poster": "14-home/Downstairs.jpg",
          "alt": "The camera moves from the kitchen island toward a low chair and a green sofa beneath a framed landscape.",
          "caption": "I modeled 14 furnishings in Maya and streamed them with the house. In a play test, all 14 loaded at the entrance and unloaded back at the store. The reading lamp stayed loaded separately.",
          "width": 1280,
          "height": 544,
          "seconds": 3.3,
          "zh": {
            "label": "楼下",
            "alt": "镜头从厨房岛台移向矮椅和绿沙发，沙发上方挂着风景画。",
            "caption": "我在 Maya 中制作了 14 件家具和摆设，让它们随住宅子关卡一起加载。实机测试中，走到门口时 14 件全部加载，回到便利店后全部卸载。阅读灯单独保留。"
          }
        },
        {
          "label": "Coffee station",
          "image": "14-home/Kitchen.jpg",
          "alt": "Two cups sit beside a green coffee machine, a cutting board and a knife block under warm cabinet lights.",
          "caption": "I arranged the cups, beans and coffee machine in the order someone might reach for them in the morning.",
          "width": 1440,
          "height": 926,
          "zh": {
            "label": "咖啡角",
            "alt": "绿色咖啡机旁放着两只杯子、咖啡豆、木案板和刀。",
            "caption": "我按清晨冲咖啡时伸手取用的顺序，摆放了杯子、咖啡豆和机器。"
          }
        },
        {
          "label": "Upstairs",
          "caption": "The porch light picks out the snow at the door. I carried that warm color through the house to the bedside lamp.",
          "video": "14-home/Home.mp4",
          "poster": "14-home/Home.jpg",
          "alt": "The snowy approach to No. 32 cuts to a warm bedroom and a bedside lamp.",
          "width": 1920,
          "height": 816,
          "seconds": 13.1,
          "zh": {
            "label": "楼上",
            "alt": "镜头从通往 32 号住宅的雪路切到温暖的卧室和床头灯。",
            "caption": "门廊灯照亮门口的积雪，我把这抹暖色一直延续到楼上的床头灯。"
          }
        }
      ],
      "zh": {
        "toc": "32 号住宅",
        "label": "回到家中",
        "title": "32 号亮着的灯",
        "quick": "咖啡机旁的两只杯子，给第二天清晨留了一点想象。我提高了橘子皮的粗糙度，让灯下的高光更柔和。沙发上方的风景画由 AI 生成。"
      },
      "assist": {
        "label": "ComfyUI",
        "body": "I used ComfyUI to blend the original AI-generated landscape into one frame at two strengths. Only the 210 × 119 px print can change. I compared both results pixel by pixel and confirmed that the frame, wall and furniture stayed identical.",
        "zh": {
          "label": "ComfyUI",
          "body": "我用 ComfyUI 把 AI 生成的风景画原贴图按两种强度叠回同一帧，遮罩限定在 210 × 119 像素的画芯内。逐像素对比确认，两版的画框、墙面和家具都保持不变。"
        },
        "tool": "comfy",
        "review": {
          "fps": 30,
          "frame": 87,
          "prints": [
            "14-home/Print25.png",
            "14-home/Print65.png"
          ]
        }
      }
    }
  ],
  "film": {
    "master": "00-teaser/Dalbit-After-Rain-Final.mp4",
    "video": "00-teaser/Teaser.mp4",
    "poster": "00-teaser/Teaser.jpg",
    "alt": "A rainy Korean neighborhood gives way to snow on the walk home.",
    "fps": 30,
    "seconds": 75.3,
    "width": 1280,
    "height": 544,
    "captions": "00-teaser/Teaser.en.vtt",
    "offlineVtt": "WEBVTT\n\n00:00:00.100 --> 00:00:03.000\n[Rain in the garden. Music begins.]\n\n00:00:17.040 --> 00:00:18.100\n[The shop door slides open]\n\n00:00:19.165 --> 00:00:20.305\n[Shopkeeper, in Korean] Welcome in.\n\n00:00:25.954 --> 00:00:26.984\n[Ice clinks in the glass]\n\n00:00:27.284 --> 00:00:29.234\n[Two pours]\n\n00:00:31.766 --> 00:00:32.572\n[Card reader beeps]\n\n00:00:32.735 --> 00:00:33.990\n[Water pours into the bowl]\n\n00:00:34.513 --> 00:00:36.700\n[Egg taps the rim, then cracks over simmering broth]\n\n00:00:46.089 --> 00:00:47.350\n[Camera shutter clicks]\n\n00:00:54.000 --> 00:01:01.500\n[Footsteps crunch in snow]\n\n00:01:02.620 --> 00:01:03.100\n[Lock clicks]\n\n00:01:04.000 --> 00:01:06.500\n[Music continues alone]\r\n",
    "zh": {
      "alt": "回家的路上，韩国街区的雨逐渐变成了雪。",
      "captions": "00-teaser/Teaser.zh.vtt",
      "offlineVtt": "WEBVTT\n\n00:00:00.100 --> 00:00:03.000\n[庭院里的雨声，音乐响起]\n\n00:00:17.040 --> 00:00:18.100\n[商店的滑门打开]\n\n00:00:19.165 --> 00:00:20.305\n[店员用韩语说] 欢迎光临。\n\n00:00:25.954 --> 00:00:26.984\n[冰块碰到杯壁]\n\n00:00:27.284 --> 00:00:29.234\n[两次倒酒声]\n\n00:00:31.766 --> 00:00:32.572\n[读卡器发出提示音]\n\n00:00:32.735 --> 00:00:33.990\n[水注入碗中]\n\n00:00:34.513 --> 00:00:36.700\n[鸡蛋轻敲碗沿，在沸腾的汤上方裂开]\n\n00:00:46.089 --> 00:00:47.350\n[相机快门声]\n\n00:00:54.000 --> 00:01:01.500\n[脚踩积雪的沙沙声]\n\n00:01:02.620 --> 00:01:03.100\n[门锁咔哒一响]\n\n00:01:04.000 --> 00:01:06.500\n[只剩下音乐]\n"
    }
  }
};
