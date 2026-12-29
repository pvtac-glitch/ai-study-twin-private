// AI Study Twin v4.0 — Dữ liệu mở rộng chuẩn khung 30 phút/kỹ năng cho đủ 24 chủ đề
// (15 Từ vựng + Cloze 6 chỗ trống + 8 Tìm lỗi sai + Nghe IELTS Part 1 + Đọc TOEIC + Nói Part 1&2 + 6 Sentence Building)
window.TOPIC_V4_EXPANSION = {
  "Daily Routines": {
    "extraVocab": [
      {
        "word": "Oversleep",
        "ipa": "/ˌəʊ.vəˈsliːp/",
        "meaning": "Ngủ quên, ngủ quá giờ",
        "example": "If you stay up too late, you might oversleep the next morning."
      },
      {
        "word": "Refresh",
        "ipa": "/rɪˈfreʃ/",
        "meaning": "Làm tỉnh táo, sảng khoái",
        "example": "A cold shower helps refresh my mind before work."
      },
      {
        "word": "Wind down",
        "ipa": "/waɪnd daʊn/",
        "meaning": "Thư giãn cuối ngày",
        "example": "Reading a book helps me wind down before bedtime."
      },
      {
        "word": "Chore",
        "ipa": "/tʃɔːr/",
        "meaning": "Việc vặt trong nhà",
        "example": "Washing the dishes is my least favorite evening chore."
      },
      {
        "word": "Prioritize",
        "ipa": "/praɪˈɒr.ɪ.taɪz/",
        "meaning": "Sắp xếp ưu tiên",
        "example": "Successful people prioritize important tasks in the morning."
      }
    ],
    "cloze": {
      "title": "A Balanced Weekday Schedule",
      "text": "Having a clear daily routine makes life much less stressful. Every morning, Minh tries to be {{1}} by waking up at 6:00 AM so he never has to rush out the door. He makes a cup of coffee, eats a quick breakfast, and starts his {{2}} to the office by motorbike. At work, he likes to {{3}} the hardest tasks first while his energy is high. During his lunch break, a short walk outside helps {{4}} his mind for the afternoon. In the evening, he finishes each household {{5}} before dinner and spends an hour to {{6}} with soft music and light reading before sleep.",
      "blanks": [
        {
          "id": 1,
          "answer": "punctual",
          "exp": "Sau 'to be' cần tính từ chỉ đúng giờ: punctual."
        },
        {
          "id": 2,
          "answer": "commute",
          "exp": "'commute to the office' = quãng đường đi làm hằng ngày."
        },
        {
          "id": 3,
          "answer": "prioritize",
          "exp": "Sau 'likes to' cần động từ nguyên mẫu mang nghĩa ưu tiên."
        },
        {
          "id": 4,
          "answer": "refresh",
          "exp": "'helps refresh his mind' = giúp làm tỉnh táo đầu óc."
        },
        {
          "id": 5,
          "answer": "chore",
          "exp": "'household chore' = việc vặt trong nhà (số ít sau 'each')."
        },
        {
          "id": 6,
          "answer": "wind down",
          "exp": "'to wind down' = thư giãn nhẹ nhàng cuối ngày."
        }
      ],
      "bank": [
        "punctual",
        "commute",
        "prioritize",
        "refresh",
        "chore",
        "wind down"
      ]
    },
    "errorId": [
      {
        "sentence": "Lan (A) always (B) wake up at six (C) o’clock to (D) cook breakfast.",
        "options": [
          "A. always",
          "B. wake up",
          "C. o’clock",
          "D. cook"
        ],
        "ans": 1,
        "fix": "wakes up",
        "exp": "Chủ ngữ số ít 'Lan' ở Hiện tại đơn cần động từ thêm -s ('wakes up')."
      },
      {
        "sentence": "My brother (A) go to work (B) by motorbike (C) every weekday (D) morning.",
        "options": [
          "A. go",
          "B. by",
          "C. every weekday",
          "D. morning"
        ],
        "ans": 0,
        "fix": "goes",
        "exp": "'My brother' là ngôi thứ 3 số ít nên dùng 'goes'."
      },
      {
        "sentence": "She (A) usually (B) doesn’t eats dinner (C) after eight (D) in the evening.",
        "options": [
          "A. usually",
          "B. doesn’t eats",
          "C. after",
          "D. in"
        ],
        "ans": 1,
        "fix": "doesn’t eat",
        "exp": "Sau trợ động từ 'doesn’t', động từ phải ở dạng nguyên mẫu ('eat')."
      },
      {
        "sentence": "Traffic (A) gets very busy (B) on seven thirty (C) in the (D) morning.",
        "options": [
          "A. gets",
          "B. on",
          "C. in",
          "D. morning"
        ],
        "ans": 1,
        "fix": "at",
        "exp": "Dùng giới từ 'at' trước giờ cụ thể ('at seven thirty')."
      },
      {
        "sentence": "He (A) spends thirty minutes (B) to exercise (C) before going (D) to work.",
        "options": [
          "A. spends",
          "B. to exercise",
          "C. before",
          "D. to work"
        ],
        "ans": 1,
        "fix": "exercising",
        "exp": "Cấu trúc 'spend + thời gian + V-ing'."
      },
      {
        "sentence": "Are you (A) always (B) punctual (C) on your morning (D) meetings?",
        "options": [
          "A. always",
          "B. punctual",
          "C. on",
          "D. meetings"
        ],
        "ans": 2,
        "fix": "for",
        "exp": "Tính từ 'punctual' đi với giới từ 'for' ('punctual for meetings')."
      },
      {
        "sentence": "They (A) don’t (B) drinks coffee (C) at night because they (D) can’t sleep.",
        "options": [
          "A. don’t",
          "B. drinks",
          "C. at night",
          "D. can’t sleep"
        ],
        "ans": 1,
        "fix": "drink",
        "exp": "Sau 'don’t' dùng động từ nguyên mẫu 'drink'."
      },
      {
        "sentence": "I (A) take a short rest (B) during (C) twenty minutes (D) after lunch.",
        "options": [
          "A. take",
          "B. during",
          "C. twenty minutes",
          "D. after"
        ],
        "ans": 1,
        "fix": "for",
        "exp": "Trước khoảng thời gian ('twenty minutes') dùng 'for', không dùng 'during'."
      }
    ],
    "listen3": {
      "title": "Morning Fitness Class Registration",
      "instruction": "Nghe đoạn hội thoại và điền một từ hoặc con số phù hợp vào mỗi chỗ trống trong phiếu đăng ký (kiểu IELTS Listening Part 1).",
      "script": "Receptionist: Good morning, Sunrise Gym. How can I help you? Caller: Hi, I’d like to join a morning routine class to stay active before work. My name is Hoang Nam, spelled N-A-M. Receptionist: Great! Which class fits your schedule? We have Yoga on Mondays and Wednesdays starting at 6:15 a.m., or Cardio on Tuesdays and Thursdays at 6:30 a.m. Caller: Yoga sounds perfect because I need to leave by 7:15. Receptionist: Okay, I’ll put you in Studio 3. The monthly fee is 450,000 dong, and you should bring your own mat and a small towel. Caller: Thank you, could I pay when I arrive? Receptionist: Sure, just arrive 10 minutes early to check in at the front desk.",
      "formTitle": "SUNRISE GYM — CLASS REGISTRATION FORM",
      "fields": [
        {
          "label": "Member name:",
          "before": "Hoang ",
          "after": "",
          "ans": [
            "nam"
          ],
          "displayAns": "Nam"
        },
        {
          "label": "Selected class:",
          "before": "Morning ",
          "after": "",
          "ans": [
            "yoga"
          ],
          "displayAns": "Yoga"
        },
        {
          "label": "Start time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "6:15",
            "6.15",
            "six fifteen"
          ],
          "displayAns": "6:15"
        },
        {
          "label": "Room:",
          "before": "Studio ",
          "after": "",
          "ans": [
            "3",
            "three"
          ],
          "displayAns": "3"
        },
        {
          "label": "Arrive early:",
          "before": "",
          "after": " minutes before class",
          "ans": [
            "10",
            "ten"
          ],
          "displayAns": "10"
        }
      ]
    },
    "read3": {
      "title": "Apartment Building Morning Notice",
      "docType": "NOTICE",
      "docHeader": "GREEN VIEW RESIDENCE — MANAGEMENT NOTICE",
      "docBody": [
        "Subject: Elevator Maintenance & Morning Quiet Hours",
        "Dear Residents, Elevator B will be closed for routine safety inspection on Thursday, May 14, from 6:30 a.m. to 9:00 a.m. During this time, please use Elevator A or the main stairs.",
        "Morning trash collection remains at 7:00 a.m. Please leave tied garbage bags outside your door after 6:15 a.m. only.",
        "For urgent issues, contact the lobby desk at ext. 101 or email support@greenview.vn."
      ],
      "docFooter": "Thank you for keeping our building clean and punctual.",
      "questions": [
        {
          "q": "Why will Elevator B be closed on Thursday?",
          "options": [
            "Safety inspection",
            "Painting work",
            "Power outage",
            "Moving furniture"
          ],
          "ans": 0,
          "kw": "closed for routine safety inspection"
        },
        {
          "q": "When will Elevator B reopen?",
          "options": [
            "At 9:00 a.m.",
            "At 7:00 a.m.",
            "At 6:30 a.m.",
            "At 6:15 a.m."
          ],
          "ans": 0,
          "kw": "from 6:30 a.m. to 9:00 a.m."
        },
        {
          "q": "What should residents do with garbage bags before 6:15 a.m.?",
          "options": [
            "Keep them inside until after 6:15 a.m.",
            "Put them in Elevator A",
            "Take them to the lobby desk",
            "Leave them on the stairs"
          ],
          "ans": 0,
          "kw": "after 6:15 a.m. only"
        },
        {
          "q": "How can residents report an urgent problem?",
          "options": [
            "Call ext. 101 or email support@greenview.vn",
            "Wait until Friday",
            "Visit Elevator B",
            "Talk to the trash collector"
          ],
          "ans": 0,
          "kw": "contact the lobby desk at ext. 101"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Morning Habits",
          "questions": [
            {
              "q": "What is the first thing you usually do after waking up?",
              "tip": "Nêu 1 hành động cụ thể + lý do ngắn gọn.",
              "sample": "The first thing I usually do is drink a glass of warm water and check the time. It helps wake me up gently before I make breakfast."
            },
            {
              "q": "Do you consider yourself a morning person?",
              "tip": "Trả lời Yes/No + giải thích bằng lịch học/làm việc.",
              "sample": "Yes, I’m definitely a morning person because my mind feels freshest between 6 and 9 a.m., so I finish my hardest tasks then."
            }
          ]
        },
        {
          "subtopic": "Evening Relaxation",
          "questions": [
            {
              "q": "How do you usually wind down after a busy day?",
              "tip": "Dùng 2 hoạt động thư giãn quen thuộc.",
              "sample": "After a busy day, I take a warm shower, have dinner with my family, and read a few pages of a book before bed."
            },
            {
              "q": "Do you prefer keeping the same routine on weekends?",
              "tip": "So sánh nhẹ ngày thường và cuối tuần.",
              "sample": "Not really. On weekends I wake up a bit later and enjoy a slow coffee instead of rushing to work."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a daily habit that helps you stay productive or healthy.",
        "bullets": [
          "What this habit is and when you do it",
          "How you started building this habit",
          "How it helps you during the day",
          "Whether you would recommend it to others"
        ],
        "sample": "One daily habit that really helps me is planning my top three tasks every evening. I started doing this six months ago when I often felt stressed in the morning. Before bed, I spend five minutes writing down what needs to be done the next day. Because of this habit, I feel calmer, stay punctual, and stop wasting time wondering what to do first. I definitely recommend it to students and busy workers."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Lan / usually / wake up / 6:00 a.m. / prepare breakfast.",
        "sample": "Lan usually wakes up at 6:00 a.m. to prepare breakfast.",
        "hint": "Hiện tại đơn + to + V chỉ mục đích"
      },
      {
        "cues": "Traffic / get / busy / 7:30 / every weekday.",
        "sample": "Traffic gets busy at 7:30 every weekday.",
        "hint": "Chia động từ số ít 'gets', giới từ 'at'"
      },
      {
        "cues": "She / prefer / leave early / avoid / stress.",
        "sample": "She prefers leaving early to avoid stress.",
        "hint": "prefer + V-ing / to + V"
      },
      {
        "cues": "Short walk / lunch / help / refresh / my mind.",
        "sample": "A short walk after lunch helps refresh my mind.",
        "hint": "Chủ ngữ số ít 'A short walk'"
      },
      {
        "cues": "I / not / drink / coffee / after 4:00 p.m.",
        "sample": "I don’t drink coffee after 4:00 p.m.",
        "hint": "Phủ định Hiện tại đơn với 'don’t'"
      },
      {
        "cues": "Read / book / before bed / help / me / wind down.",
        "sample": "Reading a book before bed helps me wind down.",
        "hint": "Danh động từ làm chủ ngữ"
      }
    ]
  },
  "Family": {
    "extraVocab": [
      {
        "word": "Generation",
        "ipa": "/ˌdʒen.əˈreɪ.ʃən/",
        "meaning": "Thế hệ",
        "example": "Three generations live happily under one roof in my family."
      },
      {
        "word": "Bond",
        "ipa": "/bɒnd/",
        "meaning": "Sự gắn kết",
        "example": "Shared dinners help build a strong bond among relatives."
      },
      {
        "word": "Breadwinner",
        "ipa": "/ˈbredˌwɪn.ər/",
        "meaning": "Trụ cột kinh tế gia đình",
        "example": "Both my parents work together as equal breadwinners."
      },
      {
        "word": "Sibling",
        "ipa": "/ˈsɪb.lɪŋ/",
        "meaning": "Anh chị em ruột",
        "example": "I have two siblings: an older sister and a younger brother."
      },
      {
        "word": "Reunion",
        "ipa": "/ˌriːˈjuː.njən/",
        "meaning": "Buổi đoàn tụ, sum họp",
        "example": "Tet is the biggest family reunion of the year in Vietnam."
      }
    ],
    "cloze": {
      "title": "Keeping Family Ties Strong",
      "text": "Even when everyone has a busy schedule, my family works hard to keep a strong {{1}}. Three times a year, especially during Tet, we hold a warm family {{2}} at my grandparents’ house. Each {{3}} shares stories, from my little cousins talking about school to my grandfather giving advice about life. Although my older {{4}} lives in another city, she video-calls us every Sunday night. Our parents are both hardworking {{5}}, yet they always save weekends to cook together because they believe love and respect {{6}} a happy home.",
      "blanks": [
        {
          "id": 1,
          "answer": "bond",
          "exp": "'a strong bond' = sự gắn kết bền chặt."
        },
        {
          "id": 2,
          "answer": "reunion",
          "exp": "'family reunion' = buổi sum họp/đoàn tụ gia đình."
        },
        {
          "id": 3,
          "answer": "generation",
          "exp": "'Each generation' = mỗi thế hệ (số ít)."
        },
        {
          "id": 4,
          "answer": "sibling",
          "exp": "'older sibling' = anh/chị ruột lớn hơn."
        },
        {
          "id": 5,
          "answer": "breadwinners",
          "exp": "Sau 'both hardworking' cần danh từ số nhiều."
        },
        {
          "id": 6,
          "answer": "support",
          "exp": "'support a happy home' = nâng đỡ/xây dựng mái ấm."
        }
      ],
      "bank": [
        "bond",
        "reunion",
        "generation",
        "sibling",
        "breadwinners",
        "support"
      ]
    },
    "errorId": [
      {
        "sentence": "There (A) is three (B) generations living (C) together in (D) my house.",
        "options": [
          "A. is",
          "B. generations",
          "C. together",
          "D. my house"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "Danh từ số nhiều 'three generations' đi với 'are'."
      },
      {
        "sentence": "My sister (A) enjoy (B) cooking (C) traditional meals (D) on Sundays.",
        "options": [
          "A. enjoy",
          "B. cooking",
          "C. traditional",
          "D. on"
        ],
        "ans": 0,
        "fix": "enjoys",
        "exp": "Chủ ngữ số ít 'My sister' → 'enjoys'."
      },
      {
        "sentence": "We (A) has a big (B) family dinner (C) every Tet (D) holiday.",
        "options": [
          "A. has",
          "B. family",
          "C. every",
          "D. holiday"
        ],
        "ans": 0,
        "fix": "have",
        "exp": "Chủ ngữ 'We' dùng 'have'."
      },
      {
        "sentence": "My father (A) is very (B) supportive (C) to all my (D) study plans.",
        "options": [
          "A. is",
          "B. very",
          "C. to",
          "D. study plans"
        ],
        "ans": 2,
        "fix": "of",
        "exp": "Cụm cố định 'supportive of something'."
      },
      {
        "sentence": "She (A) often calls (B) her parents (C) in order keep (D) in touch.",
        "options": [
          "A. often calls",
          "B. her parents",
          "C. in order keep",
          "D. in touch"
        ],
        "ans": 2,
        "fix": "in order to keep",
        "exp": "Cấu trúc 'in order to + V'."
      },
      {
        "sentence": "Both (A) my brothers (B) works in (C) Ho Chi Minh (D) City.",
        "options": [
          "A. Both",
          "B. works",
          "C. in",
          "D. City"
        ],
        "ans": 1,
        "fix": "work",
        "exp": "'Both my brothers' là chủ ngữ số nhiều → 'work'."
      },
      {
        "sentence": "Grandma (A) tell us (B) wonderful stories (C) about her (D) childhood.",
        "options": [
          "A. tell",
          "B. wonderful",
          "C. about",
          "D. childhood"
        ],
        "ans": 0,
        "fix": "tells",
        "exp": "'Grandma' là ngôi thứ 3 số ít → 'tells'."
      },
      {
        "sentence": "I (A) am really (B) proud (C) for my younger (D) sister.",
        "options": [
          "A. am",
          "B. proud",
          "C. for",
          "D. younger"
        ],
        "ans": 2,
        "fix": "of",
        "exp": "Cụm cố định 'proud of someone'."
      }
    ],
    "listen3": {
      "title": "Booking a Family Dinner Table",
      "instruction": "Nghe cuộc gọi đặt bàn gia đình và điền thông tin còn thiếu vào phiếu xác nhận.",
      "script": "Staff: Lotus Garden Restaurant, how may I help you? Caller: Hello, I’d like to reserve a table for my family reunion this Saturday evening. Staff: Certainly. May I have your name and how many guests? Caller: My name is Minh Tran, and there will be 8 people, including two children. Staff: Great. What time would you like to arrive? Caller: Around 6:45 p.m., and could we have a private room near the garden? Staff: Yes, Room 2 is available. Would you like us to prepare a high chair? Caller: Yes, just one high chair please. And my phone number is 0912-345-678.",
      "formTitle": "LOTUS GARDEN — RESERVATION NOTE",
      "fields": [
        {
          "label": "Customer name:",
          "before": "Minh ",
          "after": "",
          "ans": [
            "tran"
          ],
          "displayAns": "Tran"
        },
        {
          "label": "Number of guests:",
          "before": "",
          "after": " people",
          "ans": [
            "8",
            "eight"
          ],
          "displayAns": "8"
        },
        {
          "label": "Arrival time:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "6:45",
            "6.45",
            "six forty-five"
          ],
          "displayAns": "6:45"
        },
        {
          "label": "Private room:",
          "before": "Room ",
          "after": "",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Extra request:",
          "before": "1 high ",
          "after": "",
          "ans": [
            "chair"
          ],
          "displayAns": "chair"
        }
      ]
    },
    "read3": {
      "title": "Family Day Event Flyer",
      "docType": "ADVERTISEMENT",
      "docHeader": "CITY PARK — ANNUAL FAMILY DAY",
      "docBody": [
        "Date: Sunday, June 21 | Time: 8:00 a.m. – 4:00 p.m.",
        "Activities: Cooking contest (10:00 a.m.), sack race for siblings (1:30 p.m.), and free family photo booth all day.",
        "Entry Fee: Free for children under 10; 30,000 VND per adult. Families of 4 or more receive a 20% discount.",
        "Note: Please bring reusable water bottles. Picnic mats are available for rent at Gate B."
      ],
      "docFooter": "Register online at www.citypark.vn/familyday by June 18.",
      "questions": [
        {
          "q": "When does the cooking contest take place?",
          "options": [
            "At 10:00 a.m.",
            "At 8:00 a.m.",
            "At 1:30 p.m.",
            "At 4:00 p.m."
          ],
          "ans": 0,
          "kw": "Cooking contest (10:00 a.m.)"
        },
        {
          "q": "Who can enter the event for free?",
          "options": [
            "Children under 10",
            "All adults",
            "Families of 4",
            "Photographers"
          ],
          "ans": 0,
          "kw": "Free for children under 10"
        },
        {
          "q": "What discount is offered to families of 4 or more?",
          "options": [
            "20% off",
            "30% off",
            "50% off",
            "Free picnic mats"
          ],
          "ans": 0,
          "kw": "receive a 20% discount"
        },
        {
          "q": "Where can visitors rent picnic mats?",
          "options": [
            "At Gate B",
            "Online",
            "At the photo booth",
            "At the cooking area"
          ],
          "ans": 0,
          "kw": "available for rent at Gate B"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Family Size & Members",
          "questions": [
            {
              "q": "Who are you closest to in your family?",
              "tip": "Chọn 1 người + kể 1 đặc điểm tính cách.",
              "sample": "I’m closest to my mother because she is very patient and always listens to me whenever I feel stressed."
            },
            {
              "q": "How often do you spend time with your relatives?",
              "tip": "Nêu tần suất + dịp gặp mặt.",
              "sample": "We meet my extended family about once a month for lunch, and of course everyone gathers together during Tet."
            }
          ]
        },
        {
          "subtopic": "Family Activities",
          "questions": [
            {
              "q": "What do your family members like doing together?",
              "tip": "Nêu 1–2 hoạt động đời thường.",
              "sample": "We enjoy cooking hotpot at home and watching comedy shows together on Saturday nights."
            },
            {
              "q": "Should adult children live close to their parents?",
              "tip": "Đưa quan điểm ngắn + 1 lý do.",
              "sample": "Yes, living nearby makes it easier to care for parents while still having your own independent space."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a memorable family gathering or celebration.",
        "bullets": [
          "When and where it happened",
          "Who attended the gathering",
          "What activities you did together",
          "Why it was special to you"
        ],
        "sample": "A memorable family gathering for me was last year’s Tet dinner at my grandparents’ home. Almost twenty relatives came back from different cities. We cooked traditional dishes, exchanged lucky money, and shared old photos. It was special because everyone put away their phones and truly enjoyed each other’s company."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Three generations / live / together / my family.",
        "sample": "Three generations live together in my family.",
        "hint": "Chủ ngữ số nhiều + giới từ 'in'"
      },
      {
        "cues": "Parents / always / encourage / me / study hard.",
        "sample": "My parents always encourage me to study hard.",
        "hint": "encourage + O + to V"
      },
      {
        "cues": "We / hold / big reunion / every Tet holiday.",
        "sample": "We hold a big reunion every Tet holiday.",
        "hint": "Thêm mạo từ 'a' trước danh từ số ít"
      },
      {
        "cues": "Shared dinners / help / build / strong bond.",
        "sample": "Shared dinners help build a strong bond.",
        "hint": "Chủ ngữ số nhiều 'Shared dinners'"
      },
      {
        "cues": "Older sister / call / home / every Sunday night.",
        "sample": "My older sister calls home every Sunday night.",
        "hint": "Chia động từ số ít 'calls'"
      },
      {
        "cues": "I / be / grateful / my family’s support.",
        "sample": "I am grateful for my family’s support.",
        "hint": "grateful for + N"
      }
    ]
  },
  "Hometown": {
    "extraVocab": [
      {
        "word": "Peaceful",
        "ipa": "/ˈpiːs.fəl/",
        "meaning": "Yên bình",
        "example": "My hometown is a peaceful riverside town with friendly locals."
      },
      {
        "word": "Hospitality",
        "ipa": "/ˌhɒs.pɪˈtæl.ə.ti/",
        "meaning": "Lòng hiếu khách",
        "example": "People in Dong Thap are famous for their warm hospitality."
      },
      {
        "word": "Specialty",
        "ipa": "/ˈspeʃ.əl.ti/",
        "meaning": "Đặc sản địa phương",
        "example": "Grilled snakehead fish is a local specialty worth trying."
      },
      {
        "word": "Orchard",
        "ipa": "/ˈɔː.tʃəd/",
        "meaning": "Vườn cây ăn trái",
        "example": "Visitors love cycling through green fruit orchards."
      },
      {
        "word": "Develop",
        "ipa": "/dɪˈvel.əp/",
        "meaning": "Phát triển",
        "example": "The town has developed new roads and eco-tourism sites."
      }
    ],
    "cloze": {
      "title": "Welcome to My Riverside Hometown",
      "text": "My hometown is a {{1}} area in the Mekong Delta where life moves at a gentle pace. Most visitors are impressed by the green fruit {{2}} and endless lotus ponds. Every market stall sells a famous local {{3}}, from fresh mango to lotus-seed desserts. What makes the town truly unforgettable is the {{4}} of the people, who always greet strangers with a smile. Over the past five years, the city has continued to {{5}} better roads and cleaner parks while still keeping its {{6}} charm.",
      "blanks": [
        {
          "id": 1,
          "answer": "peaceful",
          "exp": "Tính từ 'peaceful' bổ nghĩa cho 'area'."
        },
        {
          "id": 2,
          "answer": "orchards",
          "exp": "'fruit orchards' = những vườn cây ăn trái."
        },
        {
          "id": 3,
          "answer": "specialty",
          "exp": "'local specialty' = đặc sản địa phương."
        },
        {
          "id": 4,
          "answer": "hospitality",
          "exp": "Danh từ 'hospitality' = lòng hiếu khách."
        },
        {
          "id": 5,
          "answer": "develop",
          "exp": "Sau 'continued to' dùng động từ nguyên mẫu 'develop'."
        },
        {
          "id": 6,
          "answer": "traditional",
          "exp": "'traditional charm' = nét duyên truyền thống."
        }
      ],
      "bank": [
        "peaceful",
        "orchards",
        "specialty",
        "hospitality",
        "develop",
        "traditional"
      ]
    },
    "errorId": [
      {
        "sentence": "My hometown (A) are (B) famous for its (C) lotus ponds and (D) friendly people.",
        "options": [
          "A. are",
          "B. famous",
          "C. its",
          "D. friendly"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "'My hometown' số ít → 'is'."
      },
      {
        "sentence": "Many tourists (A) loves (B) visiting the (C) fruit orchards (D) in summer.",
        "options": [
          "A. loves",
          "B. visiting",
          "C. fruit orchards",
          "D. in"
        ],
        "ans": 0,
        "fix": "love",
        "exp": "'Many tourists' số nhiều → 'love'."
      },
      {
        "sentence": "The air (A) in the countryside (B) is much (C) cleaner then (D) in the big city.",
        "options": [
          "A. in",
          "B. is",
          "C. cleaner then",
          "D. big city"
        ],
        "ans": 2,
        "fix": "cleaner than",
        "exp": "So sánh hơn dùng 'than', không dùng 'then'."
      },
      {
        "sentence": "We (A) has lived (B) near the river (C) for more than (D) twenty years.",
        "options": [
          "A. has lived",
          "B. near",
          "C. for",
          "D. twenty years"
        ],
        "ans": 0,
        "fix": "have lived",
        "exp": "'We' đi với 'have lived'."
      },
      {
        "sentence": "There (A) are a (B) peaceful night market (C) next to the (D) central bridge.",
        "options": [
          "A. are",
          "B. peaceful",
          "C. next to",
          "D. central"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "Danh từ số ít 'a peaceful night market' → 'is'."
      },
      {
        "sentence": "People here (A) is always (B) welcoming (C) to new (D) visitors.",
        "options": [
          "A. is always",
          "B. welcoming",
          "C. to",
          "D. visitors"
        ],
        "ans": 0,
        "fix": "are always",
        "exp": "'People' là danh từ số nhiều → 'are'."
      },
      {
        "sentence": "She (A) prefers (B) living in a quiet town (C) to stay in a (D) noisy capital.",
        "options": [
          "A. prefers",
          "B. living",
          "C. to stay",
          "D. noisy"
        ],
        "ans": 2,
        "fix": "to staying",
        "exp": "Cấu trúc 'prefer V-ing to V-ing'."
      },
      {
        "sentence": "New roads (A) make it (B) more easy (C) to travel between (D) districts.",
        "options": [
          "A. make",
          "B. more easy",
          "C. travel",
          "D. between"
        ],
        "ans": 1,
        "fix": "easier",
        "exp": "Tính từ ngắn 'easy' chuyển so sánh hơn là 'easier'."
      }
    ],
    "listen3": {
      "title": "Hometown Heritage Tour Inquiry",
      "instruction": "Nghe thông tin tour tham quan địa phương và điền vào chỗ trống.",
      "script": "Guide: Hello, Mekong Welcome Desk. How can I assist you? Tourist: I’m visiting Cao Lanh for one day and want a short tour of the town. Guide: Our Eco & Culture Tour starts at 8:00 a.m. in front of the Central Square. First, we cycle to a local orchard, then visit a lotus pond and try grilled fish for lunch. Tourist: How long is the tour? Guide: About 5 hours, ending at 1:00 p.m. The price is 250,000 dong per person, and bikes are included. Tourist: Sounds lovely! Please book 2 seats under the name Linh.",
      "formTitle": "LOCAL ECO & CULTURE TOUR — SUMMARY",
      "fields": [
        {
          "label": "Meeting point:",
          "before": "Central ",
          "after": "",
          "ans": [
            "square"
          ],
          "displayAns": "Square"
        },
        {
          "label": "Start time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "8:00",
            "8",
            "eight"
          ],
          "displayAns": "8:00"
        },
        {
          "label": "Duration:",
          "before": "",
          "after": " hours",
          "ans": [
            "5",
            "five"
          ],
          "displayAns": "5"
        },
        {
          "label": "Included item:",
          "before": "",
          "after": " for cycling",
          "ans": [
            "bikes",
            "bike",
            "bicycles"
          ],
          "displayAns": "bikes"
        },
        {
          "label": "Guest name:",
          "before": "",
          "after": " (2 seats)",
          "ans": [
            "linh"
          ],
          "displayAns": "Linh"
        }
      ]
    },
    "read3": {
      "title": "Local Weekend Night Market Notice",
      "docType": "ANNOUNCEMENT",
      "docHeader": "RIVERSIDE NIGHT MARKET — OPEN EVERY WEEKEND",
      "docBody": [
        "Opening Hours: Friday to Sunday, 5:30 p.m. – 10:30 p.m.",
        "Location: Tran Hung Dao Walking Street, beside the Lotus Bridge.",
        "Highlights: Local specialties, handmade lotus crafts, and live folk music starting at 7:00 p.m.",
        "Parking: Free motorbike parking is available at the North Gate. Please use designated trash bins."
      ],
      "docFooter": "No plastic bags inside the food zone — eco bags cost 5,000 VND.",
      "questions": [
        {
          "q": "Which days is the night market open?",
          "options": [
            "Friday to Sunday",
            "Monday to Friday",
            "Every day",
            "Saturday only"
          ],
          "ans": 0,
          "kw": "Friday to Sunday"
        },
        {
          "q": "When does the live folk music begin?",
          "options": [
            "7:00 p.m.",
            "5:30 p.m.",
            "10:30 p.m.",
            "6:00 p.m."
          ],
          "ans": 0,
          "kw": "live folk music starting at 7:00 p.m."
        },
        {
          "q": "Where is free motorbike parking located?",
          "options": [
            "North Gate",
            "Lotus Bridge",
            "Food zone",
            "Central Square"
          ],
          "ans": 0,
          "kw": "available at the North Gate"
        },
        {
          "q": "How much is an eco bag inside the market?",
          "options": [
            "5,000 VND",
            "Free",
            "10,000 VND",
            "20,000 VND"
          ],
          "ans": 0,
          "kw": "eco bags cost 5,000 VND"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "About Your Hometown",
          "questions": [
            {
              "q": "What is your hometown best known for?",
              "tip": "Nhắc đến cảnh đẹp, món ăn hoặc con người.",
              "sample": "My hometown is best known for its peaceful lotus ponds, green fruit orchards, and warm hospitality."
            },
            {
              "q": "Has your hometown changed much recently?",
              "tip": "Nêu 1–2 thay đổi tích cực.",
              "sample": "Yes, roads are wider now and there are more cozy cafés and parks for young people."
            }
          ]
        },
        {
          "subtopic": "Future Living",
          "questions": [
            {
              "q": "Would you like to live in your hometown in the future?",
              "tip": "Trả lời ngắn gọn kèm lý do.",
              "sample": "Yes, I’d love to settle down there because the cost of living is reasonable and the air is fresh."
            },
            {
              "q": "What local food should a tourist try first?",
              "tip": "Kể tên 1 món và miêu tả vị.",
              "sample": "Tourists should definitely try grilled snakehead fish wrapped in fresh herbs—it’s simple and delicious."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a place in your hometown that you like to visit.",
        "bullets": [
          "What the place is and where it is",
          "How often you go there",
          "What people usually do there",
          "Why you enjoy this place"
        ],
        "sample": "My favorite place in my hometown is the riverside park near the bridge. I walk there almost every evening with my friends. People come to jog, enjoy iced coffee, and watch the sunset. I love it because it feels peaceful and reminds me of why I’m proud of my hometown."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "My hometown / be / peaceful town / the Mekong Delta.",
        "sample": "My hometown is a peaceful town in the Mekong Delta.",
        "hint": "Thêm mạo từ 'a' và giới từ 'in'"
      },
      {
        "cues": "Locals / be / famous / warm hospitality.",
        "sample": "Locals are famous for their warm hospitality.",
        "hint": "be famous for + N"
      },
      {
        "cues": "Tourists / love / cycle / green fruit orchards.",
        "sample": "Tourists love cycling through green fruit orchards.",
        "hint": "love + V-ing + through"
      },
      {
        "cues": "Grilled fish / be / popular specialty / here.",
        "sample": "Grilled fish is a popular specialty here.",
        "hint": "Chủ ngữ số ít 'Grilled fish'"
      },
      {
        "cues": "New parks / make / city / cleaner / greener.",
        "sample": "New parks make the city cleaner and greener.",
        "hint": "make + O + adj"
      },
      {
        "cues": "I / always / miss / fresh air / my hometown.",
        "sample": "I always miss the fresh air in my hometown.",
        "hint": "Hiện tại đơn với 'miss'"
      }
    ]
  },
  "Shopping": {
    "extraVocab": [
      {
        "word": "Bargain",
        "ipa": "/ˈbɑː.ɡɪn/",
        "meaning": "Món hời / mặc cả",
        "example": "I found a great bargain on winter jackets at the outlet."
      },
      {
        "word": "Receipt",
        "ipa": "/rɪˈsiːt/",
        "meaning": "Hóa đơn mua hàng",
        "example": "Always keep your receipt in case you need a refund."
      },
      {
        "word": "Warranty",
        "ipa": "/ˈwɒr.ən.ti/",
        "meaning": "Bảo hành",
        "example": "This laptop comes with a two-year warranty."
      },
      {
        "word": "Compare",
        "ipa": "/kəmˈpeər/",
        "meaning": "So sánh",
        "example": "I usually compare prices online before buying electronics."
      },
      {
        "word": "Budget",
        "ipa": "/ˈbʌdʒ.ɪt/",
        "meaning": "Ngân sách",
        "example": "Making a shopping list helps me stick to my budget."
      }
    ],
    "cloze": {
      "title": "Smart Shopping Habits",
      "text": "Before buying anything expensive, smart shoppers always check their monthly {{1}} first. They also {{2}} prices across different stores to make sure they get a real {{3}}. When purchasing electronics, checking the {{4}} period is essential in case the product breaks. Finally, remember to save the printed {{5}} or digital invoice because most shops require it for an exchange or {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "budget",
          "exp": "'monthly budget' = ngân sách hằng tháng."
        },
        {
          "id": 2,
          "answer": "compare",
          "exp": "'compare prices' = so sánh giá."
        },
        {
          "id": 3,
          "answer": "bargain",
          "exp": "'a real bargain' = một món hời thật sự."
        },
        {
          "id": 4,
          "answer": "warranty",
          "exp": "'warranty period' = thời hạn bảo hành."
        },
        {
          "id": 5,
          "answer": "receipt",
          "exp": "'printed receipt' = hóa đơn giấy."
        },
        {
          "id": 6,
          "answer": "refund",
          "exp": "'exchange or refund' = đổi trả hoặc hoàn tiền."
        }
      ],
      "bank": [
        "budget",
        "compare",
        "bargain",
        "warranty",
        "receipt",
        "refund"
      ]
    },
    "errorId": [
      {
        "sentence": "How (A) many (B) money did you (C) spend on that (D) jacket?",
        "options": [
          "A. many",
          "B. money",
          "C. spend",
          "D. jacket"
        ],
        "ans": 0,
        "fix": "much",
        "exp": "'money' không đếm được nên dùng 'How much'."
      },
      {
        "sentence": "These shoes (A) is (B) too expensive (C) for my (D) budget.",
        "options": [
          "A. is",
          "B. too",
          "C. for",
          "D. budget"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "'These shoes' số nhiều → 'are'."
      },
      {
        "sentence": "Please (A) keeps your (B) receipt for (C) seven days after (D) purchase.",
        "options": [
          "A. keeps",
          "B. receipt",
          "C. seven days",
          "D. purchase"
        ],
        "ans": 0,
        "fix": "keep",
        "exp": "Câu mệnh lệnh dùng động từ nguyên mẫu 'keep'."
      },
      {
        "sentence": "I (A) prefer shopping (B) online (C) because it is (D) more cheap.",
        "options": [
          "A. prefer",
          "B. online",
          "C. because",
          "D. more cheap"
        ],
        "ans": 3,
        "fix": "cheaper",
        "exp": "Tính từ ngắn 'cheap' → 'cheaper'."
      },
      {
        "sentence": "She (A) bought a (B) nice red (C) dress (D) at sale yesterday.",
        "options": [
          "A. bought",
          "B. nice",
          "C. dress",
          "D. at sale"
        ],
        "ans": 3,
        "fix": "on sale",
        "exp": "Cụm đúng là 'on sale'."
      },
      {
        "sentence": "Could I (A) paying (B) by credit card (C) instead of (D) cash?",
        "options": [
          "A. paying",
          "B. by",
          "C. instead of",
          "D. cash"
        ],
        "ans": 0,
        "fix": "pay",
        "exp": "Sau động từ khuyết thiếu 'Could' dùng nguyên mẫu 'pay'."
      },
      {
        "sentence": "This shirt (A) doesn’t (B) fits me; do you (C) have a larger (D) size?",
        "options": [
          "A. doesn’t",
          "B. fits",
          "C. have",
          "D. larger"
        ],
        "ans": 1,
        "fix": "fit",
        "exp": "Sau 'doesn’t' dùng nguyên mẫu 'fit'."
      },
      {
        "sentence": "Online stores (A) often offer (B) free delivery (C) for orders (D) above 300,000 dong.",
        "options": [
          "A. often",
          "B. offer",
          "C. for",
          "D. above"
        ],
        "ans": 2,
        "fix": "on",
        "exp": "Dùng 'on orders above...' (chấp nhận trong văn cảnh thương mại)."
      }
    ],
    "listen3": {
      "title": "Customer Return Call",
      "instruction": "Nghe cuộc gọi đổi trả hàng và hoàn thiện phiếu hỗ trợ.",
      "script": "Agent: Customer Care, how can I help? Caller: Hi, I bought a wireless kettle yesterday with order number K-408, but it won’t heat up. Agent: I’m sorry about that. Could you confirm your name and purchase date? Caller: My name is An Nguyen, bought on March 12. Agent: Would you like an exchange or a full refund? Caller: An exchange please, and I can drop by the Central Branch at 3:00 p.m. tomorrow. Agent: Great, please bring the receipt and original box.",
      "formTitle": "STORE RETURN / EXCHANGE TICKET",
      "fields": [
        {
          "label": "Order number:",
          "before": "",
          "after": "",
          "ans": [
            "k-408",
            "k408"
          ],
          "displayAns": "K-408"
        },
        {
          "label": "Product:",
          "before": "Wireless ",
          "after": "",
          "ans": [
            "kettle"
          ],
          "displayAns": "kettle"
        },
        {
          "label": "Customer name:",
          "before": "An ",
          "after": "",
          "ans": [
            "nguyen"
          ],
          "displayAns": "Nguyen"
        },
        {
          "label": "Request type:",
          "before": "",
          "after": "",
          "ans": [
            "exchange"
          ],
          "displayAns": "exchange"
        },
        {
          "label": "Visit time:",
          "before": "",
          "after": " p.m. tomorrow",
          "ans": [
            "3:00",
            "3",
            "three"
          ],
          "displayAns": "3:00"
        }
      ]
    },
    "read3": {
      "title": "Weekend Flash Sale Poster",
      "docType": "ADVERTISEMENT",
      "docHeader": "SMARTTECH STORE — 48-HOUR SALE",
      "docBody": [
        "20% OFF all headphones and smartwatches this Saturday & Sunday only.",
        "Free delivery for orders over 500,000 VND within the city.",
        "Warranty: All electronics include a 12-month official warranty.",
        "Exchange Policy: Unused items may be exchanged within 7 days with the original receipt."
      ],
      "docFooter": "Visit us at 45 Le Loi Street or order at smarttech.vn.",
      "questions": [
        {
          "q": "Which items are discounted by 20%?",
          "options": [
            "Headphones and smartwatches",
            "Laptops only",
            "All store items",
            "Phone cases"
          ],
          "ans": 0,
          "kw": "20% OFF all headphones and smartwatches"
        },
        {
          "q": "How do customers qualify for free delivery?",
          "options": [
            "Spend over 500,000 VND",
            "Buy two smartwatches",
            "Join a membership",
            "Visit Le Loi Street"
          ],
          "ans": 0,
          "kw": "orders over 500,000 VND"
        },
        {
          "q": "How long is the warranty on electronics?",
          "options": [
            "12 months",
            "7 days",
            "48 hours",
            "2 years"
          ],
          "ans": 0,
          "kw": "12-month official warranty"
        },
        {
          "q": "What is required to exchange an unused item?",
          "options": [
            "The original receipt",
            "A membership card",
            "Online registration",
            "A phone call"
          ],
          "ans": 0,
          "kw": "with the original receipt"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Shopping Habits",
          "questions": [
            {
              "q": "Do you prefer shopping online or in physical stores?",
              "tip": "So sánh nhanh tiện lợi vs. thử trực tiếp.",
              "sample": "I prefer shopping in stores for clothes so I can check the size, while I buy books and gadgets online to compare prices."
            },
            {
              "q": "How do you avoid overspending?",
              "tip": "Nêu 1 mẹo quản lý ngân sách.",
              "sample": "I always make a list before shopping and wait 24 hours before buying anything expensive."
            }
          ]
        },
        {
          "subtopic": "Bargains & Quality",
          "questions": [
            {
              "q": "Do you usually wait for sales?",
              "tip": "Trả lời gắn với trải nghiệm thật.",
              "sample": "Yes, for electronics or shoes I often wait for big seasonal sales to get a better bargain."
            },
            {
              "q": "What matters more to you: price or quality?",
              "tip": "Đưa cân bằng hợp lý.",
              "sample": "Quality matters more for items I use every day because they last longer and save money over time."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a great bargain or useful thing you bought recently.",
        "bullets": [
          "What the item is and where you bought it",
          "How much it cost or what discount you got",
          "Why you decided to buy it",
          "How you feel about the purchase now"
        ],
        "sample": "Recently I bought a pair of running shoes during a weekend flash sale. They were originally quite pricey, but I got a 30% discount and a free pair of socks. I chose them because my old shoes were worn out and these felt very light. I’m really happy with them since I wear them every morning."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "I / always / compare / prices / before / buy.",
        "sample": "I always compare prices before buying.",
        "hint": "before + V-ing"
      },
      {
        "cues": "Keep / receipt / case / you / need / refund.",
        "sample": "Keep your receipt in case you need a refund.",
        "hint": "in case + mệnh đề"
      },
      {
        "cues": "This laptop / come with / two-year warranty.",
        "sample": "This laptop comes with a two-year warranty.",
        "hint": "comes with + a"
      },
      {
        "cues": "Shopping list / help / me / stick / budget.",
        "sample": "A shopping list helps me stick to my budget.",
        "hint": "stick to + budget"
      },
      {
        "cues": "Can / I / pay / credit card / here?",
        "sample": "Can I pay by credit card here?",
        "hint": "pay by credit card"
      },
      {
        "cues": "That store / offer / free delivery / weekend.",
        "sample": "That store offers free delivery on weekends.",
        "hint": "Chủ ngữ số ít 'offers'"
      }
    ]
  },
  "Sports": {
    "extraVocab": [
      {
        "word": "Stamina",
        "ipa": "/ˈstæm.ɪ.nə/",
        "meaning": "Sức bền",
        "example": "Swimming three times a week builds great stamina."
      },
      {
        "word": "Teamwork",
        "ipa": "/ˈtiːm.wɜːk/",
        "meaning": "Tinh thần đồng đội",
        "example": "Football teaches young players the value of teamwork."
      },
      {
        "word": "Warm up",
        "ipa": "/wɔːm ʌp/",
        "meaning": "Khởi động trước khi tập",
        "example": "Always warm up for ten minutes to prevent injury."
      },
      {
        "word": "Injury",
        "ipa": "/ˈɪn.dʒər.i/",
        "meaning": "Chấn thương",
        "example": "He missed the final match due to a knee injury."
      },
      {
        "word": "Tournament",
        "ipa": "/ˈtʊə.nə.mənt/",
        "meaning": "Giải đấu",
        "example": "Our university hosts a badminton tournament every autumn."
      }
    ],
    "cloze": {
      "title": "Staying Safe and Strong Through Sports",
      "text": "Playing sports regularly is one of the best ways to improve both health and mood. Before any match, athletes always {{1}} carefully so they can avoid a painful {{2}}. Sports like running and cycling help build strong {{3}}, while basketball and football teach valuable {{4}}. Every year, local clubs organize a friendly {{5}} where players from different schools can {{6}} and make new friends.",
      "blanks": [
        {
          "id": 1,
          "answer": "warm up",
          "exp": "'warm up' = khởi động trước khi tập/thi đấu."
        },
        {
          "id": 2,
          "answer": "injury",
          "exp": "'avoid a painful injury' = tránh chấn thương."
        },
        {
          "id": 3,
          "answer": "stamina",
          "exp": "'build strong stamina' = rèn sức bền."
        },
        {
          "id": 4,
          "answer": "teamwork",
          "exp": "'teach teamwork' = dạy tinh thần đồng đội."
        },
        {
          "id": 5,
          "answer": "tournament",
          "exp": "'friendly tournament' = giải đấu giao hữu."
        },
        {
          "id": 6,
          "answer": "compete",
          "exp": "'compete' = thi đấu."
        }
      ],
      "bank": [
        "warm up",
        "injury",
        "stamina",
        "teamwork",
        "tournament",
        "compete"
      ]
    },
    "errorId": [
      {
        "sentence": "He (A) plays (B) swimming (C) every Tuesday and (D) Thursday.",
        "options": [
          "A. plays",
          "B. swimming",
          "C. every",
          "D. Thursday"
        ],
        "ans": 0,
        "fix": "goes",
        "exp": "Với môn bơi dùng 'go swimming', không dùng 'play'."
      },
      {
        "sentence": "You (A) should always (B) warms up (C) before running (D) fast.",
        "options": [
          "A. should",
          "B. warms up",
          "C. before",
          "D. fast"
        ],
        "ans": 1,
        "fix": "warm up",
        "exp": "Sau 'should' dùng động từ nguyên mẫu 'warm up'."
      },
      {
        "sentence": "Badminton (A) are (B) one of the most (C) popular sports (D) in Vietnam.",
        "options": [
          "A. are",
          "B. one of",
          "C. most popular",
          "D. in"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "Tên môn thể thao 'Badminton' là số ít → 'is'."
      },
      {
        "sentence": "She (A) enjoys (B) to jog (C) in the park (D) at sunrise.",
        "options": [
          "A. enjoys",
          "B. to jog",
          "C. in",
          "D. at sunrise"
        ],
        "ans": 1,
        "fix": "jogging",
        "exp": "Sau 'enjoy' dùng V-ing ('jogging')."
      },
      {
        "sentence": "Our team (A) win (B) the school tournament (C) last (D) weekend.",
        "options": [
          "A. win",
          "B. the",
          "C. tournament",
          "D. last"
        ],
        "ans": 0,
        "fix": "won",
        "exp": "Có 'last weekend' nên chia Quá khứ đơn 'won'."
      },
      {
        "sentence": "He (A) didn’t played (B) because of a (C) minor ankle (D) injury.",
        "options": [
          "A. didn’t played",
          "B. because of",
          "C. minor",
          "D. injury"
        ],
        "ans": 0,
        "fix": "didn’t play",
        "exp": "Sau 'didn’t' dùng nguyên mẫu 'play'."
      },
      {
        "sentence": "Regular exercise (A) help (B) people sleep (C) better at (D) night.",
        "options": [
          "A. help",
          "B. people",
          "C. better",
          "D. at"
        ],
        "ans": 0,
        "fix": "helps",
        "exp": "'Regular exercise' là chủ ngữ số ít → 'helps'."
      },
      {
        "sentence": "They (A) practice (B) hard (C) for win (D) the championship.",
        "options": [
          "A. practice",
          "B. hard",
          "C. for win",
          "D. the"
        ],
        "ans": 2,
        "fix": "to win",
        "exp": "Chỉ mục đích dùng 'to + V' ('to win')."
      }
    ],
    "listen3": {
      "title": "Badminton Club Sign-up",
      "instruction": "Nghe thông tin đăng ký câu lạc bộ cầu lông và điền vào phiếu.",
      "script": "Coach: Hi, welcome to Victory Badminton Club! Student: Thanks, I’d like to register as a beginner member. My name is Khoi Le. Coach: Great. Beginner sessions are on Fridays from 5:30 p.m. to 7:00 p.m. at Court 4. Student: Do I need to bring my own racket? Coach: Yes, bring a racket and sports shoes with non-marking soles. Shuttlecocks are provided. The monthly fee is 200,000 dong.",
      "formTitle": "VICTORY BADMINTON CLUB — SIGN-UP",
      "fields": [
        {
          "label": "Member name:",
          "before": "Khoi ",
          "after": "",
          "ans": [
            "le"
          ],
          "displayAns": "Le"
        },
        {
          "label": "Class level:",
          "before": "",
          "after": "",
          "ans": [
            "beginner"
          ],
          "displayAns": "Beginner"
        },
        {
          "label": "Start time:",
          "before": "Fridays at ",
          "after": " p.m.",
          "ans": [
            "5:30",
            "5.30",
            "five thirty"
          ],
          "displayAns": "5:30"
        },
        {
          "label": "Location:",
          "before": "Court ",
          "after": "",
          "ans": [
            "4",
            "four"
          ],
          "displayAns": "4"
        },
        {
          "label": "Item to bring:",
          "before": "Own ",
          "after": " & shoes",
          "ans": [
            "racket"
          ],
          "displayAns": "racket"
        }
      ]
    },
    "read3": {
      "title": "Community Marathon Notice",
      "docType": "ADVERTISEMENT",
      "docHeader": "DONG THAP GREEN RUN — 5K & 10K",
      "docBody": [
        "Date: Sunday, November 8 | Flag-off: 6:00 a.m. at Lotus Square.",
        "Categories: 5K Fun Run (100,000 VND) and 10K Challenge (150,000 VND).",
        "Race Kit: Includes T-shirt, water bottle, and timing chip. Pick up at City Hall on November 7 (9:00 a.m. – 5:00 p.m.).",
        "Safety: Medical stations are placed every 2 kilometers along the route."
      ],
      "docFooter": "Free fruit and electrolyte drinks provided at the finish line.",
      "questions": [
        {
          "q": "Where does the race start?",
          "options": [
            "Lotus Square",
            "City Hall",
            "North Gate",
            "University Stadium"
          ],
          "ans": 0,
          "kw": "6:00 a.m. at Lotus Square"
        },
        {
          "q": "How much is the 10K Challenge registration?",
          "options": [
            "150,000 VND",
            "100,000 VND",
            "200,000 VND",
            "Free"
          ],
          "ans": 0,
          "kw": "10K Challenge (150,000 VND)"
        },
        {
          "q": "When can runners pick up their race kit?",
          "options": [
            "November 7",
            "November 8",
            "At 6:00 a.m.",
            "After the race"
          ],
          "ans": 0,
          "kw": "Pick up at City Hall on November 7"
        },
        {
          "q": "How often are medical stations placed?",
          "options": [
            "Every 2 km",
            "Every 5 km",
            "At the finish line only",
            "Every 10 km"
          ],
          "ans": 0,
          "kw": "every 2 kilometers"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Favorite Sports",
          "questions": [
            {
              "q": "What sport do you enjoy playing or watching?",
              "tip": "Chọn 1 môn và nêu cảm giác khi chơi.",
              "sample": "I enjoy playing badminton with my classmates twice a week because it’s fun and keeps me active."
            },
            {
              "q": "Do you prefer team sports or individual sports?",
              "tip": "Nêu lựa chọn + 1 ưu điểm.",
              "sample": "I prefer team sports because they teach teamwork and make exercising much more exciting."
            }
          ]
        },
        {
          "subtopic": "Health & Exercise",
          "questions": [
            {
              "q": "How often do you exercise?",
              "tip": "Nêu tần suất thật.",
              "sample": "I try to jog or stretch about four times a week, usually in the late afternoon."
            },
            {
              "q": "Should children learn swimming at school?",
              "tip": "Khẳng định + nêu lợi ích an toàn.",
              "sample": "Definitely yes. Swimming is both great exercise and an essential life skill for safety."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a sport or physical activity you would like to try.",
        "bullets": [
          "What the activity is",
          "Where you can do it",
          "What equipment or skills it needs",
          "Why you want to try it"
        ],
        "sample": "I’d love to try cycling along the countryside roads near my hometown. All I need is a reliable bike, a helmet, and comfortable shoes. I want to try it because it builds stamina while letting me enjoy fresh air and quiet scenery."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Always / warm up / ten minutes / prevent injury.",
        "sample": "Always warm up for ten minutes to prevent injury.",
        "hint": "Câu mệnh lệnh + to V chỉ mục đích"
      },
      {
        "cues": "Swimming / three times / week / build / stamina.",
        "sample": "Swimming three times a week builds stamina.",
        "hint": "Danh động từ làm chủ ngữ (số ít)"
      },
      {
        "cues": "Football / teach / players / value / teamwork.",
        "sample": "Football teaches players the value of teamwork.",
        "hint": "Chia động từ số ít 'teaches'"
      },
      {
        "cues": "He / miss / match / due to / knee injury.",
        "sample": "He missed the match due to a knee injury.",
        "hint": "Quá khứ đơn + due to + N"
      },
      {
        "cues": "Our school / hold / badminton tournament / autumn.",
        "sample": "Our school holds a badminton tournament every autumn.",
        "hint": "Hiện tại đơn"
      },
      {
        "cues": "I / prefer / jog / park / go / gym.",
        "sample": "I prefer jogging in the park to going to the gym.",
        "hint": "prefer V-ing to V-ing"
      }
    ]
  },
  "Music": {
    "extraVocab": [
      {
        "word": "Melody",
        "ipa": "/ˈmel.ə.di/",
        "meaning": "Giai điệu",
        "example": "That folk song has a gentle and unforgettable melody."
      },
      {
        "word": "Lyrics",
        "ipa": "/ˈlɪr.ɪks/",
        "meaning": "Lời bài hát",
        "example": "Reading English lyrics helps learners remember new idioms."
      },
      {
        "word": "Live concert",
        "ipa": "/laɪv ˈkɒn.sət/",
        "meaning": "Buổi hòa nhạc trực tiếp",
        "example": "Attending a live concert feels much more exciting than streaming."
      },
      {
        "word": "Instrument",
        "ipa": "/ˈɪn.strə.mənt/",
        "meaning": "Nhạc cụ",
        "example": "My cousin can play two musical instruments: piano and guitar."
      },
      {
        "word": "Playlist",
        "ipa": "/ˈpleɪ.lɪst/",
        "meaning": "Danh sách phát",
        "example": "I created a calm study playlist with instrumental music."
      }
    ],
    "cloze": {
      "title": "Why Music Matters Every Day",
      "text": "Almost everyone listens to music to relax or focus. A catchy {{1}} can lift your mood in seconds, while meaningful {{2}} often express emotions better than ordinary speech. Some students make a quiet {{3}} to listen to while reading or writing. Others enjoy learning a musical {{4}} such as the guitar or piano. Still, nothing compares to the energy of a {{5}} where fans sing along with their favorite {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "melody",
          "exp": "'catchy melody' = giai điệu bắt tai."
        },
        {
          "id": 2,
          "answer": "lyrics",
          "exp": "'meaningful lyrics' = lời bài hát ý nghĩa."
        },
        {
          "id": 3,
          "answer": "playlist",
          "exp": "'quiet playlist' = danh sách phát nhẹ nhàng."
        },
        {
          "id": 4,
          "answer": "instrument",
          "exp": "'musical instrument' = nhạc cụ."
        },
        {
          "id": 5,
          "answer": "live concert",
          "exp": "'live concert' = buổi diễn trực tiếp."
        },
        {
          "id": 6,
          "answer": "artists",
          "exp": "'favorite artists' = nghệ sĩ yêu thích."
        }
      ],
      "bank": [
        "melody",
        "lyrics",
        "playlist",
        "instrument",
        "live concert",
        "artists"
      ]
    },
    "errorId": [
      {
        "sentence": "She (A) listens (B) music every (C) morning on her (D) way to class.",
        "options": [
          "A. listens",
          "B. music",
          "C. every",
          "D. way"
        ],
        "ans": 0,
        "fix": "listens to",
        "exp": "'listen' phải đi với giới từ 'to' ('listen to music')."
      },
      {
        "sentence": "The lyrics (A) of this song (B) is (C) very easy to (D) remember.",
        "options": [
          "A. of",
          "B. is",
          "C. very",
          "D. remember"
        ],
        "ans": 1,
        "fix": "are",
        "exp": "'lyrics' luôn ở dạng số nhiều → 'are'."
      },
      {
        "sentence": "My brother (A) can plays (B) the guitar (C) very (D) well.",
        "options": [
          "A. can plays",
          "B. the guitar",
          "C. very",
          "D. well"
        ],
        "ans": 0,
        "fix": "can play",
        "exp": "Sau 'can' dùng động từ nguyên mẫu 'play'."
      },
      {
        "sentence": "I (A) prefer (B) acoustic songs (C) than loud (D) rock music.",
        "options": [
          "A. prefer",
          "B. acoustic",
          "C. than",
          "D. rock"
        ],
        "ans": 2,
        "fix": "to",
        "exp": "Cấu trúc đúng: 'prefer A to B'."
      },
      {
        "sentence": "He (A) went to a (B) live concert (C) at Friday (D) night.",
        "options": [
          "A. went",
          "B. live concert",
          "C. at",
          "D. night"
        ],
        "ans": 2,
        "fix": "on",
        "exp": "Trước thứ/buổi của thứ cụ thể dùng 'on Friday night'."
      },
      {
        "sentence": "This (A) relaxing (B) melody make (C) me feel (D) calm.",
        "options": [
          "A. relaxing",
          "B. make",
          "C. feel",
          "D. calm"
        ],
        "ans": 1,
        "fix": "makes",
        "exp": "Chủ ngữ số ít 'This relaxing melody' → 'makes'."
      },
      {
        "sentence": "Learning (A) a instrument (B) requires (C) patience and (D) daily practice.",
        "options": [
          "A. a instrument",
          "B. requires",
          "C. patience",
          "D. practice"
        ],
        "ans": 0,
        "fix": "an instrument",
        "exp": "'instrument' bắt đầu bằng nguyên âm nên dùng 'an'."
      },
      {
        "sentence": "They (A) haven’t (B) download (C) the new album (D) yet.",
        "options": [
          "A. haven’t",
          "B. download",
          "C. new album",
          "D. yet"
        ],
        "ans": 1,
        "fix": "downloaded",
        "exp": "Hiện tại hoàn thành: 'haven’t + V3/ed'."
      }
    ],
    "listen3": {
      "title": "Acoustic Music Night Ticket Booking",
      "instruction": "Nghe thông tin đặt vé đêm nhạc và điền chỗ trống.",
      "script": "Staff: Hello, Harmony Café box office. Caller: Hi, I’d like to reserve seats for the acoustic concert this Saturday. Staff: Sure! Doors open at 7:00 p.m., and the show starts at 7:30 p.m. Caller: How much are the tickets? Staff: Standard seats are 120,000 dong including one free drink. Caller: Great, please book 3 seats under the name Trang. Staff: Done! We’ll hold them near the stage until 7:15.",
      "formTitle": "HARMONY CAFÉ — CONCERT BOOKING",
      "fields": [
        {
          "label": "Show type:",
          "before": "",
          "after": " concert",
          "ans": [
            "acoustic"
          ],
          "displayAns": "Acoustic"
        },
        {
          "label": "Show starts:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "7:30",
            "7.30",
            "seven thirty"
          ],
          "displayAns": "7:30"
        },
        {
          "label": "Ticket price:",
          "before": "",
          "after": " VND",
          "ans": [
            "120,000",
            "120000"
          ],
          "displayAns": "120,000"
        },
        {
          "label": "Number of seats:",
          "before": "",
          "after": " seats",
          "ans": [
            "3",
            "three"
          ],
          "displayAns": "3"
        },
        {
          "label": "Booked under:",
          "before": "",
          "after": "",
          "ans": [
            "trang"
          ],
          "displayAns": "Trang"
        }
      ]
    },
    "read3": {
      "title": "Music Studio Class Schedule",
      "docType": "NOTICE",
      "docHeader": "MELODY STUDIO — BEGINNER GUITAR CLASSES",
      "docBody": [
        "Schedule: Every Monday & Wednesday, 6:00 p.m. – 7:30 p.m.",
        "Class Size: Maximum 8 students per group to ensure personal feedback.",
        "Materials: Free printed chord sheets included. Practice guitars can be borrowed during class.",
        "Tuition: 600,000 VND per month. Students get 10% off if registering with a friend."
      ],
      "docFooter": "Call 0277-555-019 or visit Room 202, Art Center.",
      "questions": [
        {
          "q": "How many students can join each guitar group?",
          "options": [
            "At most 8",
            "At most 10",
            "At most 12",
            "Unlimited"
          ],
          "ans": 0,
          "kw": "Maximum 8 students per group"
        },
        {
          "q": "What can students borrow during class?",
          "options": [
            "Practice guitars",
            "Pianos",
            "Microphones",
            "Headphones"
          ],
          "ans": 0,
          "kw": "Practice guitars can be borrowed"
        },
        {
          "q": "How can students receive a 10% discount?",
          "options": [
            "Register with a friend",
            "Pay annually",
            "Bring their own guitar",
            "Attend morning classes"
          ],
          "ans": 0,
          "kw": "if registering with a friend"
        },
        {
          "q": "When does each lesson end?",
          "options": [
            "7:30 p.m.",
            "6:00 p.m.",
            "7:00 p.m.",
            "8:00 p.m."
          ],
          "ans": 0,
          "kw": "6:00 p.m. – 7:30 p.m."
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Music Preferences",
          "questions": [
            {
              "q": "What kind of music do you usually listen to?",
              "tip": "Nêu thể loại + thời điểm hay nghe.",
              "sample": "I usually listen to pop and acoustic music while studying or commuting because they feel light and positive."
            },
            {
              "q": "Does music help you concentrate?",
              "tip": "Nêu rõ có/không lời.",
              "sample": "Instrumental music helps me focus well, but songs with lyrics sometimes distract me when I write."
            }
          ]
        },
        {
          "subtopic": "Instruments & Concerts",
          "questions": [
            {
              "q": "Have you ever learned to play an instrument?",
              "tip": "Chia sẻ trải nghiệm thật hoặc mong muốn.",
              "sample": "I learned a few basic chords on the guitar in high school, and I’d like to practice more seriously."
            },
            {
              "q": "Would you prefer a live concert or watching online?",
              "tip": "So sánh không khí và sự tiện lợi.",
              "sample": "I prefer live concerts for the atmosphere and energy, though streaming is much more convenient on weekdays."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a song or piece of music that you really like.",
        "bullets": [
          "What the song is and who performs it",
          "What kind of music it is",
          "When you first heard it",
          "Why it means something to you"
        ],
        "sample": "A song I really love is an acoustic ballad I first heard during my final year at university. It has a soft melody and encouraging lyrics about staying hopeful. Whenever I feel tired after work, playing it instantly helps me calm down and keep moving forward."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "That folk song / have / gentle / melody.",
        "sample": "That folk song has a gentle melody.",
        "hint": "Chủ ngữ số ít 'has'"
      },
      {
        "cues": "Reading / English lyrics / help / learn / vocabulary.",
        "sample": "Reading English lyrics helps learn vocabulary.",
        "hint": "Danh động từ số ít 'helps'"
      },
      {
        "cues": "I / create / study playlist / instrumental music.",
        "sample": "I created a study playlist with instrumental music.",
        "hint": "Quá khứ đơn + giới từ 'with'"
      },
      {
        "cues": "My cousin / can / play / piano / guitar.",
        "sample": "My cousin can play both the piano and the guitar.",
        "hint": "both... and... + the + nhạc cụ"
      },
      {
        "cues": "Live concert / feel / more exciting / streaming.",
        "sample": "A live concert feels more exciting than streaming.",
        "hint": "So sánh hơn với 'more... than'"
      },
      {
        "cues": "Music / always / help / me / relax / stress.",
        "sample": "Music always helps me relax after stress.",
        "hint": "help + O + V"
      }
    ]
  },
  "Education": {
    "extraVocab": [
      {
        "word": "Scholarship",
        "ipa": "/ˈskɒl.ə.ʃɪp/",
        "meaning": "Học bổng",
        "example": "She earned a full scholarship thanks to her strong grades."
      },
      {
        "word": "Curriculum",
        "ipa": "/kəˈrɪk.jə.ləm/",
        "meaning": "Chương trình giảng dạy",
        "example": "The new curriculum emphasizes practical communication skills."
      },
      {
        "word": "Deadline",
        "ipa": "/ˈded.laɪn/",
        "meaning": "Hạn chót nộp bài",
        "example": "Students must submit their group essays before Friday’s deadline."
      },
      {
        "word": "Feedback",
        "ipa": "/ˈfiːd.bæk/",
        "meaning": "Nhận xét, phản hồi",
        "example": "Constructive feedback from lecturers helps learners improve quickly."
      },
      {
        "word": "Lifelong",
        "ipa": "/ˈlaɪf.lɒŋ/",
        "meaning": "Suốt đời",
        "example": "Digital literacy is essential for lifelong learning."
      }
    ],
    "cloze": {
      "title": "Modern Learning Habits",
      "text": "Good education is not only about memorizing facts for exams. Today’s updated {{1}} encourages critical thinking and teamwork. Students who manage time well rarely miss an assignment {{2}}, and they actively ask lecturers for {{3}} to improve their work. Many hardworking learners also apply for a {{4}} to reduce tuition costs. Most importantly, curiosity turns school into the start of {{5}} learning that helps people {{6}} in any career.",
      "blanks": [
        {
          "id": 1,
          "answer": "curriculum",
          "exp": "'updated curriculum' = chương trình học cập nhật."
        },
        {
          "id": 2,
          "answer": "deadline",
          "exp": "'assignment deadline' = hạn chót nộp bài."
        },
        {
          "id": 3,
          "answer": "feedback",
          "exp": "'ask lecturers for feedback' = xin góp ý phản hồi."
        },
        {
          "id": 4,
          "answer": "scholarship",
          "exp": "'apply for a scholarship' = nộp đơn xin học bổng."
        },
        {
          "id": 5,
          "answer": "lifelong",
          "exp": "'lifelong learning' = học tập suốt đời."
        },
        {
          "id": 6,
          "answer": "succeed",
          "exp": "'helps people succeed' = giúp thành công."
        }
      ],
      "bank": [
        "curriculum",
        "deadline",
        "feedback",
        "scholarship",
        "lifelong",
        "succeed"
      ]
    },
    "errorId": [
      {
        "sentence": "She (A) worked hard (B) to get a (C) scholarship (D) on university.",
        "options": [
          "A. worked",
          "B. to get",
          "C. scholarship",
          "D. on university"
        ],
        "ans": 3,
        "fix": "at university",
        "exp": "Cụm chuẩn là 'at university'."
      },
      {
        "sentence": "Students (A) must submits (B) their essays (C) before the Friday (D) deadline.",
        "options": [
          "A. must submits",
          "B. essays",
          "C. before",
          "D. deadline"
        ],
        "ans": 0,
        "fix": "must submit",
        "exp": "Sau 'must' dùng động từ nguyên mẫu 'submit'."
      },
      {
        "sentence": "The teacher (A) gave us (B) many helpful (C) feedbacks on our (D) presentation.",
        "options": [
          "A. gave",
          "B. many",
          "C. feedbacks",
          "D. presentation"
        ],
        "ans": 2,
        "fix": "feedback",
        "exp": "'feedback' không đếm được (dùng 'much helpful feedback')."
      },
      {
        "sentence": "Online courses (A) allows (B) learners to study (C) at their own (D) pace.",
        "options": [
          "A. allows",
          "B. learners",
          "C. to study",
          "D. pace"
        ],
        "ans": 0,
        "fix": "allow",
        "exp": "'Online courses' số nhiều → 'allow'."
      },
      {
        "sentence": "He (A) is interested (B) on (C) studying foreign (D) languages.",
        "options": [
          "A. is",
          "B. on",
          "C. studying",
          "D. foreign"
        ],
        "ans": 1,
        "fix": "in",
        "exp": "Cụm cố định: 'interested in + V-ing'."
      },
      {
        "sentence": "If you (A) revise regularly, (B) you (C) passed the exam (D) easily.",
        "options": [
          "A. revise",
          "B. you",
          "C. passed",
          "D. easily"
        ],
        "ans": 2,
        "fix": "will pass",
        "exp": "Câu điều kiện loại 1: If + Hiện tại đơn, S + will + V."
      },
      {
        "sentence": "Our library (A) has (B) less (C) quiet seats during (D) exam week.",
        "options": [
          "A. has",
          "B. less",
          "C. quiet seats",
          "D. exam week"
        ],
        "ans": 1,
        "fix": "fewer",
        "exp": "'seats' đếm được số nhiều nên dùng 'fewer'."
      },
      {
        "sentence": "Group work (A) help (B) students share (C) ideas more (D) confidently.",
        "options": [
          "A. help",
          "B. share",
          "C. ideas",
          "D. confidently"
        ],
        "ans": 0,
        "fix": "helps",
        "exp": "'Group work' số ít → 'helps'."
      }
    ],
    "listen3": {
      "title": "Academic Library Workshop Booking",
      "instruction": "Nghe thông tin đăng ký hội thảo kỹ năng học tập và điền chỗ trống.",
      "script": "Librarian: Good afternoon, Central Library Desk. Student: Hi, I’d like to sign up for the Academic Writing Workshop. Librarian: That’s on Wednesday from 2:00 p.m. to 4:00 p.m. in Seminar Room B. May I have your name and student ID? Student: My name is Vy Pham, ID number 24015. Librarian: Thank you! Please bring your laptop and one draft paragraph to practice.",
      "formTitle": "LIBRARY WORKSHOP — REGISTRATION",
      "fields": [
        {
          "label": "Workshop:",
          "before": "Academic ",
          "after": "",
          "ans": [
            "writing"
          ],
          "displayAns": "Writing"
        },
        {
          "label": "Day:",
          "before": "",
          "after": ", 2:00–4:00 p.m.",
          "ans": [
            "wednesday"
          ],
          "displayAns": "Wednesday"
        },
        {
          "label": "Room:",
          "before": "Seminar Room ",
          "after": "",
          "ans": [
            "b"
          ],
          "displayAns": "B"
        },
        {
          "label": "Student ID:",
          "before": "",
          "after": "",
          "ans": [
            "24015"
          ],
          "displayAns": "24015"
        },
        {
          "label": "Item to bring:",
          "before": "Laptop and draft ",
          "after": "",
          "ans": [
            "paragraph"
          ],
          "displayAns": "paragraph"
        }
      ]
    },
    "read3": {
      "title": "Scholarship Application Notice",
      "docType": "NOTICE",
      "docHeader": "OFFICE OF STUDENT AFFAIRS — MERIT SCHOLARSHIP",
      "docBody": [
        "Eligibility: Full-time students with a GPA of 3.4 or higher and active community service.",
        "Required Documents: Official transcript, one recommendation letter, and a 300-word personal statement.",
        "Submission Deadline: October 25 at 5:00 p.m. (PDF format via the student portal).",
        "Award: 5,000,000 VND per semester for successful applicants."
      ],
      "docFooter": "Results will be announced on November 15.",
      "questions": [
        {
          "q": "What is the minimum GPA required?",
          "options": [
            "3.4",
            "3.0",
            "3.8",
            "2.5"
          ],
          "ans": 0,
          "kw": "GPA of 3.4 or higher"
        },
        {
          "q": "How long should the personal statement be?",
          "options": [
            "300 words",
            "500 words",
            "100 words",
            "1,000 words"
          ],
          "ans": 0,
          "kw": "300-word personal statement"
        },
        {
          "q": "How should applicants submit their documents?",
          "options": [
            "PDF via the student portal",
            "Printed copy at the library",
            "By post",
            "By text message"
          ],
          "ans": 0,
          "kw": "PDF format via the student portal"
        },
        {
          "q": "When will results be announced?",
          "options": [
            "November 15",
            "October 25",
            "December 1",
            "October 30"
          ],
          "ans": 0,
          "kw": "announced on November 15"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Learning Style",
          "questions": [
            {
              "q": "Do you prefer studying alone or in a group?",
              "tip": "Nêu lợi thế phù hợp với bạn.",
              "sample": "I prefer studying alone for reading and memorizing, then discussing with friends before exams to check my understanding."
            },
            {
              "q": "What helps you stay focused when studying?",
              "tip": "Nêu 1 thói quen thực tế.",
              "sample": "Keeping my phone in another room and studying in 25-minute blocks really helps me stay focused."
            }
          ]
        },
        {
          "subtopic": "Teachers & Subjects",
          "questions": [
            {
              "q": "What quality makes a good teacher?",
              "tip": "Chọn 1–2 tính cách + ví dụ ngắn.",
              "sample": "A good teacher is patient and gives clear feedback so students know exactly how to improve."
            },
            {
              "q": "Why is lifelong learning important today?",
              "tip": "Liên hệ công nghệ/công việc thay đổi.",
              "sample": "Because technology and jobs change quickly, learning new skills keeps us confident and adaptable."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a useful skill or subject you learned at school or university.",
        "bullets": [
          "What it was",
          "Who taught you or how you learned it",
          "What made it challenging at first",
          "How it helps you now"
        ],
        "sample": "A very useful skill I learned at university is giving clear presentations. At first I felt nervous speaking in front of classmates, but my lecturer gave encouraging feedback and practical templates. Now I feel much more confident explaining ideas in both classes and meetings."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "She / earn / scholarship / strong grades.",
        "sample": "She earned a scholarship thanks to her strong grades.",
        "hint": "Quá khứ đơn + thanks to"
      },
      {
        "cues": "Students / must / submit / essay / before deadline.",
        "sample": "Students must submit their essays before the deadline.",
        "hint": "must + V nguyên mẫu"
      },
      {
        "cues": "Teacher’s feedback / help / learners / improve / fast.",
        "sample": "A teacher’s feedback helps learners improve fast.",
        "hint": "Chủ ngữ số ít 'helps'"
      },
      {
        "cues": "New curriculum / emphasize / practical / skills.",
        "sample": "The new curriculum emphasizes practical skills.",
        "hint": "Hiện tại đơn số ít"
      },
      {
        "cues": "I / plan / revise / notes / tonight.",
        "sample": "I plan to revise my notes tonight.",
        "hint": "plan + to V"
      },
      {
        "cues": "Lifelong learning / be / essential / career growth.",
        "sample": "Lifelong learning is essential for career growth.",
        "hint": "essential for + N"
      }
    ]
  },
  "Work": {
    "extraVocab": [
      {
        "word": "Colleague",
        "ipa": "/ˈkɒl.iːɡ/",
        "meaning": "Đồng nghiệp",
        "example": "Good communication with colleagues makes projects run smoothly."
      },
      {
        "word": "Promote",
        "ipa": "/prəˈməʊt/",
        "meaning": "Thăng chức",
        "example": "After two successful years, he was promoted to team leader."
      },
      {
        "word": "Remote work",
        "ipa": "/rɪˈməʊt wɜːk/",
        "meaning": "Làm việc từ xa",
        "example": "Remote work saves commuting time and offers flexible hours."
      },
      {
        "word": "Salary",
        "ipa": "/ˈsæl.ər.i/",
        "meaning": "Tiền lương",
        "example": "A fair salary motivates employees to stay long-term."
      },
      {
        "word": "Meeting",
        "ipa": "/ˈmiː.tɪŋ/",
        "meaning": "Cuộc họp",
        "example": "Keep the Monday meeting short and focused on key goals."
      }
    ],
    "cloze": {
      "title": "Building a Productive Workplace",
      "text": "Today’s professionals value both career growth and a healthy balance. Working closely with each {{1}} builds trust and speeds up problem-solving. Some companies offer hybrid schedules that combine office days with {{2}}, which cuts down daily travel. Employees who consistently deliver strong results may be {{3}} to higher roles with a better {{4}}. Still, even a short weekly {{5}} helps the team stay aligned on {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "colleague",
          "exp": "'each colleague' = mỗi đồng nghiệp (số ít)."
        },
        {
          "id": 2,
          "answer": "remote work",
          "exp": "'remote work' = làm việc từ xa."
        },
        {
          "id": 3,
          "answer": "promoted",
          "exp": "Bị động: 'be promoted to' = được thăng chức."
        },
        {
          "id": 4,
          "answer": "salary",
          "exp": "'a better salary' = mức lương tốt hơn."
        },
        {
          "id": 5,
          "answer": "meeting",
          "exp": "'weekly meeting' = cuộc họp hằng tuần."
        },
        {
          "id": 6,
          "answer": "priorities",
          "exp": "'aligned on priorities' = thống nhất các ưu tiên."
        }
      ],
      "bank": [
        "colleague",
        "remote work",
        "promoted",
        "salary",
        "meeting",
        "priorities"
      ]
    },
    "errorId": [
      {
        "sentence": "She (A) has worked (B) at this company (C) since (D) three years.",
        "options": [
          "A. has worked",
          "B. at",
          "C. since",
          "D. three years"
        ],
        "ans": 2,
        "fix": "for",
        "exp": "Trước khoảng thời gian 'three years' dùng 'for', không dùng 'since'."
      },
      {
        "sentence": "Remote work (A) save (B) a lot of (C) commuting time (D) every week.",
        "options": [
          "A. save",
          "B. a lot of",
          "C. commuting",
          "D. every"
        ],
        "ans": 0,
        "fix": "saves",
        "exp": "'Remote work' số ít → 'saves'."
      },
      {
        "sentence": "He (A) was promote (B) to project manager (C) last (D) month.",
        "options": [
          "A. was promote",
          "B. to",
          "C. manager",
          "D. last"
        ],
        "ans": 0,
        "fix": "was promoted",
        "exp": "Cấu trúc bị động: 'was + V3/ed'."
      },
      {
        "sentence": "Could (A) you sending (B) me the updated (C) report before (D) noon?",
        "options": [
          "A. sending",
          "B. me",
          "C. updated",
          "D. before"
        ],
        "ans": 0,
        "fix": "send",
        "exp": "Sau 'Could you' dùng nguyên mẫu 'send'."
      },
      {
        "sentence": "My colleagues (A) is (B) always supportive (C) during busy (D) deadlines.",
        "options": [
          "A. is",
          "B. always",
          "C. supportive",
          "D. during"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "'My colleagues' số nhiều → 'are'."
      },
      {
        "sentence": "They (A) decided (B) postponing (C) the client meeting (D) until Thursday.",
        "options": [
          "A. decided",
          "B. postponing",
          "C. client",
          "D. until"
        ],
        "ans": 1,
        "fix": "to postpone",
        "exp": "Cấu trúc 'decide + to V'."
      },
      {
        "sentence": "I (A) look forward to (B) hear (C) from your team (D) soon.",
        "options": [
          "A. look forward to",
          "B. hear",
          "C. from",
          "D. soon"
        ],
        "ans": 1,
        "fix": "hearing",
        "exp": "Sau 'look forward to' dùng V-ing ('hearing')."
      },
      {
        "sentence": "Good teamwork (A) lead (B) to better (C) results for (D) everyone.",
        "options": [
          "A. lead",
          "B. to",
          "C. better",
          "D. everyone"
        ],
        "ans": 0,
        "fix": "leads",
        "exp": "'Good teamwork' số ít → 'leads'."
      }
    ],
    "listen3": {
      "title": "Job Interview Confirmation Call",
      "instruction": "Nghe cuộc gọi xác nhận phỏng vấn và điền thông tin còn thiếu.",
      "script": "HR: Good morning, this is Ms. Hanh from Mekong Digital. I’m calling to confirm your interview for the Marketing Assistant role. Applicant: Yes, good morning! HR: It is scheduled for Tuesday at 9:30 a.m. at Floor 5, Pearl Tower. Please bring two printed copies of your CV and ask for Mr. Khoa at reception. Applicant: Got it, thank you very much!",
      "formTitle": "INTERVIEW CONFIRMATION SHEET",
      "fields": [
        {
          "label": "Position:",
          "before": "Marketing ",
          "after": "",
          "ans": [
            "assistant"
          ],
          "displayAns": "Assistant"
        },
        {
          "label": "Day:",
          "before": "",
          "after": "",
          "ans": [
            "tuesday"
          ],
          "displayAns": "Tuesday"
        },
        {
          "label": "Time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "9:30",
            "9.30",
            "nine thirty"
          ],
          "displayAns": "9:30"
        },
        {
          "label": "Location:",
          "before": "Floor ",
          "after": ", Pearl Tower",
          "ans": [
            "5",
            "five"
          ],
          "displayAns": "5"
        },
        {
          "label": "Bring:",
          "before": "2 copies of ",
          "after": "",
          "ans": [
            "cv",
            "resume"
          ],
          "displayAns": "CV"
        }
      ]
    },
    "read3": {
      "title": "Company Internal Memo",
      "docType": "MEMO",
      "docHeader": "INTERNAL MEMO — HYBRID WORK SCHEDULE",
      "docBody": [
        "To: All Full-Time Staff | From: Human Resources",
        "Effective next month, employees may work remotely on Wednesdays and Fridays with manager approval.",
        "Core Hours: All staff must be reachable online between 9:00 a.m. and 3:30 p.m.",
        "Please submit your weekly schedule form every Monday before 11:00 a.m."
      ],
      "docFooter": "Questions? Contact HR at hr@company.vn.",
      "questions": [
        {
          "q": "Which days are allowed for remote work?",
          "options": [
            "Wednesdays and Fridays",
            "Mondays and Tuesdays",
            "Thursdays only",
            "Every day"
          ],
          "ans": 0,
          "kw": "Wednesdays and Fridays"
        },
        {
          "q": "What is required before working remotely?",
          "options": [
            "Manager approval",
            "A doctor’s note",
            "Extra equipment",
            "New contract"
          ],
          "ans": 0,
          "kw": "with manager approval"
        },
        {
          "q": "During which hours must staff be reachable online?",
          "options": [
            "9:00 a.m. – 3:30 p.m.",
            "8:00 a.m. – 5:00 p.m.",
            "11:00 a.m. – 6:00 p.m.",
            "Anytime"
          ],
          "ans": 0,
          "kw": "between 9:00 a.m. and 3:30 p.m."
        },
        {
          "q": "When is the weekly schedule form due?",
          "options": [
            "Monday before 11:00 a.m.",
            "Friday afternoon",
            "Wednesday morning",
            "Sunday evening"
          ],
          "ans": 0,
          "kw": "every Monday before 11:00 a.m."
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Your Ideal Workplace",
          "questions": [
            {
              "q": "What do you value most in a job?",
              "tip": "Chọn 1–2 yếu tố: môi trường, học hỏi, thu nhập.",
              "sample": "I value a supportive team and opportunities to learn new skills, along with a fair salary."
            },
            {
              "q": "Would you like to work remotely?",
              "tip": "Đưa ưu và nhược ngắn.",
              "sample": "I’d enjoy hybrid work—remote days save commuting time, while office days keep teamwork strong."
            }
          ]
        },
        {
          "subtopic": "Workplace Skills",
          "questions": [
            {
              "q": "How do you manage tight deadlines?",
              "tip": "Nêu quy trình 2 bước.",
              "sample": "I break big projects into smaller tasks and finish the most urgent items early in the day."
            },
            {
              "q": "Is communication important with colleagues?",
              "tip": "Giải thích ngắn hậu quả nếu thiếu.",
              "sample": "Yes, clear communication prevents misunderstandings and keeps everyone moving toward the same goal."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a job or career you would like to have in the future.",
        "bullets": [
          "What the job is",
          "What skills or education it requires",
          "What daily tasks you would do",
          "Why it suits your personality"
        ],
        "sample": "I’d like to work in an educational role where I can design useful digital learning materials and support students. It requires patience, clear communication, and strong technology skills. It suits me because I enjoy solving problems and seeing others grow."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Clear communication / make / projects / run smoothly.",
        "sample": "Clear communication makes projects run smoothly.",
        "hint": "make + O + V"
      },
      {
        "cues": "He / be / promoted / team leader / last year.",
        "sample": "He was promoted to team leader last year.",
        "hint": "Bị động quá khứ đơn"
      },
      {
        "cues": "Remote work / save / lot of / commuting time.",
        "sample": "Remote work saves a lot of commuting time.",
        "hint": "Chủ ngữ số ít 'saves'"
      },
      {
        "cues": "Please / send / report / before / 5:00 p.m.",
        "sample": "Please send the report before 5:00 p.m.",
        "hint": "Câu yêu cầu lịch sự"
      },
      {
        "cues": "Fair salary / motivate / employees / work well.",
        "sample": "A fair salary motivates employees to work well.",
        "hint": "motivate + O + to V"
      },
      {
        "cues": "We / hold / short meeting / every Monday morning.",
        "sample": "We hold a short meeting every Monday morning.",
        "hint": "Hiện tại đơn"
      }
    ]
  },
  "Entertainment": {
    "extraVocab": [
      {
        "word": "Documentary",
        "ipa": "/ˌdɒk.jəˈmen.tər.i/",
        "meaning": "Phim tài liệu",
        "example": "I watched a fascinating documentary about ocean life."
      },
      {
        "word": "Streaming",
        "ipa": "/ˈstriː.mɪŋ/",
        "meaning": "Xem/phát trực tuyến",
        "example": "Streaming platforms let viewers watch shows on demand."
      },
      {
        "word": "Soundtrack",
        "ipa": "/ˈsaʊnd.træk/",
        "meaning": "Nhạc phim",
        "example": "The movie’s soundtrack made every emotional scene memorable."
      },
      {
        "word": "Plot",
        "ipa": "/plɒt/",
        "meaning": "Cốt truyện",
        "example": "That thriller kept me guessing because of its clever plot."
      },
      {
        "word": "Review",
        "ipa": "/rɪˈvjuː/",
        "meaning": "Bài đánh giá",
        "example": "I always read short reviews before buying cinema tickets."
      }
    ],
    "cloze": {
      "title": "How People Enjoy Movies Today",
      "text": "Entertainment options have expanded rapidly thanks to {{1}} services that work on phones and TVs. While some viewers love action films, others prefer a thoughtful {{2}} about history or nature. Before picking a movie, many people check an online {{3}} to see if the {{4}} is worth two hours. And in the theater, great visuals paired with a moving {{5}} create a memorable {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "streaming",
          "exp": "'streaming services' = dịch vụ phát trực tuyến."
        },
        {
          "id": 2,
          "answer": "documentary",
          "exp": "'a thoughtful documentary' = phim tài liệu sâu sắc."
        },
        {
          "id": 3,
          "answer": "review",
          "exp": "'an online review' = bài đánh giá trực tuyến."
        },
        {
          "id": 4,
          "answer": "plot",
          "exp": "'the plot' = cốt truyện."
        },
        {
          "id": 5,
          "answer": "soundtrack",
          "exp": "'a moving soundtrack' = nhạc phim cảm động."
        },
        {
          "id": 6,
          "answer": "experience",
          "exp": "'memorable experience' = trải nghiệm đáng nhớ."
        }
      ],
      "bank": [
        "streaming",
        "documentary",
        "review",
        "plot",
        "soundtrack",
        "experience"
      ]
    },
    "errorId": [
      {
        "sentence": "I (A) really enjoyed (B) that movie (C) because the plot (D) were exciting.",
        "options": [
          "A. really",
          "B. that",
          "C. because",
          "D. were"
        ],
        "ans": 3,
        "fix": "was",
        "exp": "'the plot' số ít nên dùng 'was'."
      },
      {
        "sentence": "Watching (A) documentaries (B) help (C) me learn about (D) the world.",
        "options": [
          "A. documentaries",
          "B. help",
          "C. learn",
          "D. world"
        ],
        "ans": 1,
        "fix": "helps",
        "exp": "Danh động từ 'Watching documentaries' là số ít → 'helps'."
      },
      {
        "sentence": "She (A) prefers (B) comedies (C) because they make her (D) to laugh.",
        "options": [
          "A. prefers",
          "B. comedies",
          "C. make",
          "D. to laugh"
        ],
        "ans": 3,
        "fix": "laugh",
        "exp": "Cấu trúc 'make + O + V nguyên mẫu'."
      },
      {
        "sentence": "We (A) are going (B) to the cinema (C) at Saturday (D) afternoon.",
        "options": [
          "A. are going",
          "B. to",
          "C. cinema",
          "D. at Saturday"
        ],
        "ans": 3,
        "fix": "on Saturday",
        "exp": "Trước thứ dùng giới từ 'on'."
      },
      {
        "sentence": "The film (A) was so (B) bored (C) that I fell (D) asleep.",
        "options": [
          "A. was",
          "B. bored",
          "C. fell",
          "D. asleep"
        ],
        "ans": 1,
        "fix": "boring",
        "exp": "Miêu tả tính chất của bộ phim dùng tính từ '-ing' ('boring')."
      },
      {
        "sentence": "He (A) has (B) never watch (C) that classic (D) series before.",
        "options": [
          "A. has",
          "B. watch",
          "C. classic",
          "D. before"
        ],
        "ans": 1,
        "fix": "watched",
        "exp": "Hiện tại hoàn thành: 'has + V3/ed'."
      },
      {
        "sentence": "Tickets (A) for the (B) evening show (C) is sold out (D) already.",
        "options": [
          "A. Tickets",
          "B. for",
          "C. evening show",
          "D. is sold out"
        ],
        "ans": 3,
        "fix": "are sold out",
        "exp": "'Tickets' số nhiều → 'are sold out'."
      },
      {
        "sentence": "Let’s (A) checking (B) the reviews (C) before booking (D) seats.",
        "options": [
          "A. checking",
          "B. reviews",
          "C. before",
          "D. booking"
        ],
        "ans": 0,
        "fix": "check",
        "exp": "Sau 'Let’s' dùng động từ nguyên mẫu 'check'."
      }
    ],
    "listen3": {
      "title": "Cinema Ticket Reservation",
      "instruction": "Nghe thông tin đặt vé xem phim và điền chỗ trống.",
      "script": "Cashier: Starlight Cinema, how can I help you? Caller: I’d like to book tickets for 'Ocean Journey' tonight. Cashier: Sure, we have a screening at 7:45 p.m. in Hall 6. Caller: That works! Could I get 2 student tickets? Cashier: Yes, student tickets are 65,000 dong each. Please pick them up at Counter 1 twenty minutes before the show.",
      "formTitle": "STARLIGHT CINEMA — TICKET HOLD",
      "fields": [
        {
          "label": "Movie:",
          "before": "",
          "after": " Journey",
          "ans": [
            "ocean"
          ],
          "displayAns": "Ocean"
        },
        {
          "label": "Showtime:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "7:45",
            "7.45",
            "seven forty-five"
          ],
          "displayAns": "7:45"
        },
        {
          "label": "Hall:",
          "before": "Hall ",
          "after": "",
          "ans": [
            "6",
            "six"
          ],
          "displayAns": "6"
        },
        {
          "label": "Ticket type:",
          "before": "2 ",
          "after": " tickets",
          "ans": [
            "student"
          ],
          "displayAns": "student"
        },
        {
          "label": "Pick up at:",
          "before": "Counter ",
          "after": "",
          "ans": [
            "1",
            "one"
          ],
          "displayAns": "1"
        }
      ]
    },
    "read3": {
      "title": "Cinema Student Discount Promotion",
      "docType": "ADVERTISEMENT",
      "docHeader": "STARLIGHT CINEMA — TUESDAY STUDENT SPECIAL",
      "docBody": [
        "Show your valid student ID on Tuesdays to pay only 55,000 VND per standard 2D ticket.",
        "Combo Deal: Small popcorn + soft drink for 40,000 VND (save 30%).",
        "Validity: Valid for all screenings before 6:00 p.m. Not valid on public holidays.",
        "Book online at starlightcinema.vn with code STUDENT55."
      ],
      "docFooter": "Arrive 15 minutes early to collect pre-booked tickets.",
      "questions": [
        {
          "q": "Which day is the student discount offered?",
          "options": [
            "Tuesdays",
            "Mondays",
            "Fridays",
            "Weekends"
          ],
          "ans": 0,
          "kw": "on Tuesdays"
        },
        {
          "q": "How much is a combo of small popcorn and a drink?",
          "options": [
            "40,000 VND",
            "55,000 VND",
            "30,000 VND",
            "70,000 VND"
          ],
          "ans": 0,
          "kw": "for 40,000 VND"
        },
        {
          "q": "Which screenings qualify for this offer?",
          "options": [
            "Before 6:00 p.m.",
            "After 6:00 p.m.",
            "3D shows only",
            "Public holidays"
          ],
          "ans": 0,
          "kw": "before 6:00 p.m."
        },
        {
          "q": "What code is used when booking online?",
          "options": [
            "STUDENT55",
            "STAR55",
            "TUE40",
            "ID2026"
          ],
          "ans": 0,
          "kw": "code STUDENT55"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Movies & TV",
          "questions": [
            {
              "q": "What genre of movie do you enjoy most?",
              "tip": "Kể thể loại + cảm xúc mang lại.",
              "sample": "I enjoy comedies and light dramas because they help me relax after a busy week."
            },
            {
              "q": "Do you prefer watching at the cinema or at home?",
              "tip": "Nêu ưu điểm màn ảnh rộng vs. thoải mái.",
              "sample": "I like the cinema for big action films, while watching at home is great for documentaries and series."
            }
          ]
        },
        {
          "subtopic": "Screen Time",
          "questions": [
            {
              "q": "How much time do you spend on entertainment each day?",
              "tip": "Nêu ước lượng hợp lý.",
              "sample": "Usually about one hour in the evening after dinner to unwind."
            },
            {
              "q": "Do you read reviews before watching a film?",
              "tip": "Trả lời ngắn gọn.",
              "sample": "Yes, a quick look at viewer reviews helps me avoid boring movies and save time."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a movie or TV show you would recommend to a friend.",
        "bullets": [
          "What it is about (plot)",
          "Who you watched it with",
          "What you liked most (acting/soundtrack)",
          "Why your friend would enjoy it"
        ],
        "sample": "I’d recommend a nature documentary I watched last month with my brother. It explores ocean ecosystems with breathtaking camera work and a calming soundtrack. It’s inspiring, relaxing, and teaches you something new without feeling like a textbook."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "I / watch / interesting documentary / ocean life.",
        "sample": "I watched an interesting documentary about ocean life.",
        "hint": "Quá khứ đơn + an + about"
      },
      {
        "cues": "Movie’s soundtrack / make / scene / memorable.",
        "sample": "The movie’s soundtrack made every scene memorable.",
        "hint": "make + O + adj"
      },
      {
        "cues": "Streaming platforms / let / viewers / watch / anytime.",
        "sample": "Streaming platforms let viewers watch anytime.",
        "hint": "let + O + V"
      },
      {
        "cues": "She / read / reviews / before / buy / tickets.",
        "sample": "She reads reviews before buying tickets.",
        "hint": "before + V-ing"
      },
      {
        "cues": "Thriller / keep / me / guess / clever plot.",
        "sample": "That thriller kept me guessing with its clever plot.",
        "hint": "keep + O + V-ing"
      },
      {
        "cues": "Comedies / help / us / relax / busy day.",
        "sample": "Comedies help us relax after a busy day.",
        "hint": "help + O + V"
      }
    ]
  },
  "My Hobbies": {
    "extraVocab": [
      {
        "word": "Creative",
        "ipa": "/kriˈeɪ.tɪv/",
        "meaning": "Sáng tạo",
        "example": "Painting is a creative hobby that expresses personal feelings."
      },
      {
        "word": "Unwind",
        "ipa": "/ʌnˈwaɪnd/",
        "meaning": "Thư giãn, xả hơi",
        "example": "Gardening helps me unwind after hours in front of a screen."
      },
      {
        "word": "Passion",
        "ipa": "/ˈpæʃ.ən/",
        "meaning": "Niềm đam mê",
        "example": "She turned her passion for photography into a weekend blog."
      },
      {
        "word": "Rewarding",
        "ipa": "/rɪˈwɔː.dɪŋ/",
        "meaning": "Đáng giá, bổ ích",
        "example": "Baking bread from scratch feels deeply rewarding."
      },
      {
        "word": "Collect",
        "ipa": "/kəˈlekt/",
        "meaning": "Sưu tầm",
        "example": "My uncle loves to collect vintage postcards from every trip."
      }
    ],
    "cloze": {
      "title": "Why Everyone Needs a Hobby",
      "text": "Having a hobby outside work or study brings balance to life. Many people choose a {{1}} activity like sketching, knitting, or photography. Others prefer gardening or cooking to {{2}} after a stressful week. Over time, a simple interest can grow into a lifelong {{3}}. Whether you {{4}} postcards or bake cakes, hobbies feel deeply {{5}} because they let you enjoy progress without any {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "creative",
          "exp": "'creative activity' = hoạt động sáng tạo."
        },
        {
          "id": 2,
          "answer": "unwind",
          "exp": "'to unwind' = thư giãn xả hơi."
        },
        {
          "id": 3,
          "answer": "passion",
          "exp": "'lifelong passion' = niềm đam mê lâu dài."
        },
        {
          "id": 4,
          "answer": "collect",
          "exp": "'collect postcards' = sưu tầm bưu thiếp."
        },
        {
          "id": 5,
          "answer": "rewarding",
          "exp": "'deeply rewarding' = rất bổ ích/đáng giá."
        },
        {
          "id": 6,
          "answer": "pressure",
          "exp": "'without any pressure' = không áp lực."
        }
      ],
      "bank": [
        "creative",
        "unwind",
        "passion",
        "collect",
        "rewarding",
        "pressure"
      ]
    },
    "errorId": [
      {
        "sentence": "She (A) spends her (B) weekends (C) to paint (D) watercolor landscapes.",
        "options": [
          "A. spends",
          "B. weekends",
          "C. to paint",
          "D. watercolor"
        ],
        "ans": 2,
        "fix": "painting",
        "exp": "Cấu trúc 'spend + thời gian + V-ing'."
      },
      {
        "sentence": "Gardening (A) are (B) a relaxing (C) hobby for (D) all ages.",
        "options": [
          "A. are",
          "B. relaxing",
          "C. hobby",
          "D. all ages"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "Danh động từ 'Gardening' là số ít → 'is'."
      },
      {
        "sentence": "He (A) is keen (B) of (C) learning digital (D) photography.",
        "options": [
          "A. is",
          "B. of",
          "C. learning",
          "D. digital"
        ],
        "ans": 1,
        "fix": "on",
        "exp": "Cụm đúng: 'keen on + V-ing'."
      },
      {
        "sentence": "I (A) have (B) started (C) collecting stamps (D) since 2022.",
        "options": [
          "A. have",
          "B. started",
          "C. collecting",
          "D. since 2022"
        ],
        "ans": 0,
        "fix": "(omit have)",
        "exp": "Có mốc quá khứ 'since 2022' với 'started' không dùng thì hoàn thành — dùng 'I started collecting stamps in 2022'."
      },
      {
        "sentence": "Baking (A) at home (B) feel (C) very rewarding (D) and cozy.",
        "options": [
          "A. at home",
          "B. feel",
          "C. rewarding",
          "D. cozy"
        ],
        "ans": 1,
        "fix": "feels",
        "exp": "'Baking at home' là số ít → 'feels'."
      },
      {
        "sentence": "My hobby (A) helps me (B) to (C) forgetting daily (D) stress.",
        "options": [
          "A. helps",
          "B. to",
          "C. forgetting",
          "D. stress"
        ],
        "ans": 2,
        "fix": "forget",
        "exp": "Sau 'to' cần động từ nguyên mẫu 'forget'."
      },
      {
        "sentence": "How (A) often (B) do your sister (C) practice (D) the violin?",
        "options": [
          "A. often",
          "B. do",
          "C. practice",
          "D. violin"
        ],
        "ans": 1,
        "fix": "does",
        "exp": "'your sister' số ít → 'does'."
      },
      {
        "sentence": "Hobbies (A) makes (B) life more (C) colorful and (D) meaningful.",
        "options": [
          "A. makes",
          "B. more",
          "C. colorful",
          "D. meaningful"
        ],
        "ans": 0,
        "fix": "make",
        "exp": "'Hobbies' số nhiều → 'make'."
      }
    ],
    "listen3": {
      "title": "Weekend Photography Club Meeting",
      "instruction": "Nghe thông tin buổi sinh hoạt câu lạc bộ nhiếp ảnh và điền chỗ trống.",
      "script": "Leader: Hi, welcome to Lotus Lens Club! Member: Thanks, I’d like to join this Sunday’s outdoor walk. Leader: Wonderful. We meet at 6:30 a.m. outside the Old Post Office. We’ll photograph street scenes and lotus flowers for about 3 hours. Just bring a camera or smartphone and a bottle of water. The participation fee is free for new guests.",
      "formTitle": "LOTUS LENS CLUB — PHOTO WALK",
      "fields": [
        {
          "label": "Day:",
          "before": "This ",
          "after": "",
          "ans": [
            "sunday"
          ],
          "displayAns": "Sunday"
        },
        {
          "label": "Start time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "6:30",
            "6.30",
            "six thirty"
          ],
          "displayAns": "6:30"
        },
        {
          "label": "Meeting point:",
          "before": "Old ",
          "after": " Office",
          "ans": [
            "post"
          ],
          "displayAns": "Post"
        },
        {
          "label": "Duration:",
          "before": "",
          "after": " hours",
          "ans": [
            "3",
            "three"
          ],
          "displayAns": "3"
        },
        {
          "label": "New guest fee:",
          "before": "",
          "after": "",
          "ans": [
            "free"
          ],
          "displayAns": "Free"
        }
      ]
    },
    "read3": {
      "title": "Handmade Pottery Workshop Ad",
      "docType": "ADVERTISEMENT",
      "docHeader": "CLAY CORNER — WEEKEND POTTERY WORKSHOP",
      "docBody": [
        "No experience needed! Create your own ceramic mug or bowl in one 2.5-hour session.",
        "Sessions: Saturdays & Sundays, 9:00 a.m. or 2:00 p.m.",
        "Fee: 280,000 VND per person (includes clay, tools, painting, and kiln firing).",
        "Pick-up: Finished pieces will be ready for collection after 7 days."
      ],
      "docFooter": "Small groups of 6 learners. Book via Instagram @claycorner.vn.",
      "questions": [
        {
          "q": "How long is one pottery session?",
          "options": [
            "2.5 hours",
            "7 days",
            "1 hour",
            "4 hours"
          ],
          "ans": 0,
          "kw": "2.5-hour session"
        },
        {
          "q": "Is prior experience required?",
          "options": [
            "No",
            "Yes, 1 year",
            "Yes, painting skills",
            "Members only"
          ],
          "ans": 0,
          "kw": "No experience needed"
        },
        {
          "q": "When can learners pick up finished pieces?",
          "options": [
            "After 7 days",
            "The same day",
            "Next month",
            "After 2 days"
          ],
          "ans": 0,
          "kw": "ready for collection after 7 days"
        },
        {
          "q": "How many learners are in each group?",
          "options": [
            "6",
            "8",
            "10",
            "12"
          ],
          "ans": 0,
          "kw": "Small groups of 6 learners"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Free-time Interests",
          "questions": [
            {
              "q": "What do you enjoy doing in your free time?",
              "tip": "Kể 1–2 sở thích + lý do.",
              "sample": "In my free time, I love reading fiction and growing small plants on my balcony because both feel calming."
            },
            {
              "q": "Did you have the same hobbies as a child?",
              "tip": "So sánh nhẹ xưa và nay.",
              "sample": "Not quite. As a child I liked drawing comics, whereas now I enjoy photography and cooking."
            }
          ]
        },
        {
          "subtopic": "New Hobbies",
          "questions": [
            {
              "q": "Is it important to have a hobby?",
              "tip": "Nêu lợi ích giảm stress.",
              "sample": "Yes, a hobby helps us unwind, stay creative, and recharge outside work or school."
            },
            {
              "q": "Would you like to turn a hobby into a job?",
              "tip": "Đưa góc nhìn thực tế.",
              "sample": "Maybe as a side project, though sometimes keeping a hobby separate from work makes it more relaxing."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a hobby that helps you relax or learn something new.",
        "bullets": [
          "What the hobby is",
          "When and how you started",
          "What you usually do",
          "Why you find it rewarding"
        ],
        "sample": "A hobby I truly enjoy is taking casual photos of daily life. I started two years ago using just my smartphone during evening walks. I focus on sunsets, rivers, and street cafés. It feels rewarding because it teaches me to notice small, beautiful moments every day."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Painting / be / creative hobby / express feelings.",
        "sample": "Painting is a creative hobby that expresses feelings.",
        "hint": "Mệnh đề quan hệ 'that'"
      },
      {
        "cues": "Gardening / help / me / unwind / work.",
        "sample": "Gardening helps me unwind after work.",
        "hint": "help + O + V"
      },
      {
        "cues": "She / turn / passion / photography / weekend blog.",
        "sample": "She turned her passion for photography into a weekend blog.",
        "hint": "turn A into B"
      },
      {
        "cues": "Baking bread / feel / deeply rewarding.",
        "sample": "Baking bread feels deeply rewarding.",
        "hint": "Danh động từ số ít 'feels'"
      },
      {
        "cues": "My uncle / like / collect / vintage postcards.",
        "sample": "My uncle likes collecting vintage postcards.",
        "hint": "like + V-ing"
      },
      {
        "cues": "Everyone / should / have / hobby / reduce stress.",
        "sample": "Everyone should have a hobby to reduce stress.",
        "hint": "should + V + to V"
      }
    ]
  },
  "University Life": {
    "extraVocab": [
      {
        "word": "Dormitory",
        "ipa": "/ˈdɔː.mɪ.tər.i/",
        "meaning": "Ký túc xá",
        "example": "Living in the dormitory helps freshmen make friends quickly."
      },
      {
        "word": "Seminar",
        "ipa": "/ˈsem.ɪ.nɑːr/",
        "meaning": "Buổi thảo luận chuyên đề",
        "example": "Every student shared one opinion during Friday’s seminar."
      },
      {
        "word": "Internship",
        "ipa": "/ˈɪn.tɜːn.ʃɪp/",
        "meaning": "Kỳ thực tập",
        "example": "A summer internship gives valuable real-world experience."
      },
      {
        "word": "Campus",
        "ipa": "/ˈkæm.pəs/",
        "meaning": "Khuôn viên trường",
        "example": "The green campus has a quiet lake and modern library."
      },
      {
        "word": "Club",
        "ipa": "/klʌb/",
        "meaning": "Câu lạc bộ",
        "example": "Joining the English club boosted my speaking confidence."
      }
    ],
    "cloze": {
      "title": "Making the Most of University Years",
      "text": "University life offers far more than lectures and exams. Many first-year students live in the {{1}} right on the green {{2}}, making it easy to walk to class. Joining a student {{3}} builds friendships and leadership skills. In class, participating in each {{4}} helps sharpen your ideas, while a final-year {{5}} connects theory with real jobs and prepares you for {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "dormitory",
          "exp": "'in the dormitory' = trong ký túc xá."
        },
        {
          "id": 2,
          "answer": "campus",
          "exp": "'green campus' = khuôn viên xanh."
        },
        {
          "id": 3,
          "answer": "club",
          "exp": "'student club' = câu lạc bộ sinh viên."
        },
        {
          "id": 4,
          "answer": "seminar",
          "exp": "'each seminar' = mỗi buổi thảo luận chuyên đề."
        },
        {
          "id": 5,
          "answer": "internship",
          "exp": "'final-year internship' = kỳ thực tập năm cuối."
        },
        {
          "id": 6,
          "answer": "graduation",
          "exp": "'prepares you for graduation' = chuẩn bị tốt nghiệp."
        }
      ],
      "bank": [
        "dormitory",
        "campus",
        "club",
        "seminar",
        "internship",
        "graduation"
      ]
    },
    "errorId": [
      {
        "sentence": "Living (A) in the dormitory (B) help (C) students become more (D) independent.",
        "options": [
          "A. Living",
          "B. dormitory",
          "C. help",
          "D. independent"
        ],
        "ans": 2,
        "fix": "helps",
        "exp": "Danh động từ 'Living in the dormitory' là số ít → 'helps'."
      },
      {
        "sentence": "Our campus (A) have (B) a large library (C) and two (D) canteens.",
        "options": [
          "A. have",
          "B. large",
          "C. library",
          "D. two"
        ],
        "ans": 0,
        "fix": "has",
        "exp": "'Our campus' số ít → 'has'."
      },
      {
        "sentence": "She (A) applied (B) to (C) a summer internship (D) in Danang.",
        "options": [
          "A. applied",
          "B. to",
          "C. summer internship",
          "D. in"
        ],
        "ans": 1,
        "fix": "for",
        "exp": "Cụm chuẩn: 'apply for a job/internship'."
      },
      {
        "sentence": "Many freshmen (A) feels (B) nervous (C) during their (D) first week.",
        "options": [
          "A. feels",
          "B. nervous",
          "C. during",
          "D. first week"
        ],
        "ans": 0,
        "fix": "feel",
        "exp": "'Many freshmen' số nhiều → 'feel'."
      },
      {
        "sentence": "We (A) must (B) attends (C) the seminar (D) on Tuesday morning.",
        "options": [
          "A. must",
          "B. attends",
          "C. seminar",
          "D. on"
        ],
        "ans": 1,
        "fix": "attend",
        "exp": "Sau 'must' dùng động từ nguyên mẫu 'attend'."
      },
      {
        "sentence": "Joining (A) a club (B) are a great way (C) to meet (D) new people.",
        "options": [
          "A. Joining",
          "B. are",
          "C. great way",
          "D. meet"
        ],
        "ans": 1,
        "fix": "is",
        "exp": "Danh động từ 'Joining a club' là số ít → 'is'."
      },
      {
        "sentence": "He (A) has (B) lived on campus (C) for (D) last September.",
        "options": [
          "A. has",
          "B. lived",
          "C. for",
          "D. last September"
        ],
        "ans": 2,
        "fix": "since",
        "exp": "Trước mốc thời gian 'last September' dùng 'since'."
      },
      {
        "sentence": "The library (A) closes (B) on (C) 9:00 p.m. (D) during weekdays.",
        "options": [
          "A. closes",
          "B. on",
          "C. 9:00 p.m.",
          "D. during"
        ],
        "ans": 1,
        "fix": "at",
        "exp": "Trước giờ cụ thể dùng 'at'."
      }
    ],
    "listen3": {
      "title": "Campus Orientation Session Info",
      "instruction": "Nghe thông tin định hướng tân sinh viên và điền vào phiếu.",
      "script": "Advisor: Welcome to Dong Thap University Orientation! Here are the key details for tomorrow. Freshmen will meet at Auditorium A at 8:00 a.m. After the welcome talk, there’s a guided campus tour led by student volunteers wearing blue shirts. Lunch is served at the Main Canteen from 11:30 a.m., and club sign-ups open in the afternoon at 1:30 p.m.",
      "formTitle": "FRESHMAN ORIENTATION — SCHEDULE",
      "fields": [
        {
          "label": "Opening venue:",
          "before": "Auditorium ",
          "after": "",
          "ans": [
            "a"
          ],
          "displayAns": "A"
        },
        {
          "label": "Meeting time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "8:00",
            "8",
            "eight"
          ],
          "displayAns": "8:00"
        },
        {
          "label": "Volunteer shirts:",
          "before": "",
          "after": " shirts",
          "ans": [
            "blue"
          ],
          "displayAns": "blue"
        },
        {
          "label": "Lunch place:",
          "before": "Main ",
          "after": "",
          "ans": [
            "canteen"
          ],
          "displayAns": "Canteen"
        },
        {
          "label": "Club sign-ups:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "1:30",
            "1.30",
            "one thirty"
          ],
          "displayAns": "1:30"
        }
      ]
    },
    "read3": {
      "title": "University Library Extended Hours",
      "docType": "NOTICE",
      "docHeader": "CENTRAL LIBRARY — FINAL EXAM HOURS",
      "docBody": [
        "From June 1 to June 20, the library will stay open until 10:00 p.m. on weekdays.",
        "Quiet Study Zone: Floor 3 is strictly for silent individual study (phones on silent mode).",
        "Group Rooms: Reserve up to 2 hours per day at the front desk using your student ID card.",
        "Printing: 500 VND per black-and-white page; top up your student card at the lobby kiosk."
      ],
      "docFooter": "Please keep all desks clean before leaving.",
      "questions": [
        {
          "q": "Until what time is the library open on weekdays during exams?",
          "options": [
            "10:00 p.m.",
            "9:00 p.m.",
            "6:00 p.m.",
            "Midnight"
          ],
          "ans": 0,
          "kw": "open until 10:00 p.m. on weekdays"
        },
        {
          "q": "Which floor is for silent individual study?",
          "options": [
            "Floor 3",
            "Floor 1",
            "Floor 2",
            "Lobby"
          ],
          "ans": 0,
          "kw": "Floor 3 is strictly for silent individual study"
        },
        {
          "q": "What is the maximum daily booking for a group room?",
          "options": [
            "2 hours",
            "1 hour",
            "3 hours",
            "All day"
          ],
          "ans": 0,
          "kw": "up to 2 hours per day"
        },
        {
          "q": "How much does one black-and-white printed page cost?",
          "options": [
            "500 VND",
            "1,000 VND",
            "Free",
            "200 VND"
          ],
          "ans": 0,
          "kw": "500 VND per black-and-white page"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Campus Life",
          "questions": [
            {
              "q": "What do you like most about university life?",
              "tip": "Nhắc đến tự do, bạn bè hoặc CLB.",
              "sample": "I love the independence and the chance to join student clubs where I meet friendly people from different majors."
            },
            {
              "q": "Do you prefer living in a dormitory or renting outside?",
              "tip": "So sánh chi phí và sự yên tĩnh.",
              "sample": "Living in a dorm is affordable and convenient for freshmen, while renting outside offers more privacy later."
            }
          ]
        },
        {
          "subtopic": "Study & Future",
          "questions": [
            {
              "q": "Why are internships valuable for students?",
              "tip": "Kết nối kiến thức và thực tế.",
              "sample": "Internships show you how real workplaces run and help you build practical skills before graduating."
            },
            {
              "q": "What is your favorite place on campus?",
              "tip": "Chọn thư viện, sân hoặc quán cà phê.",
              "sample": "The library’s third floor is my favorite spot because it’s quiet, cool, and helps me concentrate."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a memorable experience from your school or university life.",
        "bullets": [
          "When it happened",
          "Who was involved",
          "What you did together",
          "Why you still remember it"
        ],
        "sample": "A memorable university experience was organizing our English Club’s cultural exchange night. Over fifty students joined to play games, sing, and practice speaking. I still remember it because working with my teammates taught me confidence and leadership."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Living / dormitory / help / freshmen / make friends.",
        "sample": "Living in a dormitory helps freshmen make friends.",
        "hint": "Danh động từ số ít 'helps'"
      },
      {
        "cues": "Joining / English club / boost / speaking confidence.",
        "sample": "Joining the English club boosted my speaking confidence.",
        "hint": "Quá khứ đơn"
      },
      {
        "cues": "Summer internship / give / valuable / real-world experience.",
        "sample": "A summer internship gives valuable real-world experience.",
        "hint": "Chủ ngữ số ít 'gives'"
      },
      {
        "cues": "Campus / have / quiet lake / modern library.",
        "sample": "The campus has a quiet lake and a modern library.",
        "hint": "has + a ... and a ..."
      },
      {
        "cues": "Every student / share / opinion / Friday seminar.",
        "sample": "Every student shared one opinion during Friday’s seminar.",
        "hint": "Quá khứ đơn + during"
      },
      {
        "cues": "We / reserve / group room / two hours.",
        "sample": "We reserved a group room for two hours.",
        "hint": "for + khoảng thời gian"
      }
    ]
  },
  "Travel & Culture": {
    "extraVocab": [
      {
        "word": "Itinerary",
        "ipa": "/aɪˈtɪn.ər.ər.i/",
        "meaning": "Lịch trình chuyến đi",
        "example": "We prepared a flexible three-day itinerary for Hue."
      },
      {
        "word": "Cuisine",
        "ipa": "/kwɪˈziːn/",
        "meaning": "Ẩm thực",
        "example": "Exploring local cuisine is my favorite part of traveling."
      },
      {
        "word": "Custom",
        "ipa": "/ˈkʌs.təm/",
        "meaning": "Phong tục",
        "example": "Respecting local customs shows you are a thoughtful traveler."
      },
      {
        "word": "Souvenir",
        "ipa": "/ˌsuː.vəˈnɪər/",
        "meaning": "Quà lưu niệm",
        "example": "I bought handmade ceramic cups as souvenirs for my family."
      },
      {
        "word": "Landmark",
        "ipa": "/ˈlænd.mɑːk/",
        "meaning": "Địa danh nổi tiếng",
        "example": "The Golden Bridge has become a famous landmark in Danang."
      }
    ],
    "cloze": {
      "title": "Traveling With Curiosity and Respect",
      "text": "A great trip begins with a simple {{1}} that leaves room for surprises. Wherever you go, tasting the local {{2}} is a wonderful way to understand the region’s history. Learning about each traditional {{3}} helps travelers connect respectfully with local people. Visiting at least one iconic {{4}} makes every album special, and choosing a handmade {{5}} supports local artisans while preserving warm {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "itinerary",
          "exp": "'simple itinerary' = lịch trình đơn giản."
        },
        {
          "id": 2,
          "answer": "cuisine",
          "exp": "'local cuisine' = ẩm thực địa phương."
        },
        {
          "id": 3,
          "answer": "custom",
          "exp": "'each traditional custom' = mỗi phong tục truyền thống."
        },
        {
          "id": 4,
          "answer": "landmark",
          "exp": "'iconic landmark' = địa danh biểu tượng."
        },
        {
          "id": 5,
          "answer": "souvenir",
          "exp": "'handmade souvenir' = quà lưu niệm thủ công."
        },
        {
          "id": 6,
          "answer": "memories",
          "exp": "'warm memories' = kỷ niệm ấm áp."
        }
      ],
      "bank": [
        "itinerary",
        "cuisine",
        "custom",
        "landmark",
        "souvenir",
        "memories"
      ]
    },
    "errorId": [
      {
        "sentence": "We (A) are planning (B) a trip (C) on (D) Hoi An next month.",
        "options": [
          "A. are planning",
          "B. trip",
          "C. on",
          "D. next month"
        ],
        "ans": 2,
        "fix": "to",
        "exp": "Cụm chuẩn: 'a trip to + địa điểm'."
      },
      {
        "sentence": "She (A) enjoys (B) trying local (C) cuisines when she (D) travel abroad.",
        "options": [
          "A. enjoys",
          "B. trying",
          "C. cuisines",
          "D. travel"
        ],
        "ans": 3,
        "fix": "travels",
        "exp": "'she' là ngôi thứ 3 số ít → 'travels'."
      },
      {
        "sentence": "Always (A) respects (B) local customs (C) at temples and (D) pagodas.",
        "options": [
          "A. respects",
          "B. local",
          "C. at",
          "D. pagodas"
        ],
        "ans": 0,
        "fix": "respect",
        "exp": "Câu mệnh lệnh dùng nguyên mẫu 'respect'."
      },
      {
        "sentence": "This (A) ancient landmark (B) were built (C) over three hundred (D) years ago.",
        "options": [
          "A. ancient",
          "B. were built",
          "C. over",
          "D. years ago"
        ],
        "ans": 1,
        "fix": "was built",
        "exp": "'This ancient landmark' số ít → 'was built'."
      },
      {
        "sentence": "He (A) bought (B) much (C) souvenirs for (D) his coworkers.",
        "options": [
          "A. bought",
          "B. much",
          "C. souvenirs",
          "D. coworkers"
        ],
        "ans": 1,
        "fix": "many",
        "exp": "'souvenirs' đếm được số nhiều nên dùng 'many'."
      },
      {
        "sentence": "Traveling (A) by train (B) are (C) slower but more (D) scenic.",
        "options": [
          "A. Traveling",
          "B. are",
          "C. slower",
          "D. scenic"
        ],
        "ans": 1,
        "fix": "is",
        "exp": "Danh động từ 'Traveling by train' là số ít → 'is'."
      },
      {
        "sentence": "We (A) should (B) book our (C) hotel rooms (D) more early.",
        "options": [
          "A. should",
          "B. book",
          "C. hotel rooms",
          "D. more early"
        ],
        "ans": 3,
        "fix": "earlier",
        "exp": "Trạng từ ngắn 'early' → 'earlier'."
      },
      {
        "sentence": "Tourists (A) are advised (B) not (C) taking photos (D) inside the hall.",
        "options": [
          "A. advised",
          "B. not",
          "C. taking",
          "D. inside"
        ],
        "ans": 2,
        "fix": "to take",
        "exp": "Cấu trúc 'advise sb (not) to V'."
      }
    ],
    "listen3": {
      "title": "Cultural Day Trip Inquiry",
      "instruction": "Nghe thông tin tour văn hóa và điền vào chỗ trống.",
      "script": "Agent: Hello, Sunburst Travel! Tourist: Hi, I’d like to book the Mekong Boat Tour for Friday. Agent: Sure! The boat departs from Pier 2 at 7:30 a.m. It includes a visit to a coconut candy workshop and a traditional lunch. The cost is 400,000 dong per adult. Please bring sunscreen and a hat.",
      "formTitle": "MEKONG BOAT TOUR — BOOKING",
      "fields": [
        {
          "label": "Day:",
          "before": "",
          "after": "",
          "ans": [
            "friday"
          ],
          "displayAns": "Friday"
        },
        {
          "label": "Departure pier:",
          "before": "Pier ",
          "after": "",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Departure time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "7:30",
            "7.30",
            "seven thirty"
          ],
          "displayAns": "7:30"
        },
        {
          "label": "Workshop:",
          "before": "Coconut ",
          "after": "",
          "ans": [
            "candy"
          ],
          "displayAns": "candy"
        },
        {
          "label": "Price per adult:",
          "before": "",
          "after": " VND",
          "ans": [
            "400,000",
            "400000"
          ],
          "displayAns": "400,000"
        }
      ]
    },
    "read3": {
      "title": "Museum Visitor Guidelines",
      "docType": "GUIDELINES",
      "docHeader": "HERITAGE MUSEUM — VISITOR INFORMATION",
      "docBody": [
        "Opening Hours: Tuesday – Sunday, 8:30 a.m. – 5:00 p.m. (Closed Mondays).",
        "Admission: 40,000 VND for adults; 20,000 VND for students with valid ID.",
        "Audio Guide: Available in English, Vietnamese, and Japanese at the lobby desk (30,000 VND).",
        "Rules: Flash photography is not permitted. Large backpacks must be stored in free lockers."
      ],
      "docFooter": "Free guided tour in English departs every day at 10:00 a.m.",
      "questions": [
        {
          "q": "Which day is the museum closed?",
          "options": [
            "Mondays",
            "Sundays",
            "Tuesdays",
            "Fridays"
          ],
          "ans": 0,
          "kw": "Closed Mondays"
        },
        {
          "q": "How much does a student ticket cost?",
          "options": [
            "20,000 VND",
            "40,000 VND",
            "30,000 VND",
            "Free"
          ],
          "ans": 0,
          "kw": "20,000 VND for students"
        },
        {
          "q": "What is NOT allowed inside the museum?",
          "options": [
            "Flash photography",
            "Audio guides",
            "Students",
            "English tours"
          ],
          "ans": 0,
          "kw": "Flash photography is not permitted"
        },
        {
          "q": "When does the free English guided tour depart?",
          "options": [
            "10:00 a.m.",
            "8:30 a.m.",
            "5:00 p.m.",
            "2:00 p.m."
          ],
          "ans": 0,
          "kw": "every day at 10:00 a.m."
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Travel Style",
          "questions": [
            {
              "q": "Do you prefer planning every detail or traveling flexibly?",
              "tip": "Đưa sự cân bằng thực tế.",
              "sample": "I like a simple itinerary for main landmarks and hotels, while leaving afternoons free to explore cafés."
            },
            {
              "q": "What do you enjoy most when visiting a new place?",
              "tip": "Ẩm thực, thiên nhiên hay con người.",
              "sample": "Trying local cuisine and walking through quiet neighborhoods to observe daily life."
            }
          ]
        },
        {
          "subtopic": "Culture & Customs",
          "questions": [
            {
              "q": "Why should tourists learn basic local customs?",
              "tip": "Thể hiện sự tôn trọng.",
              "sample": "It shows respect for the host community and helps avoid awkward misunderstandings."
            },
            {
              "q": "What souvenir represents Vietnam well?",
              "tip": "Gợi ý 1 món thủ công dễ mang.",
              "sample": "Hand-painted conical hats, silk scarves, or Vietnamese drip coffee sets make meaningful souvenirs."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a trip or cultural destination you would like to visit.",
        "bullets": [
          "Where it is",
          "What landmarks or food it is famous for",
          "Who you would go with",
          "Why it interests you"
        ],
        "sample": "I’d love to visit Hoi An with my close friends. It’s famous for its lantern-lit ancient streets, tailor shops, and delicious local dishes like cao lau. I want to go there to experience its peaceful evening atmosphere and rich heritage."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "We / prepare / flexible / itinerary / Hue.",
        "sample": "We prepared a flexible itinerary for Hue.",
        "hint": "Quá khứ đơn + for"
      },
      {
        "cues": "Exploring / local cuisine / be / favorite part / travel.",
        "sample": "Exploring local cuisine is my favorite part of traveling.",
        "hint": "Danh động từ số ít 'is'"
      },
      {
        "cues": "Respecting / local customs / show / you / thoughtful.",
        "sample": "Respecting local customs shows you are thoughtful.",
        "hint": "Chủ ngữ số ít 'shows'"
      },
      {
        "cues": "I / buy / handmade cups / souvenirs / family.",
        "sample": "I bought handmade cups as souvenirs for my family.",
        "hint": "as souvenirs for"
      },
      {
        "cues": "Golden Bridge / become / famous landmark / Danang.",
        "sample": "The Golden Bridge has become a famous landmark in Danang.",
        "hint": "Hiện tại hoàn thành 'has become'"
      },
      {
        "cues": "Travelers / should / book / tickets / early / save money.",
        "sample": "Travelers should book tickets early to save money.",
        "hint": "should + V + to V"
      }
    ]
  },
  "Technology & AI": {
    "extraVocab": [
      {
        "word": "Automation",
        "ipa": "/ˌɔː.təˈmeɪ.ʃən/",
        "meaning": "Tự động hóa",
        "example": "Automation handles repetitive tasks and saves hours every week."
      },
      {
        "word": "Privacy",
        "ipa": "/ˈprɪv.ə.si/",
        "meaning": "Quyền riêng tư",
        "example": "Always review your app privacy settings before sharing data."
      },
      {
        "word": "Algorithm",
        "ipa": "/ˈæl.ɡə.rɪ.ðəm/",
        "meaning": "Thuật toán",
        "example": "A recommendation algorithm suggests videos based on what you watch."
      },
      {
        "word": "Digital literacy",
        "ipa": "/ˌdɪdʒ.ɪ.təl ˈlɪt.ər.ə.si/",
        "meaning": "Năng lực số",
        "example": "Digital literacy helps students verify reliable online sources."
      },
      {
        "word": "Efficient",
        "ipa": "/ɪˈfɪʃ.ənt/",
        "meaning": "Hiệu quả, tiết kiệm sức",
        "example": "AI study tools make vocabulary review faster and more efficient."
      }
    ],
    "cloze": {
      "title": "Using AI Wisely in Daily Life",
      "text": "Modern tools powered by smart {{1}} are reshaping how we work and study. Through {{2}}, repetitive chores like sorting emails or summarizing notes become much more {{3}}. However, users should protect their personal {{4}} and avoid pasting sensitive information into public apps. Building strong {{5}} ensures we use AI as a helpful partner while keeping our own {{6}} sharp.",
      "blanks": [
        {
          "id": 1,
          "answer": "algorithms",
          "exp": "'smart algorithms' = các thuật toán thông minh."
        },
        {
          "id": 2,
          "answer": "automation",
          "exp": "'Through automation' = thông qua tự động hóa."
        },
        {
          "id": 3,
          "answer": "efficient",
          "exp": "'more efficient' = hiệu quả hơn."
        },
        {
          "id": 4,
          "answer": "privacy",
          "exp": "'personal privacy' = quyền riêng tư cá nhân."
        },
        {
          "id": 5,
          "answer": "digital literacy",
          "exp": "'digital literacy' = năng lực số."
        },
        {
          "id": 6,
          "answer": "judgment",
          "exp": "'keeping our own judgment sharp' = giữ tư duy phán đoán."
        }
      ],
      "bank": [
        "algorithms",
        "automation",
        "efficient",
        "privacy",
        "digital literacy",
        "judgment"
      ]
    },
    "errorId": [
      {
        "sentence": "Artificial intelligence (A) are (B) changing the way (C) students learn (D) languages.",
        "options": [
          "A. are",
          "B. changing",
          "C. students",
          "D. languages"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "'Artificial intelligence' không đếm được/số ít → 'is'."
      },
      {
        "sentence": "You (A) should never (B) shares (C) your password with (D) strangers.",
        "options": [
          "A. should",
          "B. shares",
          "C. password",
          "D. strangers"
        ],
        "ans": 1,
        "fix": "share",
        "exp": "Sau 'should never' dùng nguyên mẫu 'share'."
      },
      {
        "sentence": "This app (A) make (B) daily note-taking (C) much faster and (D) clearer.",
        "options": [
          "A. make",
          "B. daily",
          "C. faster",
          "D. clearer"
        ],
        "ans": 0,
        "fix": "makes",
        "exp": "'This app' số ít → 'makes'."
      },
      {
        "sentence": "Protecting (A) online privacy (B) are (C) everyone’s (D) responsibility.",
        "options": [
          "A. Protecting",
          "B. are",
          "C. everyone’s",
          "D. responsibility"
        ],
        "ans": 1,
        "fix": "is",
        "exp": "Danh động từ 'Protecting online privacy' là số ít → 'is'."
      },
      {
        "sentence": "Users (A) must (B) to verify (C) facts from (D) trusted sources.",
        "options": [
          "A. must",
          "B. to verify",
          "C. facts",
          "D. trusted"
        ],
        "ans": 1,
        "fix": "verify",
        "exp": "Sau 'must' không có 'to'."
      },
      {
        "sentence": "He (A) has (B) use this AI (C) tutor for (D) two months.",
        "options": [
          "A. has",
          "B. use",
          "C. tutor",
          "D. two months"
        ],
        "ans": 1,
        "fix": "used",
        "exp": "Hiện tại hoàn thành: 'has + V3/ed'."
      },
      {
        "sentence": "Digital tools (A) is (B) helpful when (C) used with clear (D) goals.",
        "options": [
          "A. is",
          "B. helpful",
          "C. used",
          "D. clear"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "'Digital tools' số nhiều → 'are'."
      },
      {
        "sentence": "Don’t (A) rely (B) on (C) AI for (D) think creatively.",
        "options": [
          "A. rely",
          "B. on",
          "C. for",
          "D. think"
        ],
        "ans": 3,
        "fix": "thinking",
        "exp": "Sau giới từ 'for' dùng V-ing ('thinking')."
      }
    ],
    "listen3": {
      "title": "IT Support Helpdesk Ticket",
      "instruction": "Nghe cuộc gọi hỗ trợ kỹ thuật và điền thông tin vào phiếu.",
      "script": "Tech: Campus IT Helpdesk, how can I assist? Student: Hi, my laptop won’t connect to the campus Wi-Fi. Tech: Okay, what’s your full name and room number? Student: Huy Vo, I’m in Building C, Room 304. Tech: Could you confirm your student email? Student: It’s huy.vo@dthu.edu.vn. Tech: Great, our technician will stop by at 2:15 p.m. today.",
      "formTitle": "IT HELPDESK — SUPPORT TICKET",
      "fields": [
        {
          "label": "Student name:",
          "before": "Huy ",
          "after": "",
          "ans": [
            "vo"
          ],
          "displayAns": "Vo"
        },
        {
          "label": "Issue:",
          "before": "Cannot connect to ",
          "after": "",
          "ans": [
            "wi-fi",
            "wifi"
          ],
          "displayAns": "Wi-Fi"
        },
        {
          "label": "Building:",
          "before": "Building ",
          "after": "",
          "ans": [
            "c"
          ],
          "displayAns": "C"
        },
        {
          "label": "Room:",
          "before": "Room ",
          "after": "",
          "ans": [
            "304"
          ],
          "displayAns": "304"
        },
        {
          "label": "Visit time:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "2:15",
            "2.15",
            "two fifteen"
          ],
          "displayAns": "2:15"
        }
      ]
    },
    "read3": {
      "title": "AI Study App Update Announcement",
      "docType": "ANNOUNCEMENT",
      "docHeader": "SOFTWARE UPDATE NOTICE — VERSION 4.0",
      "docBody": [
        "Release Date: January 15. No account data will be lost during the update.",
        "New Features: Smart vocabulary flashcards, IELTS-style listening blanks, and offline progress tracking.",
        "Security Reminder: Never store API keys on shared public computers. Clear browser data after signing out.",
        "Support: Report bugs via help@studyapp.edu within 24 hours for quick assistance."
      ],
      "docFooter": "Recommended browsers: latest Chrome, Edge, or Safari.",
      "questions": [
        {
          "q": "Will users lose account data during the update?",
          "options": [
            "No",
            "Yes, saved lessons",
            "Yes, passwords",
            "Only on Safari"
          ],
          "ans": 0,
          "kw": "No account data will be lost"
        },
        {
          "q": "Which new feature is included in Version 4.0?",
          "options": [
            "IELTS-style listening blanks",
            "Video editing",
            "Social media chat",
            "Paid ads"
          ],
          "ans": 0,
          "kw": "IELTS-style listening blanks"
        },
        {
          "q": "What should users NOT do on shared public computers?",
          "options": [
            "Store API keys",
            "Use Chrome",
            "Practice listening",
            "Clear browser data"
          ],
          "ans": 0,
          "kw": "Never store API keys on shared public computers"
        },
        {
          "q": "How can users report bugs?",
          "options": [
            "Email help@studyapp.edu",
            "Call IT desk",
            "Post on social media",
            "Wait a week"
          ],
          "ans": 0,
          "kw": "via help@studyapp.edu"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Daily Tech Use",
          "questions": [
            {
              "q": "Which app or tool helps you most every day?",
              "tip": "Nêu tên loại công cụ + ích lợi.",
              "sample": "Calendar and note-taking apps help me stay organized and never miss important deadlines."
            },
            {
              "q": "Do you think AI helps students learn better?",
              "tip": "Nêu 1 lợi ích + 1 lưu ý.",
              "sample": "Yes, AI is great for quick explanations and feedback, as long as students still think for themselves."
            }
          ]
        },
        {
          "subtopic": "Online Safety",
          "questions": [
            {
              "q": "How do you protect your privacy online?",
              "tip": "Nêu 1–2 thói quen bảo mật.",
              "sample": "I use strong passwords, enable two-step verification, and avoid sharing personal info publicly."
            },
            {
              "q": "Should people take breaks from screens?",
              "tip": "Liên hệ sức khỏe mắt và tinh thần.",
              "sample": "Definitely. Stepping away from screens reduces eye strain and helps you sleep much better."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a useful piece of technology or app you use regularly.",
        "bullets": [
          "What it is",
          "How often you use it",
          "What features make it efficient",
          "How it has improved your routine"
        ],
        "sample": "A very useful tool I use daily is a language-learning web app. I practice for about 30 minutes each evening using flashcards and audio exercises. It makes review efficient and tracks my progress automatically, helping me stay consistent with English."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Automation / handle / repetitive tasks / save time.",
        "sample": "Automation handles repetitive tasks and saves time.",
        "hint": "Chủ ngữ số ít 'handles... saves'"
      },
      {
        "cues": "Always / review / privacy settings / before / share data.",
        "sample": "Always review your privacy settings before sharing data.",
        "hint": "before + V-ing"
      },
      {
        "cues": "Digital literacy / help / students / verify / sources.",
        "sample": "Digital literacy helps students verify online sources.",
        "hint": "help + O + V"
      },
      {
        "cues": "AI tools / make / vocabulary review / efficient.",
        "sample": "AI tools make vocabulary review more efficient.",
        "hint": "make + O + adj"
      },
      {
        "cues": "You / should / not / share / API keys / publicly.",
        "sample": "You should not share API keys publicly.",
        "hint": "should not + V"
      },
      {
        "cues": "Technology / work / best / clear human goals.",
        "sample": "Technology works best with clear human goals.",
        "hint": "Chủ ngữ số ít 'works'"
      }
    ]
  },
  "Health & Lifestyle": {
    "extraVocab": [
      {
        "word": "Nutrition",
        "ipa": "/njuːˈtrɪʃ.ən/",
        "meaning": "Dinh dưỡng",
        "example": "Good nutrition gives your body steady energy all day."
      },
      {
        "word": "Hydrated",
        "ipa": "/ˈhaɪ.dreɪ.tɪd/",
        "meaning": "Đủ nước",
        "example": "Drink water regularly to stay hydrated in hot weather."
      },
      {
        "word": "Posture",
        "ipa": "/ˈpɒs.tʃər/",
        "meaning": "Tư thế ngồi/đứng",
        "example": "Proper desk posture prevents neck and back pain."
      },
      {
        "word": "Mental health",
        "ipa": "/ˌmen.təl ˈhelθ/",
        "meaning": "Sức khỏe tinh thần",
        "example": "Talking with trusted friends supports your mental health."
      },
      {
        "word": "Check-up",
        "ipa": "/ˈtʃek.ʌp/",
        "meaning": "Khám sức khỏe định kỳ",
        "example": "An annual medical check-up catches problems early."
      }
    ],
    "cloze": {
      "title": "Simple Pillars of a Healthy Lifestyle",
      "text": "Good health comes from small habits repeated daily. Balanced {{1}} with plenty of vegetables gives you steady energy. Drinking enough water keeps you {{2}}, especially in warm weather. If you work at a desk, checking your {{3}} every hour prevents back pain. Remember that {{4}} is just as important as fitness—good sleep, hobbies, and an annual {{5}} help you stay {{6}} for years.",
      "blanks": [
        {
          "id": 1,
          "answer": "nutrition",
          "exp": "'Balanced nutrition' = dinh dưỡng cân đối."
        },
        {
          "id": 2,
          "answer": "hydrated",
          "exp": "'keeps you hydrated' = giữ đủ nước."
        },
        {
          "id": 3,
          "answer": "posture",
          "exp": "'your posture' = tư thế của bạn."
        },
        {
          "id": 4,
          "answer": "mental health",
          "exp": "'mental health' = sức khỏe tinh thần."
        },
        {
          "id": 5,
          "answer": "check-up",
          "exp": "'annual check-up' = khám sức khỏe hằng năm."
        },
        {
          "id": 6,
          "answer": "strong",
          "exp": "'stay strong' = luôn khỏe mạnh."
        }
      ],
      "bank": [
        "nutrition",
        "hydrated",
        "posture",
        "mental health",
        "check-up",
        "strong"
      ]
    },
    "errorId": [
      {
        "sentence": "You (A) should (B) drinks (C) at least two liters of (D) water daily.",
        "options": [
          "A. should",
          "B. drinks",
          "C. at least",
          "D. water"
        ],
        "ans": 1,
        "fix": "drink",
        "exp": "Sau 'should' dùng động từ nguyên mẫu 'drink'."
      },
      {
        "sentence": "Eating (A) fresh vegetables (B) are (C) important for (D) nutrition.",
        "options": [
          "A. Eating",
          "B. are",
          "C. important",
          "D. nutrition"
        ],
        "ans": 1,
        "fix": "is",
        "exp": "Danh động từ 'Eating fresh vegetables' số ít → 'is'."
      },
      {
        "sentence": "He (A) suffers (B) of (C) back pain due to (D) poor posture.",
        "options": [
          "A. suffers",
          "B. of",
          "C. back pain",
          "D. poor"
        ],
        "ans": 1,
        "fix": "from",
        "exp": "Cụm chuẩn: 'suffer from + bệnh'."
      },
      {
        "sentence": "Getting (A) enough sleep (B) improve (C) focus and (D) mood.",
        "options": [
          "A. Getting",
          "B. improve",
          "C. focus",
          "D. mood"
        ],
        "ans": 1,
        "fix": "improves",
        "exp": "'Getting enough sleep' số ít → 'improves'."
      },
      {
        "sentence": "She (A) goes (B) for a annual (C) check-up every (D) October.",
        "options": [
          "A. goes",
          "B. a annual",
          "C. check-up",
          "D. October"
        ],
        "ans": 1,
        "fix": "an annual",
        "exp": "'annual' bắt đầu bằng nguyên âm nên dùng 'an'."
      },
      {
        "sentence": "Too (A) many (B) sugar can harm (C) your teeth and (D) energy.",
        "options": [
          "A. many",
          "B. sugar",
          "C. harm",
          "D. energy"
        ],
        "ans": 0,
        "fix": "much",
        "exp": "'sugar' không đếm được nên dùng 'much'."
      },
      {
        "sentence": "Walking (A) after dinner (B) help (C) with (D) digestion.",
        "options": [
          "A. Walking",
          "B. help",
          "C. with",
          "D. digestion"
        ],
        "ans": 1,
        "fix": "helps",
        "exp": "'Walking after dinner' số ít → 'helps'."
      },
      {
        "sentence": "Don’t (A) stay (B) up too (C) lately before (D) exams.",
        "options": [
          "A. stay",
          "B. up",
          "C. lately",
          "D. before"
        ],
        "ans": 2,
        "fix": "late",
        "exp": "'stay up late' = thức khuya ('lately' nghĩa là gần đây)."
      }
    ],
    "listen3": {
      "title": "Health Check-up Appointment",
      "instruction": "Nghe cuộc gọi đặt lịch khám sức khỏe và điền chỗ trống.",
      "script": "Nurse: Good morning, Binh Minh Clinic. Caller: Hi, I’d like to book an annual health check-up. Nurse: Sure! May I have your name and preferred day? Caller: My name is Thanh Nguyen, and Thursday morning works best. Nurse: We have a slot at 8:30 a.m. in Room 105. Please don’t eat breakfast for 8 hours before the blood test. Caller: Got it, thank you!",
      "formTitle": "BINH MINH CLINIC — APPOINTMENT",
      "fields": [
        {
          "label": "Patient:",
          "before": "Thanh ",
          "after": "",
          "ans": [
            "nguyen"
          ],
          "displayAns": "Nguyen"
        },
        {
          "label": "Service:",
          "before": "Annual ",
          "after": "",
          "ans": [
            "check-up",
            "checkup"
          ],
          "displayAns": "check-up"
        },
        {
          "label": "Day:",
          "before": "",
          "after": " morning",
          "ans": [
            "thursday"
          ],
          "displayAns": "Thursday"
        },
        {
          "label": "Time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "8:30",
            "8.30",
            "eight thirty"
          ],
          "displayAns": "8:30"
        },
        {
          "label": "Room:",
          "before": "Room ",
          "after": "",
          "ans": [
            "105"
          ],
          "displayAns": "105"
        }
      ]
    },
    "read3": {
      "title": "Wellness Center Class Flyer",
      "docType": "ADVERTISEMENT",
      "docHeader": "BALANCE WELLNESS CENTER — HEALTHY HABITS",
      "docBody": [
        "Weekly Classes: Gentle Yoga (Tue/Thu 6:00 p.m.), Stretch & Posture (Sat 8:30 a.m.).",
        "Nutrition Talk: Free 45-minute seminar every first Sunday of the month at 9:30 a.m.",
        "Trial Offer: First week is 50% off for new members who register online.",
        "Bring a water bottle and wear comfortable athletic clothes."
      ],
      "docFooter": "Location: 18 Nguyen Hue Street | Hotline: 0277-888-999.",
      "questions": [
        {
          "q": "When is the Stretch & Posture class held?",
          "options": [
            "Saturday 8:30 a.m.",
            "Tuesday 6:00 p.m.",
            "Sunday 9:30 a.m.",
            "Thursday 6:00 p.m."
          ],
          "ans": 0,
          "kw": "Sat 8:30 a.m."
        },
        {
          "q": "How much is the monthly Nutrition Talk seminar?",
          "options": [
            "Free",
            "50,000 VND",
            "50% off",
            "100,000 VND"
          ],
          "ans": 0,
          "kw": "Free 45-minute seminar"
        },
        {
          "q": "What discount do new members receive in their first week?",
          "options": [
            "50% off",
            "20% off",
            "Free month",
            "Free yoga mat"
          ],
          "ans": 0,
          "kw": "First week is 50% off"
        },
        {
          "q": "What should visitors bring?",
          "options": [
            "A water bottle",
            "A medical report",
            "Lunch box",
            "Membership photo"
          ],
          "ans": 0,
          "kw": "Bring a water bottle"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Healthy Habits",
          "questions": [
            {
              "q": "What do you do to stay healthy?",
              "tip": "Nêu 2 thói quen: ăn uống/vận động/ngủ.",
              "sample": "I try to drink plenty of water, eat more vegetables, and go for a short walk every evening."
            },
            {
              "q": "Do you get enough sleep on weekdays?",
              "tip": "Trả lời thật + cách cải thiện.",
              "sample": "Usually about seven hours, though I want to stop scrolling my phone before bedtime."
            }
          ]
        },
        {
          "subtopic": "Stress & Balance",
          "questions": [
            {
              "q": "How do you manage stress?",
              "tip": "Nêu 1 hoạt động thực tế.",
              "sample": "Deep breathing, light stretching, and talking with family help me calm down quickly."
            },
            {
              "q": "Why are regular check-ups important?",
              "tip": "Phát hiện sớm, yên tâm.",
              "sample": "They help catch small health issues early before they become serious."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a healthy change you made or want to make in your lifestyle.",
        "bullets": [
          "What the change is",
          "Why you decided to make it",
          "How you practice it regularly",
          "What positive results you notice"
        ],
        "sample": "A healthy change I made recently is keeping a water bottle on my desk and cutting down on sugary drinks. I noticed I often felt tired in the afternoon. Now I feel much more hydrated, focused, and energetic throughout the day."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Good nutrition / give / body / steady energy.",
        "sample": "Good nutrition gives your body steady energy.",
        "hint": "Chủ ngữ số ít 'gives'"
      },
      {
        "cues": "Drink / water / regularly / stay hydrated.",
        "sample": "Drink water regularly to stay hydrated.",
        "hint": "Câu mệnh lệnh + to V"
      },
      {
        "cues": "Proper posture / prevent / neck / back pain.",
        "sample": "Proper posture prevents neck and back pain.",
        "hint": "Chủ ngữ số ít 'prevents'"
      },
      {
        "cues": "Talking / friends / support / mental health.",
        "sample": "Talking with friends supports mental health.",
        "hint": "Danh động từ số ít 'supports'"
      },
      {
        "cues": "Annual check-up / help / catch / problems early.",
        "sample": "An annual check-up helps catch problems early.",
        "hint": "Chủ ngữ số ít 'helps'"
      },
      {
        "cues": "We / should / sleep / seven / eight hours / night.",
        "sample": "We should sleep seven to eight hours a night.",
        "hint": "should + V nguyên mẫu"
      }
    ]
  },
  "Workplace (Công sở)": {
    "extraVocab": [
      {
        "word": "Agenda",
        "ipa": "/əˈdʒen.də/",
        "meaning": "Chương trình cuộc họp",
        "example": "Please read the meeting agenda before 9:00 a.m."
      },
      {
        "word": "Confirm",
        "ipa": "/kənˈfɜːm/",
        "meaning": "Xác nhận",
        "example": "Could you confirm your attendance by email today?"
      },
      {
        "word": "Follow up",
        "ipa": "/ˈfɒl.əʊ ʌp/",
        "meaning": "Theo dõi, nhắc lại",
        "example": "I will follow up with the client tomorrow morning."
      },
      {
        "word": "Extension",
        "ipa": "/ɪkˈsten.ʃən/",
        "meaning": "Gia hạn (hạn chót) / số máy lẻ",
        "example": "May I request a short extension until Friday noon?"
      },
      {
        "word": "Attach",
        "ipa": "/əˈtætʃ/",
        "meaning": "Đính kèm (tệp)",
        "example": "Please find the updated budget attached to this email."
      }
    ],
    "cloze": {
      "title": "Running a Smooth Office Meeting",
      "text": "Before every team call, the leader sends a brief {{1}} so everyone knows what to prepare. Colleagues reply quickly to {{2}} their attendance. If a task needs extra time, it is polite to ask for a short {{3}} early. After the call, be sure to {{4}} the final slides to a summary email and {{5}} with anyone who missed the {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "agenda",
          "exp": "'brief agenda' = chương trình họp ngắn gọn."
        },
        {
          "id": 2,
          "answer": "confirm",
          "exp": "'confirm their attendance' = xác nhận tham dự."
        },
        {
          "id": 3,
          "answer": "extension",
          "exp": "'short extension' = gia hạn ngắn."
        },
        {
          "id": 4,
          "answer": "attach",
          "exp": "'attach the final slides' = đính kèm slide."
        },
        {
          "id": 5,
          "answer": "follow up",
          "exp": "'follow up with' = liên hệ theo dõi tiếp."
        },
        {
          "id": 6,
          "answer": "meeting",
          "exp": "'missed the meeting' = lỡ cuộc họp."
        }
      ],
      "bank": [
        "agenda",
        "confirm",
        "extension",
        "attach",
        "follow up",
        "meeting"
      ]
    },
    "errorId": [
      {
        "sentence": "I (A) have (B) attach (C) the updated file (D) to this email.",
        "options": [
          "A. have",
          "B. attach",
          "C. updated file",
          "D. to"
        ],
        "ans": 1,
        "fix": "attached",
        "exp": "Hiện tại hoàn thành: 'have + V3/ed' ('attached')."
      },
      {
        "sentence": "Could you (A) confirms (B) the meeting time (C) for (D) tomorrow?",
        "options": [
          "A. confirms",
          "B. meeting time",
          "C. for",
          "D. tomorrow"
        ],
        "ans": 0,
        "fix": "confirm",
        "exp": "Sau 'Could you' dùng nguyên mẫu 'confirm'."
      },
      {
        "sentence": "Let’s (A) go over (B) the agenda (C) on (D) ten thirty.",
        "options": [
          "A. go over",
          "B. agenda",
          "C. on",
          "D. ten thirty"
        ],
        "ans": 2,
        "fix": "at",
        "exp": "Trước giờ cụ thể dùng 'at'."
      },
      {
        "sentence": "She (A) will follow (B) up (C) at the client (D) next week.",
        "options": [
          "A. will",
          "B. follow up",
          "C. at",
          "D. next week"
        ],
        "ans": 2,
        "fix": "with",
        "exp": "Cụm đúng: 'follow up with someone'."
      },
      {
        "sentence": "We (A) needs (B) to reschedule (C) the call to (D) Friday.",
        "options": [
          "A. needs",
          "B. reschedule",
          "C. call",
          "D. Friday"
        ],
        "ans": 0,
        "fix": "need",
        "exp": "'We' đi với 'need'."
      },
      {
        "sentence": "Thank you (A) for (B) reply (C) so (D) quickly.",
        "options": [
          "A. Thank",
          "B. for",
          "C. reply",
          "D. quickly"
        ],
        "ans": 2,
        "fix": "replying",
        "exp": "Sau giới từ 'for' dùng V-ing ('replying')."
      },
      {
        "sentence": "The office (A) printer (B) don’t (C) work this (D) morning.",
        "options": [
          "A. printer",
          "B. don’t",
          "C. work",
          "D. morning"
        ],
        "ans": 1,
        "fix": "doesn’t",
        "exp": "'The office printer' số ít → 'doesn’t'."
      },
      {
        "sentence": "Please (A) arrives (B) five minutes (C) before the (D) presentation.",
        "options": [
          "A. arrives",
          "B. five minutes",
          "C. before",
          "D. presentation"
        ],
        "ans": 0,
        "fix": "arrive",
        "exp": "Câu yêu cầu dùng nguyên mẫu 'arrive'."
      }
    ],
    "listen3": {
      "title": "Meeting Room Reschedule Call",
      "instruction": "Nghe cuộc gọi đổi lịch phòng họp và điền vào ghi chú.",
      "script": "Staff: Hi David, this is Mai from Sales. We need to move this afternoon’s client call from 2:00 p.m. to 3:30 p.m. David: No problem. Which room are we using? Staff: Conference Room 4 on Floor 2. I’ve booked it for 1 hour and will send the updated agenda to 6 attendees. David: Great, thanks for confirming!",
      "formTitle": "MEETING UPDATE — OFFICE NOTE",
      "fields": [
        {
          "label": "New time:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "3:30",
            "3.30",
            "three thirty"
          ],
          "displayAns": "3:30"
        },
        {
          "label": "Room:",
          "before": "Conference Room ",
          "after": "",
          "ans": [
            "4",
            "four"
          ],
          "displayAns": "4"
        },
        {
          "label": "Floor:",
          "before": "Floor ",
          "after": "",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Duration:",
          "before": "",
          "after": " hour",
          "ans": [
            "1",
            "one"
          ],
          "displayAns": "1"
        },
        {
          "label": "Attendees:",
          "before": "",
          "after": " people",
          "ans": [
            "6",
            "six"
          ],
          "displayAns": "6"
        }
      ]
    },
    "read3": {
      "title": "Office Visitor Check-in Notice",
      "docType": "NOTICE",
      "docHeader": "PEARL TOWER — VISITOR GUIDELINES",
      "docBody": [
        "All guests must sign in at the Ground Floor reception desk and wear a visitor badge.",
        "Office Hours: Monday – Friday, 8:00 a.m. – 5:30 p.m.",
        "Wi-Fi Access: Connect to 'Pearl-Guest'. Password is updated daily on the lobby screen.",
        "Deliveries and couriers should drop parcels at the Side Entrance loading bay."
      ],
      "docFooter": "Please return your visitor badge before leaving.",
      "questions": [
        {
          "q": "Where must guests sign in?",
          "options": [
            "Ground Floor reception desk",
            "Side Entrance",
            "Floor 2",
            "Loading bay"
          ],
          "ans": 0,
          "kw": "Ground Floor reception desk"
        },
        {
          "q": "Where can visitors find the daily Wi-Fi password?",
          "options": [
            "On the lobby screen",
            "On the badge",
            "At the loading bay",
            "By email only"
          ],
          "ans": 0,
          "kw": "on the lobby screen"
        },
        {
          "q": "Where should couriers leave parcels?",
          "options": [
            "Side Entrance loading bay",
            "Reception desk",
            "Conference Room 4",
            "Main stairs"
          ],
          "ans": 0,
          "kw": "Side Entrance loading bay"
        },
        {
          "q": "What must guests return before leaving?",
          "options": [
            "Visitor badge",
            "Wi-Fi password",
            "ID photo",
            "Delivery slip"
          ],
          "ans": 0,
          "kw": "return your visitor badge"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Daily Office Talk",
          "questions": [
            {
              "q": "How do you greet colleagues warmly in the morning?",
              "tip": "Dùng 1 câu mở đầu ngắn gọn, tự nhiên.",
              "sample": "I usually smile and say, 'Good morning! How’s your week going?' or 'Have you had coffee yet?'"
            },
            {
              "q": "How do you politely ask for help at work?",
              "tip": "Dùng 'Do you have a minute?' hoặc 'Could you...'.",
              "sample": "I’d say, 'Hi Linh, do you have a quick minute to check this slide for me when you’re free?'"
            }
          ]
        },
        {
          "subtopic": "Meetings & Deadlines",
          "questions": [
            {
              "q": "What makes a meeting effective?",
              "tip": "Nhấn mạnh agenda rõ và đúng giờ.",
              "sample": "Sending the agenda early, starting on time, and finishing with clear next steps."
            },
            {
              "q": "How do you respond if you need more time for a task?",
              "tip": "Báo sớm + đề xuất giờ nộp cụ thể.",
              "sample": "I inform my manager early and ask politely if I can submit it by Friday noon instead."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Update your colleague about a project task and suggest a quick meeting.",
        "bullets": [
          "Greet your colleague politely",
          "State what you have already finished",
          "Mention one item still in progress",
          "Suggest a specific time to review together"
        ],
        "sample": "Good morning, Minh. Just a quick update on the client presentation: I’ve already attached the updated price list and confirmed the venue. I’m still finishing the last two slides. Could we meet at 10:30 a.m. in Room 4 to review everything together?"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Please / read / meeting agenda / before / 9:00 a.m.",
        "sample": "Please read the meeting agenda before 9:00 a.m.",
        "hint": "Câu yêu cầu lịch sự"
      },
      {
        "cues": "Could / you / confirm / attendance / email?",
        "sample": "Could you confirm your attendance by email?",
        "hint": "by email"
      },
      {
        "cues": "I / will / follow up / client / tomorrow.",
        "sample": "I will follow up with the client tomorrow.",
        "hint": "follow up with"
      },
      {
        "cues": "May / I / request / short extension / Friday?",
        "sample": "May I request a short extension until Friday?",
        "hint": "request + a + until"
      },
      {
        "cues": "Please / find / budget / attach / email.",
        "sample": "Please find the budget attached to this email.",
        "hint": "attached to"
      },
      {
        "cues": "Let’s / review / slides / together / ten thirty.",
        "sample": "Let’s review the slides together at ten thirty.",
        "hint": "Let’s + V + at"
      }
    ]
  },
  "School & Campus (Trường học)": {
    "extraVocab": [
      {
        "word": "Assignment",
        "ipa": "/əˈsaɪn.mənt/",
        "meaning": "Bài tập về nhà/đồ án",
        "example": "Our reading assignment is due next Monday morning."
      },
      {
        "word": "Absent",
        "ipa": "/ˈæb.sənt/",
        "meaning": "Vắng mặt",
        "example": "Minh was absent yesterday because of a mild fever."
      },
      {
        "word": "Borrow",
        "ipa": "/ˈbɒr.əʊ/",
        "meaning": "Mượn",
        "example": "Students may borrow up to five books at a time."
      },
      {
        "word": "Handout",
        "ipa": "/ˈhænd.aʊt/",
        "meaning": "Tài liệu phát tay",
        "example": "The teacher shared a summary handout before the quiz."
      },
      {
        "word": "Permission",
        "ipa": "/pəˈmɪʃ.ən/",
        "meaning": "Sự cho phép",
        "example": "Please ask permission before recording the lecture."
      }
    ],
    "cloze": {
      "title": "Classroom Etiquette & Study Tips",
      "text": "Being prepared helps every class run smoothly. Always bring your notebook and keep each printed {{1}} in a folder. If you are {{2}} from class, ask a classmate for notes so you won’t fall behind on the weekly {{3}}. When you need extra references, you can {{4}} textbooks from the library—just remember to ask {{5}} before borrowing rare {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "handout",
          "exp": "'printed handout' = tài liệu phát tay."
        },
        {
          "id": 2,
          "answer": "absent",
          "exp": "'absent from class' = vắng học."
        },
        {
          "id": 3,
          "answer": "assignment",
          "exp": "'weekly assignment' = bài tập hằng tuần."
        },
        {
          "id": 4,
          "answer": "borrow",
          "exp": "'borrow textbooks' = mượn sách."
        },
        {
          "id": 5,
          "answer": "permission",
          "exp": "'ask permission' = xin phép."
        },
        {
          "id": 6,
          "answer": "materials",
          "exp": "'rare materials' = tài liệu hiếm."
        }
      ],
      "bank": [
        "handout",
        "absent",
        "assignment",
        "borrow",
        "permission",
        "materials"
      ]
    },
    "errorId": [
      {
        "sentence": "May I (A) borrows (B) your dictionary (C) for five (D) minutes?",
        "options": [
          "A. borrows",
          "B. dictionary",
          "C. for",
          "D. minutes"
        ],
        "ans": 0,
        "fix": "borrow",
        "exp": "Sau 'May I' dùng nguyên mẫu 'borrow'."
      },
      {
        "sentence": "She (A) was absent (B) of (C) class yesterday (D) afternoon.",
        "options": [
          "A. was",
          "B. of",
          "C. yesterday",
          "D. afternoon"
        ],
        "ans": 1,
        "fix": "from",
        "exp": "Cụm chuẩn: 'absent from class'."
      },
      {
        "sentence": "The assignment (A) are (B) due on (C) Wednesday (D) morning.",
        "options": [
          "A. are",
          "B. due",
          "C. Wednesday",
          "D. morning"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "'The assignment' số ít → 'is'."
      },
      {
        "sentence": "Students (A) should (B) brings (C) their ID cards (D) to the exam.",
        "options": [
          "A. should",
          "B. brings",
          "C. ID cards",
          "D. exam"
        ],
        "ans": 1,
        "fix": "bring",
        "exp": "Sau 'should' dùng nguyên mẫu 'bring'."
      },
      {
        "sentence": "He (A) ask (B) the teacher (C) to repeat the (D) instructions.",
        "options": [
          "A. ask",
          "B. teacher",
          "C. repeat",
          "D. instructions"
        ],
        "ans": 0,
        "fix": "asked / asks",
        "exp": "Ngôi thứ 3 số ít cần 'asks' (hiện tại) hoặc 'asked' (quá khứ)."
      },
      {
        "sentence": "Can you (A) help me (B) checking (C) this grammar (D) exercise?",
        "options": [
          "A. help",
          "B. checking",
          "C. grammar",
          "D. exercise"
        ],
        "ans": 1,
        "fix": "check / to check",
        "exp": "'help sb (to) V'."
      },
      {
        "sentence": "There (A) is (B) no seats left (C) in the front (D) row.",
        "options": [
          "A. is",
          "B. seats",
          "C. front",
          "D. row"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "'no seats' số nhiều → 'are'."
      },
      {
        "sentence": "Don’t (A) forget (B) submitting (C) your homework (D) tonight.",
        "options": [
          "A. forget",
          "B. submitting",
          "C. homework",
          "D. tonight"
        ],
        "ans": 1,
        "fix": "to submit",
        "exp": "Nhắc việc chưa làm: 'forget to + V'."
      }
    ],
    "listen3": {
      "title": "Library Book Checkout",
      "instruction": "Nghe hội thoại mượn sách tại thư viện và điền thông tin.",
      "script": "Librarian: Hello, how can I help you? Student: I’d like to borrow this English grammar book. My name is Duc Tran. Librarian: Sure, may I scan your student card? That book is due back in 14 days, on May 22. Student: Could I renew it online if I need more time? Librarian: Yes, just log in to the library website before the due date.",
      "formTitle": "LIBRARY CHECKOUT SLIP",
      "fields": [
        {
          "label": "Borrower:",
          "before": "Duc ",
          "after": "",
          "ans": [
            "tran"
          ],
          "displayAns": "Tran"
        },
        {
          "label": "Book type:",
          "before": "English ",
          "after": " book",
          "ans": [
            "grammar"
          ],
          "displayAns": "grammar"
        },
        {
          "label": "Loan period:",
          "before": "",
          "after": " days",
          "ans": [
            "14",
            "fourteen"
          ],
          "displayAns": "14"
        },
        {
          "label": "Due date:",
          "before": "May ",
          "after": "",
          "ans": [
            "22"
          ],
          "displayAns": "22"
        },
        {
          "label": "Renew method:",
          "before": "",
          "after": " website",
          "ans": [
            "online",
            "library"
          ],
          "displayAns": "online"
        }
      ]
    },
    "read3": {
      "title": "Exam Room Rules Notice",
      "docType": "INSTRUCTIONS",
      "docHeader": "MIDTERM EXAM — ROOM INSTRUCTIONS",
      "docBody": [
        "Arrive at least 15 minutes before the exam starts. Bring your valid student ID card.",
        "Allowed Items: Blue or black pens, pencil, eraser, and a clear water bottle.",
        "Mobile phones, smartwatches, and notes must be turned off and placed in your bag at the front.",
        "No student may leave the room during the first 30 minutes of the test."
      ],
      "docFooter": "Raise your hand quietly if you need extra answer paper.",
      "questions": [
        {
          "q": "How early should students arrive?",
          "options": [
            "15 minutes early",
            "30 minutes early",
            "5 minutes early",
            "1 hour early"
          ],
          "ans": 0,
          "kw": "at least 15 minutes before"
        },
        {
          "q": "What kind of water bottle is allowed?",
          "options": [
            "Clear bottle",
            "Metal flask",
            "Any bottle",
            "None"
          ],
          "ans": 0,
          "kw": "clear water bottle"
        },
        {
          "q": "Where must mobile phones be kept?",
          "options": [
            "In bags at the front",
            "In pockets",
            "On desks",
            "At the library"
          ],
          "ans": 0,
          "kw": "placed in your bag at the front"
        },
        {
          "q": "When is leaving the room NOT allowed?",
          "options": [
            "During the first 30 minutes",
            "After 1 hour",
            "Before the exam",
            "During break"
          ],
          "ans": 0,
          "kw": "during the first 30 minutes"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Asking for Help in Class",
          "questions": [
            {
              "q": "What do you say when you don’t understand the teacher?",
              "tip": "Dùng mẫu câu lịch sự.",
              "sample": "Excuse me, could you please explain that example one more time?"
            },
            {
              "q": "How do you ask a classmate for yesterday’s notes?",
              "tip": "Nói rõ lý do ngắn và cảm ơn.",
              "sample": "Hi An, I was absent yesterday. Could I take a quick photo of your notes after class?"
            }
          ]
        },
        {
          "subtopic": "Library & Rules",
          "questions": [
            {
              "q": "Why should students ask permission before leaving class early?",
              "tip": "Thể hiện sự tôn trọng.",
              "sample": "It shows respect to the teacher and lets them note your attendance properly."
            },
            {
              "q": "Do you often use the campus library?",
              "tip": "Trả lời gắn thói quen.",
              "sample": "Yes, I go there to borrow textbooks and revise quietly before midterm exams."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Speak with your lecturer to ask for a short extension on an assignment.",
        "bullets": [
          "Greet the lecturer politely",
          "Explain the reason clearly and briefly",
          "Ask for a specific new deadline",
          "Thank the lecturer for understanding"
        ],
        "sample": "Good afternoon, Professor. I’m sorry to bother you, but I missed two days of study due to a fever. Would it be possible to have a two-day extension and submit my assignment on Wednesday morning? Thank you very much for considering my request."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Reading assignment / be / due / Monday morning.",
        "sample": "Our reading assignment is due next Monday morning.",
        "hint": "be due + thời gian"
      },
      {
        "cues": "Minh / be / absent / yesterday / mild fever.",
        "sample": "Minh was absent yesterday because of a mild fever.",
        "hint": "because of + N"
      },
      {
        "cues": "Students / may / borrow / five books / library.",
        "sample": "Students may borrow five books from the library.",
        "hint": "borrow A from B"
      },
      {
        "cues": "Teacher / share / summary handout / before quiz.",
        "sample": "The teacher shared a summary handout before the quiz.",
        "hint": "Quá khứ đơn"
      },
      {
        "cues": "Ask / permission / before / record / lecture.",
        "sample": "Ask permission before recording the lecture.",
        "hint": "before + V-ing"
      },
      {
        "cues": "Could / you / repeat / instructions / slowly?",
        "sample": "Could you repeat the instructions more slowly?",
        "hint": "Could you + V"
      }
    ]
  },
  "Supermarket & Market (Siêu thị & Chợ)": {
    "extraVocab": [
      {
        "word": "Aisle",
        "ipa": "/aɪl/",
        "meaning": "Lối đi giữa các kệ hàng",
        "example": "Breakfast cereal is in aisle four next to the milk."
      },
      {
        "word": "Expiry date",
        "ipa": "/ɪkˈspaɪə.ri deɪt/",
        "meaning": "Hạn sử dụng",
        "example": "Always check the expiry date on dairy products."
      },
      {
        "word": "Cashier",
        "ipa": "/kæʃˈɪər/",
        "meaning": "Thu ngân",
        "example": "Please show your loyalty card to the cashier."
      },
      {
        "word": "Discount",
        "ipa": "/ˈdɪs.kaʊnt/",
        "meaning": "Giảm giá",
        "example": "These apples have a 15% discount today."
      },
      {
        "word": "Reusable bag",
        "ipa": "/ˌriːˈjuː.zə.bəl bæɡ/",
        "meaning": "Túi tái sử dụng",
        "example": "Bringing a reusable bag helps reduce plastic waste."
      }
    ],
    "cloze": {
      "title": "A Quick Trip to the Supermarket",
      "text": "When shopping for groceries, I always bring a {{1}} to save plastic. First, I walk down each {{2}} with my shopping list. Near the dairy fridge, I check the {{3}} on every carton of milk. Today, fresh oranges have a 20% {{4}}, so I picked up two kilos. At the checkout, the friendly {{5}} scanned my items and asked if I wanted to pay by card or {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "reusable bag",
          "exp": "'a reusable bag' = túi tái sử dụng."
        },
        {
          "id": 2,
          "answer": "aisle",
          "exp": "'each aisle' = mỗi lối đi giữa kệ hàng."
        },
        {
          "id": 3,
          "answer": "expiry date",
          "exp": "'expiry date' = hạn sử dụng."
        },
        {
          "id": 4,
          "answer": "discount",
          "exp": "'20% discount' = giảm giá 20%."
        },
        {
          "id": 5,
          "answer": "cashier",
          "exp": "'friendly cashier' = nhân viên thu ngân."
        },
        {
          "id": 6,
          "answer": "cash",
          "exp": "'by card or cash' = bằng thẻ hoặc tiền mặt."
        }
      ],
      "bank": [
        "reusable bag",
        "aisle",
        "expiry date",
        "discount",
        "cashier",
        "cash"
      ]
    },
    "errorId": [
      {
        "sentence": "Excuse me, (A) where (B) is (C) the fresh vegetables (D) located?",
        "options": [
          "A. where",
          "B. is",
          "C. vegetables",
          "D. located"
        ],
        "ans": 1,
        "fix": "are",
        "exp": "'fresh vegetables' số nhiều → 'are'."
      },
      {
        "sentence": "How (A) much (B) eggs do we (C) need for the (D) cake?",
        "options": [
          "A. much",
          "B. eggs",
          "C. need",
          "D. cake"
        ],
        "ans": 0,
        "fix": "many",
        "exp": "'eggs' đếm được số nhiều → 'How many'."
      },
      {
        "sentence": "These mangoes (A) looks (B) fresh (C) and very (D) sweet.",
        "options": [
          "A. looks",
          "B. fresh",
          "C. and",
          "D. sweet"
        ],
        "ans": 0,
        "fix": "look",
        "exp": "'These mangoes' số nhiều → 'look'."
      },
      {
        "sentence": "Can (A) I have (B) two kilo (C) of rice, (D) please?",
        "options": [
          "A. have",
          "B. two kilo",
          "C. of rice",
          "D. please"
        ],
        "ans": 1,
        "fix": "two kilos",
        "exp": "Sau 'two' danh từ phải ở số nhiều 'kilos'."
      },
      {
        "sentence": "Don’t (A) forget (B) checking (C) the expiry (D) date.",
        "options": [
          "A. forget",
          "B. checking",
          "C. expiry",
          "D. date"
        ],
        "ans": 1,
        "fix": "to check",
        "exp": "Nhắc việc chưa làm: 'forget to check'."
      },
      {
        "sentence": "She (A) pays (B) by (C) cash at the (D) market.",
        "options": [
          "A. pays",
          "B. by",
          "C. cash",
          "D. market"
        ],
        "ans": 1,
        "fix": "in",
        "exp": "Chuẩn ngữ pháp: 'pay in cash' (hoặc 'pay by card')."
      },
      {
        "sentence": "There (A) isn’t (B) any (C) milk (D) left on the shelf?",
        "options": [
          "A. isn’t",
          "B. any",
          "C. milk",
          "D. shelf"
        ],
        "ans": 0,
        "fix": "Is there",
        "exp": "Câu hỏi cần đảo trợ động từ 'Is there any milk left?'."
      },
      {
        "sentence": "Could (A) you (B) lowering the (C) price a (D) little?",
        "options": [
          "A. you",
          "B. lowering",
          "C. price",
          "D. little"
        ],
        "ans": 1,
        "fix": "lower",
        "exp": "Sau 'Could you' dùng nguyên mẫu 'lower'."
      }
    ],
    "listen3": {
      "title": "Grocery Delivery Order",
      "instruction": "Nghe đơn đặt giao hàng siêu thị và điền thông tin.",
      "script": "Staff: FreshMart Delivery, how can I help? Customer: Hi, I’d like to order groceries for delivery today. I need 2 kilos of apples, 1 carton of milk, and 1 loaf of brown bread. Staff: Sure! May I have your delivery address? Customer: 28 Nguyen Trai Street. Could it arrive around 5:00 p.m.? Staff: Yes, the total including delivery is 165,000 dong.",
      "formTitle": "FRESHMART — DELIVERY ORDER",
      "fields": [
        {
          "label": "Apples:",
          "before": "",
          "after": " kilos",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Bread type:",
          "before": "1 loaf of ",
          "after": " bread",
          "ans": [
            "brown"
          ],
          "displayAns": "brown"
        },
        {
          "label": "Address:",
          "before": "28 Nguyen ",
          "after": " Street",
          "ans": [
            "trai"
          ],
          "displayAns": "Trai"
        },
        {
          "label": "Delivery time:",
          "before": "",
          "after": " p.m.",
          "ans": [
            "5:00",
            "5",
            "five"
          ],
          "displayAns": "5:00"
        },
        {
          "label": "Total:",
          "before": "",
          "after": " VND",
          "ans": [
            "165,000",
            "165000"
          ],
          "displayAns": "165,000"
        }
      ]
    },
    "read3": {
      "title": "Supermarket Weekly Promotion Flyer",
      "docType": "ADVERTISEMENT",
      "docHeader": "SUNMART — FRESH DEALS THIS WEEK",
      "docBody": [
        "Buy 1 Get 1 Free: Selected Greek yogurt cups (valid through Sunday).",
        "Evening Bakery Discount: 40% off all freshly baked bread after 7:30 p.m.",
        "Member Bonus: Earn double points every Wednesday when you bring a reusable bag.",
        "Customer Service Desk: Open daily from 8:00 a.m. to 9:00 p.m. near Exit A."
      ],
      "docFooter": "Free parking for 2 hours with receipts over 150,000 VND.",
      "questions": [
        {
          "q": "When is freshly baked bread 40% off?",
          "options": [
            "After 7:30 p.m.",
            "Before 8:00 a.m.",
            "Wednesdays only",
            "Weekends only"
          ],
          "ans": 0,
          "kw": "after 7:30 p.m."
        },
        {
          "q": "How can members earn double points on Wednesdays?",
          "options": [
            "Bring a reusable bag",
            "Buy yogurt",
            "Spend 150,000 VND",
            "Visit Exit A"
          ],
          "ans": 0,
          "kw": "bring a reusable bag"
        },
        {
          "q": "Which item has a Buy 1 Get 1 Free offer?",
          "options": [
            "Greek yogurt cups",
            "All bread",
            "Fresh oranges",
            "Milk cartons"
          ],
          "ans": 0,
          "kw": "Selected Greek yogurt cups"
        },
        {
          "q": "How do shoppers get 2 hours of free parking?",
          "options": [
            "Receipts over 150,000 VND",
            "Show a reusable bag",
            "Shop after 7:30 p.m.",
            "Ask Exit A"
          ],
          "ans": 0,
          "kw": "receipts over 150,000 VND"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Shopping at Markets",
          "questions": [
            {
              "q": "Do you prefer shopping at a supermarket or a local market?",
              "tip": "So sánh giá cố định vs. đồ tươi sống.",
              "sample": "I like local markets for fresh fruit and herbs, and supermarkets for packaged goods with fixed prices."
            },
            {
              "q": "How do you ask where an item is in a store?",
              "tip": "Dùng mẫu câu lịch sự ngắn gọn.",
              "sample": "I’d ask, 'Excuse me, could you tell me which aisle the cooking oil is in?'"
            }
          ]
        },
        {
          "subtopic": "Smart Buying",
          "questions": [
            {
              "q": "Do you check expiry dates before buying food?",
              "tip": "Khẳng định + nêu lý do an toàn.",
              "sample": "Always, especially for milk, yogurt, and bread, so everything stays fresh at home."
            },
            {
              "q": "Do you bring reusable bags when shopping?",
              "tip": "Nêu lợi ích môi trường.",
              "sample": "Yes, I keep two foldable cloth bags in my backpack to avoid plastic waste."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Ask a local market vendor about fresh fruit, bargain politely, and pay.",
        "bullets": [
          "Ask how much the fruit costs per kilo",
          "Check if it is fresh and sweet",
          "Politely ask for a small discount",
          "Thank the vendor and say how you will pay"
        ],
        "sample": "Hello! How much are these mangoes per kilo? They look very fresh. If I buy two kilos, could you do a slight discount? Great, thank you so much. Here’s the cash—keep the change!"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Breakfast cereal / be / aisle four / next to / milk.",
        "sample": "Breakfast cereal is in aisle four next to the milk.",
        "hint": "in aisle four"
      },
      {
        "cues": "Always / check / expiry date / dairy products.",
        "sample": "Always check the expiry date on dairy products.",
        "hint": "on + sản phẩm"
      },
      {
        "cues": "These apples / have / 15% discount / today.",
        "sample": "These apples have a 15% discount today.",
        "hint": "have a ... discount"
      },
      {
        "cues": "Bringing / reusable bag / help / reduce / waste.",
        "sample": "Bringing a reusable bag helps reduce waste.",
        "hint": "Danh động từ số ít 'helps'"
      },
      {
        "cues": "How much / be / one kilo / fresh oranges?",
        "sample": "How much is one kilo of fresh oranges?",
        "hint": "one kilo số ít 'is'"
      },
      {
        "cues": "Can / I / pay / card / checkout?",
        "sample": "Can I pay by card at the checkout?",
        "hint": "pay by card"
      }
    ]
  },
  "Restaurant & Cafe (Nhà hàng & Quán ăn)": {
    "extraVocab": [
      {
        "word": "Reservation",
        "ipa": "/ˌrez.əˈveɪ.ʃən/",
        "meaning": "Sự đặt bàn trước",
        "example": "We have a reservation for four under the name Minh."
      },
      {
        "word": "Starter",
        "ipa": "/ˈstɑː.tər/",
        "meaning": "Món khai vị",
        "example": "We ordered fresh spring rolls as a starter."
      },
      {
        "word": "Recommendation",
        "ipa": "/ˌrek.ə.menˈdeɪ.ʃən/",
        "meaning": "Lời gợi ý món ăn",
        "example": "Do you have any recommendations for vegetarians?"
      },
      {
        "word": "Spicy",
        "ipa": "/ˈspaɪ.si/",
        "meaning": "Cay",
        "example": "Could you make the noodle soup less spicy, please?"
      },
      {
        "word": "Bill",
        "ipa": "/bɪl/",
        "meaning": "Hóa đơn tính tiền",
        "example": "Excuse me, could we have the bill please?"
      }
    ],
    "cloze": {
      "title": "Ordering Comfortably at a Restaurant",
      "text": "When dining out on a busy evening, it is smart to make a {{1}} first. Once seated, you can ask the waiter for a {{2}} if you aren’t sure what to try. Many diners share a light {{3}} like salad or spring rolls before the main course. If you don’t like hot food, simply ask for it less {{4}}. At the end of the meal, smile and politely ask for the {{5}} and leave a quick {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "reservation",
          "exp": "'make a reservation' = đặt bàn trước."
        },
        {
          "id": 2,
          "answer": "recommendation",
          "exp": "'ask for a recommendation' = hỏi gợi ý món."
        },
        {
          "id": 3,
          "answer": "starter",
          "exp": "'a light starter' = món khai vị nhẹ."
        },
        {
          "id": 4,
          "answer": "spicy",
          "exp": "'less spicy' = ít cay hơn."
        },
        {
          "id": 5,
          "answer": "bill",
          "exp": "'ask for the bill' = xin tính tiền."
        },
        {
          "id": 6,
          "answer": "review",
          "exp": "'quick review' = đánh giá nhanh."
        }
      ],
      "bank": [
        "reservation",
        "recommendation",
        "starter",
        "spicy",
        "bill",
        "review"
      ]
    },
    "errorId": [
      {
        "sentence": "I (A) would like (B) ordering (C) an iced milk (D) coffee.",
        "options": [
          "A. would like",
          "B. ordering",
          "C. an",
          "D. coffee"
        ],
        "ans": 1,
        "fix": "to order",
        "exp": "Cấu trúc lịch sự: 'would like to + V'."
      },
      {
        "sentence": "Could (A) we (B) gets (C) the bill, (D) please?",
        "options": [
          "A. Could",
          "B. we",
          "C. gets",
          "D. please"
        ],
        "ans": 2,
        "fix": "get",
        "exp": "Sau 'Could we' dùng nguyên mẫu 'get'."
      },
      {
        "sentence": "Do (A) you have (B) any (C) vegetarian (D) dishs?",
        "options": [
          "A. Do",
          "B. any",
          "C. vegetarian",
          "D. dishs"
        ],
        "ans": 3,
        "fix": "dishes",
        "exp": "Số nhiều của 'dish' là 'dishes'."
      },
      {
        "sentence": "We (A) has (B) a table (C) reservation (D) for 7:00 p.m.",
        "options": [
          "A. has",
          "B. table",
          "C. reservation",
          "D. for"
        ],
        "ans": 0,
        "fix": "have",
        "exp": "'We' đi với 'have'."
      },
      {
        "sentence": "This soup (A) tastes (B) deliciously (C) with fresh (D) herbs.",
        "options": [
          "A. tastes",
          "B. deliciously",
          "C. with",
          "D. herbs"
        ],
        "ans": 1,
        "fix": "delicious",
        "exp": "Sau động từ tri giác 'taste' dùng tính từ 'delicious'."
      },
      {
        "sentence": "Is (A) there (B) too many (C) ice in (D) your tea?",
        "options": [
          "A. Is",
          "B. too many",
          "C. ice",
          "D. tea"
        ],
        "ans": 1,
        "fix": "too much",
        "exp": "'ice' không đếm được → 'too much ice'."
      },
      {
        "sentence": "Could (A) you make (B) it (C) little (D) spicy?",
        "options": [
          "A. Could",
          "B. make",
          "C. it",
          "D. little"
        ],
        "ans": 3,
        "fix": "less",
        "exp": "Yêu cầu ít cay hơn: 'less spicy'."
      },
      {
        "sentence": "Let’s (A) splitting (B) the bill (C) between the (D) four of us.",
        "options": [
          "A. splitting",
          "B. bill",
          "C. between",
          "D. four"
        ],
        "ans": 0,
        "fix": "split",
        "exp": "Sau 'Let’s' dùng nguyên mẫu 'split'."
      }
    ],
    "listen3": {
      "title": "Café Takeaway Order",
      "instruction": "Nghe đơn gọi đồ uống mang đi và điền thông tin.",
      "script": "Barista: Good morning, Corner Bean Café! Customer: Hi, can I order two drinks to go? I’d like one large iced latte with oat milk, and one small matcha tea with less sugar. Barista: Sure! Anything to eat? Customer: Yes, one butter croissant warmed up. Barista: That’ll be 135,000 dong. What name should I write on the cups? Customer: Just write Lan, please.",
      "formTitle": "CORNER BEAN CAFÉ — ORDER TICKET",
      "fields": [
        {
          "label": "Drink 1 milk:",
          "before": "",
          "after": " milk",
          "ans": [
            "oat"
          ],
          "displayAns": "oat"
        },
        {
          "label": "Drink 2 note:",
          "before": "Less ",
          "after": "",
          "ans": [
            "sugar"
          ],
          "displayAns": "sugar"
        },
        {
          "label": "Food item:",
          "before": "1 butter ",
          "after": "",
          "ans": [
            "croissant"
          ],
          "displayAns": "croissant"
        },
        {
          "label": "Total price:",
          "before": "",
          "after": " VND",
          "ans": [
            "135,000",
            "135000"
          ],
          "displayAns": "135,000"
        },
        {
          "label": "Name on cup:",
          "before": "",
          "after": "",
          "ans": [
            "lan"
          ],
          "displayAns": "Lan"
        }
      ]
    },
    "read3": {
      "title": "Lunch Special Menu Board",
      "docType": "MENU",
      "docHeader": "GARDEN BISTRO — WEEKDAY LUNCH SET",
      "docBody": [
        "Served Monday – Friday, 11:00 a.m. – 2:00 p.m.",
        "Set Menu (95,000 VND): Choice of 1 starter (spring rolls or pumpkin soup), 1 main dish, and iced tea.",
        "Vegetarian Option: Mushroom fried rice or tofu noodle bowl available on request.",
        "Free delivery within 3 km for orders of 3 sets or more."
      ],
      "docFooter": "Note: Prices do not include 8% VAT.",
      "questions": [
        {
          "q": "When is the lunch set available?",
          "options": [
            "Mon–Fri, 11 a.m.–2 p.m.",
            "Weekends only",
            "All day",
            "Dinner only"
          ],
          "ans": 0,
          "kw": "Monday – Friday, 11:00 a.m. – 2:00 p.m."
        },
        {
          "q": "How much does one set menu cost?",
          "options": [
            "95,000 VND",
            "80,000 VND",
            "120,000 VND",
            "50,000 VND"
          ],
          "ans": 0,
          "kw": "Set Menu (95,000 VND)"
        },
        {
          "q": "Which vegetarian option is mentioned?",
          "options": [
            "Mushroom fried rice",
            "Beef noodle soup",
            "Chicken salad",
            "Grilled fish"
          ],
          "ans": 0,
          "kw": "Mushroom fried rice"
        },
        {
          "q": "What qualifies for free delivery within 3 km?",
          "options": [
            "3 sets or more",
            "1 set",
            "Cash payment",
            "Pre-order Sunday"
          ],
          "ans": 0,
          "kw": "orders of 3 sets or more"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Ordering Food",
          "questions": [
            {
              "q": "How do you ask for a menu recommendation politely?",
              "tip": "Dùng 'What do you recommend?'.",
              "sample": "It’s my first time here. What dish would you recommend for someone who likes light, fresh food?"
            },
            {
              "q": "How do you customize a drink at a café?",
              "tip": "Nêu cỡ ly + mức đường/đá.",
              "sample": "Could I have a medium iced coffee with less sugar and less ice, please?"
            }
          ]
        },
        {
          "subtopic": "Dining Preferences",
          "questions": [
            {
              "q": "Do you like trying spicy food?",
              "tip": "Trả lời ngắn kèm mức độ.",
              "sample": "A little spicy is great, though I usually ask for mild chili when eating noodles."
            },
            {
              "q": "What makes a café pleasant to visit?",
              "tip": "Không gian, nhạc nhẹ, nhân viên.",
              "sample": "Natural light, quiet background music, and friendly staff make a café feel welcoming."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Order a meal for two at a restaurant and ask for the bill politely.",
        "bullets": [
          "Ask about a recommended starter",
          "Order two main dishes with one preference (e.g. less spicy)",
          "Order drinks",
          "Politely request the bill and payment method"
        ],
        "sample": "Hello! Could we start with fresh spring rolls? For mains, I’d like the grilled chicken rice and my friend would like the tofu noodle bowl—less spicy, please. Two iced teas to drink. ... Everything was delicious! Could we have the bill and pay by card?"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "We / have / reservation / four / name / Minh.",
        "sample": "We have a reservation for four under the name Minh.",
        "hint": "under the name"
      },
      {
        "cues": "Order / spring rolls / starter.",
        "sample": "We ordered spring rolls as a starter.",
        "hint": "as a starter"
      },
      {
        "cues": "Do / you / have / recommendations / vegetarians?",
        "sample": "Do you have any recommendations for vegetarians?",
        "hint": "any + số nhiều"
      },
      {
        "cues": "Could / you / make / soup / less spicy?",
        "sample": "Could you make the soup less spicy?",
        "hint": "make + O + adj"
      },
      {
        "cues": "Excuse me, / could / we / have / bill?",
        "sample": "Excuse me, could we have the bill?",
        "hint": "could we have..."
      },
      {
        "cues": "I / would like / iced coffee / less sugar.",
        "sample": "I would like an iced coffee with less sugar.",
        "hint": "with less sugar"
      }
    ]
  },
  "Hotel & Check-in (Khách sạn & Lưu trú)": {
    "extraVocab": [
      {
        "word": "Reception",
        "ipa": "/rɪˈsep.ʃən/",
        "meaning": "Quầy lễ tân",
        "example": "Please leave your room key at reception when checking out."
      },
      {
        "word": "Deposit",
        "ipa": "/dɪˈpɒz.ɪt/",
        "meaning": "Tiền đặt cọc",
        "example": "A refundable deposit is required upon arrival."
      },
      {
        "word": "Amenities",
        "ipa": "/əˈmiː.nə.tiz/",
        "meaning": "Tiện nghi phòng",
        "example": "The room includes free Wi-Fi, towels, and basic amenities."
      },
      {
        "word": "Check-out",
        "ipa": "/ˈtʃek.aʊt/",
        "meaning": "Trả phòng",
        "example": "Standard check-out time is 12:00 p.m."
      },
      {
        "word": "Available",
        "ipa": "/əˈveɪ.lə.bəl/",
        "meaning": "Còn trống, có sẵn",
        "example": "Is a quiet room on a higher floor available tonight?"
      }
    ],
    "cloze": {
      "title": "Smooth Hotel Check-In Experience",
      "text": "When arriving at a hotel, head straight to {{1}} with your ID card. The clerk will check whether your requested room is {{2}} and ask for a small refundable {{3}}. Always confirm what {{4}} are included, such as breakfast hours or Wi-Fi password. Before leaving, double-check that you know the exact {{5}} time so you can avoid any {{6}} fees.",
      "blanks": [
        {
          "id": 1,
          "answer": "reception",
          "exp": "'head to reception' = đến quầy lễ tân."
        },
        {
          "id": 2,
          "answer": "available",
          "exp": "'is available' = còn trống/sẵn sàng."
        },
        {
          "id": 3,
          "answer": "deposit",
          "exp": "'refundable deposit' = tiền cọc hoàn lại."
        },
        {
          "id": 4,
          "answer": "amenities",
          "exp": "'amenities are included' = tiện nghi đi kèm."
        },
        {
          "id": 5,
          "answer": "check-out",
          "exp": "'check-out time' = giờ trả phòng."
        },
        {
          "id": 6,
          "answer": "extra",
          "exp": "'extra fees' = phí phát sinh."
        }
      ],
      "bank": [
        "reception",
        "available",
        "deposit",
        "amenities",
        "check-out",
        "extra"
      ]
    },
    "errorId": [
      {
        "sentence": "I (A) have a (B) booking (C) on (D) the name of Hoa Le.",
        "options": [
          "A. have",
          "B. booking",
          "C. on",
          "D. name"
        ],
        "ans": 2,
        "fix": "under",
        "exp": "Cụm chuẩn: 'under the name of...'."
      },
      {
        "sentence": "What time (A) are (B) check-out (C) tomorrow (D) morning?",
        "options": [
          "A. are",
          "B. check-out",
          "C. tomorrow",
          "D. morning"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "'check-out' số ít → 'is'."
      },
      {
        "sentence": "Could (A) I have (B) an extra (C) towels, (D) please?",
        "options": [
          "A. have",
          "B. an extra",
          "C. towels",
          "D. please"
        ],
        "ans": 1,
        "fix": "some extra / an extra towel",
        "exp": "'an extra' chỉ đi với danh từ số ít ('towel')."
      },
      {
        "sentence": "Breakfast (A) is serve (B) from 6:30 (C) to 9:30 (D) a.m.",
        "options": [
          "A. is serve",
          "B. from",
          "C. to",
          "D. a.m."
        ],
        "ans": 0,
        "fix": "is served",
        "exp": "Bị động: 'is + V3/ed' ('is served')."
      },
      {
        "sentence": "Is (A) there (B) any (C) quiet rooms (D) available tonight?",
        "options": [
          "A. Is",
          "B. any",
          "C. rooms",
          "D. tonight"
        ],
        "ans": 0,
        "fix": "Are",
        "exp": "'quiet rooms' số nhiều → 'Are there'."
      },
      {
        "sentence": "The air conditioner (A) in Room 302 (B) don’t (C) work (D) properly.",
        "options": [
          "A. conditioner",
          "B. in",
          "C. don’t",
          "D. properly"
        ],
        "ans": 2,
        "fix": "doesn’t",
        "exp": "Chủ ngữ số ít → 'doesn’t'."
      },
      {
        "sentence": "We (A) would like (B) checking out (C) one hour (D) late.",
        "options": [
          "A. would like",
          "B. checking out",
          "C. one hour",
          "D. late"
        ],
        "ans": 1,
        "fix": "to check out",
        "exp": "'would like to + V'."
      },
      {
        "sentence": "Please (A) keeps (B) your key card (C) with you (D) at all times.",
        "options": [
          "A. keeps",
          "B. key card",
          "C. with you",
          "D. all times"
        ],
        "ans": 0,
        "fix": "keep",
        "exp": "Câu mệnh lệnh dùng nguyên mẫu 'keep'."
      }
    ],
    "listen3": {
      "title": "Hotel Phone Booking",
      "instruction": "Nghe cuộc gọi đặt phòng khách sạn và điền thông tin.",
      "script": "Clerk: Lotus River Hotel, how may I help you? Guest: I’d like to book a double room for two nights starting Friday. Clerk: Let me check—yes, a deluxe double room is available at 850,000 dong per night, including breakfast. Guest: Wonderful. Could we request a quiet room on a higher floor? Clerk: Sure, I’ll note Floor 6 under your name, Quang Tran. Check-in is from 2:00 p.m.",
      "formTitle": "LOTUS RIVER HOTEL — BOOKING",
      "fields": [
        {
          "label": "Room type:",
          "before": "Deluxe ",
          "after": " room",
          "ans": [
            "double"
          ],
          "displayAns": "double"
        },
        {
          "label": "Stay length:",
          "before": "",
          "after": " nights",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Rate per night:",
          "before": "",
          "after": " VND",
          "ans": [
            "850,000",
            "850000"
          ],
          "displayAns": "850,000"
        },
        {
          "label": "Requested floor:",
          "before": "Floor ",
          "after": "",
          "ans": [
            "6",
            "six"
          ],
          "displayAns": "6"
        },
        {
          "label": "Guest name:",
          "before": "Quang ",
          "after": "",
          "ans": [
            "tran"
          ],
          "displayAns": "Tran"
        }
      ]
    },
    "read3": {
      "title": "Hotel Guest Welcome Card",
      "docType": "INFORMATION CARD",
      "docHeader": "LOTUS RIVER HOTEL — GUEST INFORMATION",
      "docBody": [
        "Check-in: 2:00 p.m. | Check-out: 12:00 p.m. (Late check-out until 2:00 p.m. available on request).",
        "Breakfast Buffet: Floor 1 Restaurant, 6:30 a.m. – 9:30 a.m. daily.",
        "Swimming Pool & Gym: Rooftop Floor 8, open 6:00 a.m. – 9:00 p.m.",
        "Dial '0' from your room phone to reach 24-hour Reception."
      ],
      "docFooter": "Free luggage storage is available after check-out.",
      "questions": [
        {
          "q": "What is the standard check-out time?",
          "options": [
            "12:00 p.m.",
            "2:00 p.m.",
            "9:30 a.m.",
            "11:00 a.m."
          ],
          "ans": 0,
          "kw": "Check-out: 12:00 p.m."
        },
        {
          "q": "Where is breakfast served?",
          "options": [
            "Floor 1 Restaurant",
            "Rooftop Floor 8",
            "Lobby desk",
            "Room only"
          ],
          "ans": 0,
          "kw": "Floor 1 Restaurant"
        },
        {
          "q": "When does the rooftop pool close?",
          "options": [
            "9:00 p.m.",
            "6:00 p.m.",
            "10:00 p.m.",
            "Midnight"
          ],
          "ans": 0,
          "kw": "6:00 a.m. – 9:00 p.m."
        },
        {
          "q": "How do guests call Reception from their room?",
          "options": [
            "Dial '0'",
            "Dial '9'",
            "Dial '101'",
            "Walk downstairs only"
          ],
          "ans": 0,
          "kw": "Dial '0'"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Checking In",
          "questions": [
            {
              "q": "What information do you give at hotel reception?",
              "tip": "Tên đặt phòng + giấy tờ tùy thân.",
              "sample": "I greet the staff, say my name for the reservation, and hand over my ID card or passport."
            },
            {
              "q": "What amenities do you check first in a room?",
              "tip": "Wi-Fi, máy lạnh, nước nóng.",
              "sample": "I usually check the Wi-Fi connection, air conditioner, and extra towels."
            }
          ]
        },
        {
          "subtopic": "Asking for Assistance",
          "questions": [
            {
              "q": "How do you ask for a late check-out?",
              "tip": "Hỏi lịch sự + nêu giờ mong muốn.",
              "sample": "Excuse me, would it be possible to check out at 1:30 p.m. tomorrow instead of noon?"
            },
            {
              "q": "How do you report a problem in your room?",
              "tip": "Mô tả bình tĩnh, ngắn gọn.",
              "sample": "Hello, I’m calling from Room 302. The air conditioner isn’t cooling properly—could someone take a look?"
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Check in at a hotel and ask two practical questions about your stay.",
        "bullets": [
          "Confirm your booking name and nights",
          "Provide your ID politely",
          "Ask about breakfast time and Wi-Fi",
          "Ask about late check-out or luggage storage"
        ],
        "sample": "Good afternoon! I have a reservation under the name Quang Tran for two nights. Here is my ID card. Could you let me know what time breakfast is served and the Wi-Fi password? Also, can I store my luggage here after check-out on Sunday?"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Please / leave / room key / reception / check-out.",
        "sample": "Please leave your room key at reception when checking out.",
        "hint": "when + V-ing"
      },
      {
        "cues": "Refundable deposit / be / required / arrival.",
        "sample": "A refundable deposit is required upon arrival.",
        "hint": "Bị động hiện tại đơn"
      },
      {
        "cues": "Room / include / free Wi-Fi / basic amenities.",
        "sample": "The room includes free Wi-Fi and basic amenities.",
        "hint": "Chủ ngữ số ít 'includes'"
      },
      {
        "cues": "Standard check-out time / be / 12:00 p.m.",
        "sample": "Standard check-out time is 12:00 p.m.",
        "hint": "Chủ ngữ số ít 'is'"
      },
      {
        "cues": "Is / quiet room / higher floor / available?",
        "sample": "Is a quiet room on a higher floor available?",
        "hint": "on a higher floor"
      },
      {
        "cues": "Could / you / store / luggage / afternoon?",
        "sample": "Could you store our luggage until this afternoon?",
        "hint": "until + mốc thời gian"
      }
    ]
  },
  "Tourist Attractions (Điểm du lịch)": {
    "extraVocab": [
      {
        "word": "Admission",
        "ipa": "/ədˈmɪʃ.ən/",
        "meaning": "Vé vào cổng",
        "example": "Admission is free for children under six years old."
      },
      {
        "word": "Brochure",
        "ipa": "/ˈbrəʊ.ʃər/",
        "meaning": "Tờ rơi thông tin du lịch",
        "example": "Pick up a free map and brochure at the ticket counter."
      },
      {
        "word": "Guided tour",
        "ipa": "/ˌɡaɪ.dɪd ˈtʊər/",
        "meaning": "Chuyến tham quan có hướng dẫn viên",
        "example": "The English guided tour lasts about ninety minutes."
      },
      {
        "word": "Queue",
        "ipa": "/kjuː/",
        "meaning": "Xếp hàng chờ",
        "example": "Buying tickets online helps you skip the long queue."
      },
      {
        "word": "Highlight",
        "ipa": "/ˈhaɪ.laɪt/",
        "meaning": "Điểm nhấn nổi bật",
        "example": "Watching the sunset by the lake was the highlight of our visit."
      }
    ],
    "cloze": {
      "title": "Planning a Great Sightseeing Visit",
      "text": "Before entering a popular site, visitors should check the {{1}} fee and opening hours. Grab a free {{2}} at the entrance so you don’t miss any major {{3}}. If you want deeper stories behind the history, join a {{4}} led by a local expert. Finally, book online early to avoid standing in a long {{5}} during peak {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "admission",
          "exp": "'admission fee' = phí vào cổng."
        },
        {
          "id": 2,
          "answer": "brochure",
          "exp": "'free brochure' = tờ rơi thông tin miễn phí."
        },
        {
          "id": 3,
          "answer": "highlight",
          "exp": "'major highlight' = điểm nhấn chính."
        },
        {
          "id": 4,
          "answer": "guided tour",
          "exp": "'a guided tour' = tour có hướng dẫn viên."
        },
        {
          "id": 5,
          "answer": "queue",
          "exp": "'long queue' = hàng chờ dài."
        },
        {
          "id": 6,
          "answer": "seasons",
          "exp": "'peak seasons' = mùa cao điểm."
        }
      ],
      "bank": [
        "admission",
        "brochure",
        "highlight",
        "guided tour",
        "queue",
        "seasons"
      ]
    },
    "errorId": [
      {
        "sentence": "Admission (A) are (B) free (C) for students on (D) Fridays.",
        "options": [
          "A. are",
          "B. free",
          "C. students",
          "D. Fridays"
        ],
        "ans": 0,
        "fix": "is",
        "exp": "'Admission' số ít → 'is'."
      },
      {
        "sentence": "Could you (A) taking (B) a photo (C) of us by the (D) gate?",
        "options": [
          "A. taking",
          "B. photo",
          "C. of us",
          "D. gate"
        ],
        "ans": 0,
        "fix": "take",
        "exp": "Sau 'Could you' dùng nguyên mẫu 'take'."
      },
      {
        "sentence": "The guided tour (A) start (B) at 10:00 (C) every (D) morning.",
        "options": [
          "A. start",
          "B. at",
          "C. every",
          "D. morning"
        ],
        "ans": 0,
        "fix": "starts",
        "exp": "Chủ ngữ số ít → 'starts'."
      },
      {
        "sentence": "Don’t (A) forget (B) picking up (C) a free (D) brochure.",
        "options": [
          "A. forget",
          "B. picking up",
          "C. free",
          "D. brochure"
        ],
        "ans": 1,
        "fix": "to pick up",
        "exp": "Nhắc việc chưa làm: 'forget to + V'."
      },
      {
        "sentence": "There (A) were (B) a long queue (C) outside the (D) museum.",
        "options": [
          "A. were",
          "B. long queue",
          "C. outside",
          "D. museum"
        ],
        "ans": 0,
        "fix": "was",
        "exp": "'a long queue' số ít → 'was'."
      },
      {
        "sentence": "Visitors (A) must (B) wears (C) respectful clothing (D) inside.",
        "options": [
          "A. must",
          "B. wears",
          "C. respectful",
          "D. inside"
        ],
        "ans": 1,
        "fix": "wear",
        "exp": "Sau 'must' dùng nguyên mẫu 'wear'."
      },
      {
        "sentence": "It (A) takes (B) about two hours (C) for walk (D) around the park.",
        "options": [
          "A. takes",
          "B. about",
          "C. for walk",
          "D. around"
        ],
        "ans": 2,
        "fix": "to walk",
        "exp": "Cấu trúc 'It takes + time + to V'."
      },
      {
        "sentence": "Is (A) flash photography (B) allow (C) in this (D) gallery?",
        "options": [
          "A. Is",
          "B. allow",
          "C. in",
          "D. gallery"
        ],
        "ans": 1,
        "fix": "allowed",
        "exp": "Câu bị động: 'is + V3/ed' ('allowed')."
      }
    ],
    "listen3": {
      "title": "Tourist Site Ticket Counter",
      "instruction": "Nghe hội thoại mua vé tham quan và điền thông tin.",
      "script": "Staff: Welcome to Lotus Eco-Park! How many tickets would you like? Visitor: Two adult tickets and one student ticket, please. Staff: Sure, adult tickets are 60,000 dong and student tickets are 30,000 dong. That’s 150,000 dong total. Visitor: When does the next boat ride leave? Staff: At 10:15 a.m. from Dock B.",
      "formTitle": "LOTUS ECO-PARK — TICKET SUMMARY",
      "fields": [
        {
          "label": "Adult tickets:",
          "before": "",
          "after": " tickets",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Student price:",
          "before": "",
          "after": " VND",
          "ans": [
            "30,000",
            "30000"
          ],
          "displayAns": "30,000"
        },
        {
          "label": "Total paid:",
          "before": "",
          "after": " VND",
          "ans": [
            "150,000",
            "150000"
          ],
          "displayAns": "150,000"
        },
        {
          "label": "Next boat:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "10:15",
            "10.15",
            "ten fifteen"
          ],
          "displayAns": "10:15"
        },
        {
          "label": "Departure dock:",
          "before": "Dock ",
          "after": "",
          "ans": [
            "b"
          ],
          "displayAns": "B"
        }
      ]
    },
    "read3": {
      "title": "Attraction Map & Opening Notice",
      "docType": "NOTICE",
      "docHeader": "XEO QUYT ECO-SITE — VISITOR GUIDE",
      "docBody": [
        "Open Daily: 7:30 a.m. – 5:00 p.m. Last boat departs at 4:00 p.m.",
        "Tickets: 50,000 VND entry | Sampan boat ride: 80,000 VND per person.",
        "Free English brochures and drinking water refills are available near the Main Gate.",
        "Please stay on wooden walkways and do not feed wildlife."
      ],
      "docFooter": "Bike rentals are 30,000 VND per half day.",
      "questions": [
        {
          "q": "What time does the last boat depart?",
          "options": [
            "4:00 p.m.",
            "5:00 p.m.",
            "7:30 a.m.",
            "3:30 p.m."
          ],
          "ans": 0,
          "kw": "Last boat departs at 4:00 p.m."
        },
        {
          "q": "How much is the sampan boat ride?",
          "options": [
            "80,000 VND",
            "50,000 VND",
            "30,000 VND",
            "Free"
          ],
          "ans": 0,
          "kw": "Sampan boat ride: 80,000 VND"
        },
        {
          "q": "Where can visitors get free English brochures?",
          "options": [
            "Near the Main Gate",
            "At the bike shop",
            "On the boat",
            "At the exit"
          ],
          "ans": 0,
          "kw": "near the Main Gate"
        },
        {
          "q": "What rule must visitors follow?",
          "options": [
            "Stay on wooden walkways",
            "Feed the birds",
            "Bring no water",
            "No walking"
          ],
          "ans": 0,
          "kw": "stay on wooden walkways"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Buying Tickets & Asking Info",
          "questions": [
            {
              "q": "What questions do you usually ask at a tourist desk?",
              "tip": "Giờ mở cửa, giá vé, bản đồ.",
              "sample": "I usually ask about opening hours, student discounts, and whether there’s a free map or guided tour."
            },
            {
              "q": "How do you ask a stranger to take your photo?",
              "tip": "Nói ngắn gọn và lịch sự.",
              "sample": "Excuse me, could you please take a quick photo of us in front of the gate? Thank you!"
            }
          ]
        },
        {
          "subtopic": "Sightseeing Preferences",
          "questions": [
            {
              "q": "Do you prefer exploring alone or with a guided tour?",
              "tip": "So sánh tự do vs. hiểu lịch sử.",
              "sample": "I enjoy guided tours for historical places because I learn much more from a local guide."
            },
            {
              "q": "What makes a tourist attraction memorable?",
              "tip": "Cảnh đẹp, sạch sẽ, thân thiện.",
              "sample": "Clean paths, friendly locals, and a unique story behind the place."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Ask a staff member at a tourist attraction about tickets, tours, and rules.",
        "bullets": [
          "Ask for two tickets (mention student discount if any)",
          "Ask when the next guided tour starts",
          "Check if taking photos is allowed inside",
          "Thank the staff for the brochure"
        ],
        "sample": "Hello! I’d like two tickets please—do you offer a student discount? Also, what time does the next English guided tour start, and is flash photography allowed inside? Thank you for the brochure!"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Admission / be / free / children / under six.",
        "sample": "Admission is free for children under six.",
        "hint": "free for + người"
      },
      {
        "cues": "Pick up / free brochure / ticket counter.",
        "sample": "Pick up a free brochure at the ticket counter.",
        "hint": "Câu mệnh lệnh + at"
      },
      {
        "cues": "English guided tour / last / ninety minutes.",
        "sample": "The English guided tour lasts about ninety minutes.",
        "hint": "Chủ ngữ số ít 'lasts'"
      },
      {
        "cues": "Buying tickets / online / help / skip / queue.",
        "sample": "Buying tickets online helps you skip the queue.",
        "hint": "help + O + V"
      },
      {
        "cues": "Sunset / lake / be / highlight / our visit.",
        "sample": "Watching the sunset by the lake was the highlight of our visit.",
        "hint": "Quá khứ đơn 'was'"
      },
      {
        "cues": "Could / you / take / photo / us / here?",
        "sample": "Could you take a photo of us here?",
        "hint": "take a photo of"
      }
    ]
  },
  "Leisure & Parks (Điểm vui chơi & Giải trí)": {
    "extraVocab": [
      {
        "word": "Picnic",
        "ipa": "/ˈpɪk.nɪk/",
        "meaning": "Buổi dã ngoại ngoài trời",
        "example": "We had a sunny picnic on the grass with homemade sandwiches."
      },
      {
        "word": "Fountain",
        "ipa": "/ˈfaʊn.tɪn/",
        "meaning": "Đài phun nước",
        "example": "Families gather near the central fountain every evening."
      },
      {
        "word": "Playground",
        "ipa": "/ˈpleɪ.ɡraʊnd/",
        "meaning": "Sân chơi trẻ em",
        "example": "The park added a safe wooden playground for kids."
      },
      {
        "word": "Shade",
        "ipa": "/ʃeɪd/",
        "meaning": "Bóng râm",
        "example": "Let’s sit in the shade under those tall trees."
      },
      {
        "word": "Relaxing",
        "ipa": "/rɪˈlæk.sɪŋ/",
        "meaning": "Thư giãn, dễ chịu",
        "example": "A slow evening stroll by the lake feels truly relaxing."
      }
    ],
    "cloze": {
      "title": "A Peaceful Afternoon at the Park",
      "text": "On Sunday afternoons, the city park feels lively yet {{1}}. Many families spread a mat for a cheerful {{2}} right in the cool {{3}} of tall trees. Children run happily across the new {{4}}, while older visitors sit on benches beside the glowing {{5}}. Taking a short walk there is an easy way to clear your {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "relaxing",
          "exp": "'lively yet relaxing' = sôi nổi nhưng thư giãn."
        },
        {
          "id": 2,
          "answer": "picnic",
          "exp": "'a cheerful picnic' = buổi dã ngoại vui vẻ."
        },
        {
          "id": 3,
          "answer": "shade",
          "exp": "'in the cool shade' = dưới bóng mát."
        },
        {
          "id": 4,
          "answer": "playground",
          "exp": "'new playground' = sân chơi mới."
        },
        {
          "id": 5,
          "answer": "fountain",
          "exp": "'glowing fountain' = đài phun nước sáng đèn."
        },
        {
          "id": 6,
          "answer": "mind",
          "exp": "'clear your mind' = thư thái đầu óc."
        }
      ],
      "bank": [
        "relaxing",
        "picnic",
        "shade",
        "playground",
        "fountain",
        "mind"
      ]
    },
    "errorId": [
      {
        "sentence": "Let’s (A) sit (B) on (C) the shade under that (D) big tree.",
        "options": [
          "A. sit",
          "B. on",
          "C. shade",
          "D. big tree"
        ],
        "ans": 1,
        "fix": "in",
        "exp": "Cụm chuẩn: 'in the shade'."
      },
      {
        "sentence": "The children (A) is (B) playing happily (C) at the (D) playground.",
        "options": [
          "A. is",
          "B. playing",
          "C. happily",
          "D. playground"
        ],
        "ans": 0,
        "fix": "are",
        "exp": "'The children' số nhiều → 'are'."
      },
      {
        "sentence": "We (A) had (B) a relaxing (C) picnic (D) at last Sunday.",
        "options": [
          "A. had",
          "B. relaxing",
          "C. picnic",
          "D. at last Sunday"
        ],
        "ans": 3,
        "fix": "last Sunday",
        "exp": "Không dùng giới từ trước 'last Sunday'."
      },
      {
        "sentence": "Please (A) don’t (B) litters (C) near the lake (D) benches.",
        "options": [
          "A. don’t",
          "B. litters",
          "C. near",
          "D. benches"
        ],
        "ans": 1,
        "fix": "litter",
        "exp": "Sau 'don’t' dùng nguyên mẫu 'litter'."
      },
      {
        "sentence": "Cycling (A) around the park (B) are (C) great weekend (D) exercise.",
        "options": [
          "A. Cycling",
          "B. are",
          "C. great",
          "D. exercise"
        ],
        "ans": 1,
        "fix": "is",
        "exp": "Danh động từ số ít → 'is'."
      },
      {
        "sentence": "She (A) enjoys (B) feed (C) the fish (D) near the bridge.",
        "options": [
          "A. enjoys",
          "B. feed",
          "C. fish",
          "D. bridge"
        ],
        "ans": 1,
        "fix": "feeding",
        "exp": "Sau 'enjoy' dùng V-ing ('feeding')."
      },
      {
        "sentence": "How (A) much (B) does it cost (C) to rent a (D) bicycles?",
        "options": [
          "A. much",
          "B. does",
          "C. rent",
          "D. a bicycles"
        ],
        "ans": 3,
        "fix": "a bicycle",
        "exp": "Sau 'a' là danh từ số ít 'bicycle'."
      },
      {
        "sentence": "The fountain (A) light show (B) begin (C) at 7:00 p.m. (D) nightly.",
        "options": [
          "A. fountain",
          "B. begin",
          "C. at",
          "D. nightly"
        ],
        "ans": 1,
        "fix": "begins",
        "exp": "Chủ ngữ số ít → 'begins'."
      }
    ],
    "listen3": {
      "title": "Park Bike Rental Inquiry",
      "instruction": "Nghe thông tin thuê xe đạp trong công viên và điền chỗ trống.",
      "script": "Clerk: Welcome to Lakeview Bike Rental! Customer: Hi, I’d like to rent a tandem bike for two hours. Clerk: Sure, tandem bikes are 50,000 dong per hour, so 100,000 dong total. We just need to hold an ID card as a deposit. Please return the bike before 6:00 p.m. at Gate 3.",
      "formTitle": "LAKEVIEW BIKE RENTAL — TICKET",
      "fields": [
        {
          "label": "Bike type:",
          "before": "",
          "after": " bike",
          "ans": [
            "tandem"
          ],
          "displayAns": "tandem"
        },
        {
          "label": "Duration:",
          "before": "",
          "after": " hours",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Total fee:",
          "before": "",
          "after": " VND",
          "ans": [
            "100,000",
            "100000"
          ],
          "displayAns": "100,000"
        },
        {
          "label": "Deposit:",
          "before": "One ",
          "after": " card",
          "ans": [
            "id"
          ],
          "displayAns": "ID"
        },
        {
          "label": "Return by:",
          "before": "6:00 p.m. at Gate ",
          "after": "",
          "ans": [
            "3",
            "three"
          ],
          "displayAns": "3"
        }
      ]
    },
    "read3": {
      "title": "City Park Rules Signboard",
      "docType": "NOTICE",
      "docHeader": "CENTRAL PARK — PUBLIC RULES & HOURS",
      "docBody": [
        "Open Daily: 5:00 a.m. – 10:00 p.m. Entrance is free for all visitors.",
        "Jogging Track: Keep right and allow faster runners to pass on the left.",
        "Pets: Dogs are welcome on leashes only. Owners must clean up after pets.",
        "Fountain Light Show: Runs every Friday, Saturday, and Sunday at 7:00 p.m."
      ],
      "docFooter": "No motorbikes allowed inside walking paths.",
      "questions": [
        {
          "q": "What time does the park close?",
          "options": [
            "10:00 p.m.",
            "5:00 a.m.",
            "7:00 p.m.",
            "9:00 p.m."
          ],
          "ans": 0,
          "kw": "5:00 a.m. – 10:00 p.m."
        },
        {
          "q": "Which side should walkers use on the jogging track?",
          "options": [
            "Keep right",
            "Keep left",
            "Center",
            "Any side"
          ],
          "ans": 0,
          "kw": "Keep right"
        },
        {
          "q": "When is the fountain light show?",
          "options": [
            "Fri, Sat & Sun at 7 p.m.",
            "Every day at 7 p.m.",
            "Weekdays only",
            "Morning only"
          ],
          "ans": 0,
          "kw": "Friday, Saturday, and Sunday at 7:00 p.m."
        },
        {
          "q": "What is required for dogs in the park?",
          "options": [
            "On leashes only",
            "Not allowed",
            "Small dogs only",
            "Registration fee"
          ],
          "ans": 0,
          "kw": "on leashes only"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Parks & Outdoors",
          "questions": [
            {
              "q": "How often do you visit a local park?",
              "tip": "Nêu thời gian hay đi (sáng/chiều).",
              "sample": "I go to the riverside park about twice a week in the late afternoon to walk and get fresh air."
            },
            {
              "q": "What activities do people usually do in parks here?",
              "tip": "Kể 2–3 hoạt động phổ biến.",
              "sample": "People jog, play badminton, chat on benches, and bring children to the playground."
            }
          ]
        },
        {
          "subtopic": "Weekend Leisure",
          "questions": [
            {
              "q": "Do you like having picnics outdoors?",
              "tip": "Trả lời ngắn + thời tiết thích hợp.",
              "sample": "Yes, especially on cool sunny mornings when you can sit in the shade with friends."
            },
            {
              "q": "Should cities build more green spaces?",
              "tip": "Lợi ích sức khỏe & môi trường.",
              "sample": "Definitely. Parks make cities cooler, cleaner, and happier places to live."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Describe a park or outdoor leisure spot where you enjoy relaxing.",
        "bullets": [
          "Where it is",
          "What facilities it has (shade/fountain/track)",
          "What you usually do there",
          "Why you like spending time there"
        ],
        "sample": "I really enjoy relaxing at our town’s lakeside park. It has a wide walking track, tall shade trees, and a bright fountain at night. I go there to jog, listen to music, and unwind after a busy week."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "We / have / sunny picnic / grass / sandwiches.",
        "sample": "We had a sunny picnic on the grass with sandwiches.",
        "hint": "Quá khứ đơn + on the grass"
      },
      {
        "cues": "Families / gather / central fountain / evening.",
        "sample": "Families gather near the central fountain every evening.",
        "hint": "Hiện tại đơn"
      },
      {
        "cues": "Park / add / safe playground / kids.",
        "sample": "The park added a safe playground for kids.",
        "hint": "Quá khứ đơn + for kids"
      },
      {
        "cues": "Let’s / sit / shade / under / trees.",
        "sample": "Let’s sit in the shade under those trees.",
        "hint": "in the shade"
      },
      {
        "cues": "Evening stroll / lake / feel / relaxing.",
        "sample": "An evening stroll by the lake feels relaxing.",
        "hint": "Chủ ngữ số ít 'feels'"
      },
      {
        "cues": "Please / keep / park / clean / everyone.",
        "sample": "Please keep the park clean for everyone.",
        "hint": "keep + O + adj"
      }
    ]
  },
  "Directions & Transport (Hỏi đường & Phương tiện)": {
    "extraVocab": [
      {
        "word": "Intersection",
        "ipa": "/ˌɪn.təˈsek.ʃən/",
        "meaning": "Ngã tư / giao lộ",
        "example": "Turn left at the second intersection after the bridge."
      },
      {
        "word": "Roundabout",
        "ipa": "/ˈraʊnd.ə.baʊt/",
        "meaning": "Vòng xoay / bùng binh",
        "example": "Take the first exit at the roundabout ahead."
      },
      {
        "word": "Fare",
        "ipa": "/feər/",
        "meaning": "Tiền vé xe / cước đi lại",
        "example": "The bus fare from the station to downtown is 10,000 dong."
      },
      {
        "word": "Platform",
        "ipa": "/ˈplæt.fɔːm/",
        "meaning": "Sân ga / bến đỗ",
        "example": "Train 104 departs from Platform 2 in ten minutes."
      },
      {
        "word": "Shortcut",
        "ipa": "/ˈʃɔːt.kʌt/",
        "meaning": "Đường tắt",
        "example": "Cyclists use this quiet alley as a shortcut to school."
      }
    ],
    "cloze": {
      "title": "Finding Your Way Around Town",
      "text": "If you ever feel lost in a new city, don’t hesitate to ask a local for help. Walk straight ahead until you reach the main {{1}}, then turn right. At the next {{2}}, take the second exit toward the station. Before boarding a bus, check the ticket {{3}} and keep exact change ready. If you’re traveling by train, look up at the screen to find your {{4}} number so you reach the right {{5}} on {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "intersection",
          "exp": "'main intersection' = ngã tư chính."
        },
        {
          "id": 2,
          "answer": "roundabout",
          "exp": "'At the next roundabout' = ở vòng xoay tiếp theo."
        },
        {
          "id": 3,
          "answer": "fare",
          "exp": "'ticket fare' = tiền vé xe."
        },
        {
          "id": 4,
          "answer": "platform",
          "exp": "'platform number' = số sân ga."
        },
        {
          "id": 5,
          "answer": "gate",
          "exp": "'right gate' = đúng cổng ra."
        },
        {
          "id": 6,
          "answer": "time",
          "exp": "'on time' = đúng giờ."
        }
      ],
      "bank": [
        "intersection",
        "roundabout",
        "fare",
        "platform",
        "gate",
        "time"
      ]
    },
    "errorId": [
      {
        "sentence": "Excuse me, (A) can you tell me (B) how (C) do I get (D) to the station?",
        "options": [
          "A. can you",
          "B. tell me",
          "C. how do I get",
          "D. to"
        ],
        "ans": 2,
        "fix": "how to get / how I get",
        "exp": "Câu hỏi gián tiếp không đảo trợ động từ: 'how to get to...'."
      },
      {
        "sentence": "Go straight (A) on (B) two blocks, then (C) turn left (D) at the lights.",
        "options": [
          "A. Go straight",
          "B. on",
          "C. turn left",
          "D. at"
        ],
        "ans": 1,
        "fix": "for",
        "exp": "Trước khoảng cách dùng 'for two blocks'."
      },
      {
        "sentence": "The bus (A) stop is (B) right (C) across of (D) the post office.",
        "options": [
          "A. stop",
          "B. right",
          "C. across of",
          "D. post office"
        ],
        "ans": 2,
        "fix": "across from",
        "exp": "Cụm chuẩn: 'across from' (đối diện)."
      },
      {
        "sentence": "It (A) take (B) about fifteen minutes (C) by motorbike (D) to get there.",
        "options": [
          "A. take",
          "B. about",
          "C. by",
          "D. to get"
        ],
        "ans": 0,
        "fix": "takes",
        "exp": "'It' đi với 'takes'."
      },
      {
        "sentence": "Turn (A) right (B) on (C) the second (D) intersection.",
        "options": [
          "A. Turn",
          "B. on",
          "C. second",
          "D. intersection"
        ],
        "ans": 1,
        "fix": "at",
        "exp": "Dùng 'at the intersection'."
      },
      {
        "sentence": "Which (A) bus (B) go (C) to the central (D) market?",
        "options": [
          "A. Which",
          "B. bus",
          "C. go",
          "D. market"
        ],
        "ans": 2,
        "fix": "goes",
        "exp": "'Which bus' số ít → 'goes'."
      },
      {
        "sentence": "You (A) can (B) taking (C) the first exit at (D) the roundabout.",
        "options": [
          "A. can",
          "B. taking",
          "C. first exit",
          "D. roundabout"
        ],
        "ans": 1,
        "fix": "take",
        "exp": "Sau 'can' dùng nguyên mẫu 'take'."
      },
      {
        "sentence": "The fare (A) from here (B) to the airport (C) are (D) 200,000 dong.",
        "options": [
          "A. fare",
          "B. from here",
          "C. airport",
          "D. are"
        ],
        "ans": 3,
        "fix": "is",
        "exp": "'The fare' số ít → 'is'."
      }
    ],
    "listen3": {
      "title": "Shuttle Bus Departure Info",
      "instruction": "Nghe thông tin xe buýt trung chuyển và điền chỗ trống.",
      "script": "Clerk: Good morning, Express Bus Desk. Passenger: Hi, when is the next bus to Can Tho? Clerk: Bus number 12 leaves at 8:40 a.m. from Bay 3. The trip takes about 90 minutes, and a one-way fare is 75,000 dong. Please arrive ten minutes before departure.",
      "formTitle": "EXPRESS BUS — DEPARTURE NOTE",
      "fields": [
        {
          "label": "Bus number:",
          "before": "Bus ",
          "after": "",
          "ans": [
            "12",
            "twelve"
          ],
          "displayAns": "12"
        },
        {
          "label": "Departure time:",
          "before": "",
          "after": " a.m.",
          "ans": [
            "8:40",
            "8.40",
            "eight forty"
          ],
          "displayAns": "8:40"
        },
        {
          "label": "Bay:",
          "before": "Bay ",
          "after": "",
          "ans": [
            "3",
            "three"
          ],
          "displayAns": "3"
        },
        {
          "label": "Trip duration:",
          "before": "",
          "after": " minutes",
          "ans": [
            "90",
            "ninety"
          ],
          "displayAns": "90"
        },
        {
          "label": "One-way fare:",
          "before": "",
          "after": " VND",
          "ans": [
            "75,000",
            "75000"
          ],
          "displayAns": "75,000"
        }
      ]
    },
    "read3": {
      "title": "City Bus Route Schedule",
      "docType": "SCHEDULE",
      "docHeader": "ROUTE 05 — DOWNTOWN TO UNIVERSITY",
      "docBody": [
        "First Bus: 5:30 a.m. | Last Bus: 8:30 p.m. (every 20 minutes during peak hours).",
        "Fare: 10,000 VND per ride | Students with valid ID: 5,000 VND.",
        "Key Stops: Central Market → Riverside Park → Post Office → University Gate 1.",
        "Free transfer within 30 minutes when showing your paper ticket."
      ],
      "docFooter": "Exact cash or QR payment accepted on board.",
      "questions": [
        {
          "q": "How much is the fare for students with ID?",
          "options": [
            "5,000 VND",
            "10,000 VND",
            "Free",
            "15,000 VND"
          ],
          "ans": 0,
          "kw": "Students with valid ID: 5,000 VND"
        },
        {
          "q": "How often does Bus 05 run during peak hours?",
          "options": [
            "Every 20 minutes",
            "Every 10 minutes",
            "Every 30 minutes",
            "Every hour"
          ],
          "ans": 0,
          "kw": "every 20 minutes"
        },
        {
          "q": "What is the last stop listed?",
          "options": [
            "University Gate 1",
            "Post Office",
            "Central Market",
            "Riverside Park"
          ],
          "ans": 0,
          "kw": "University Gate 1"
        },
        {
          "q": "How long is a free transfer valid?",
          "options": [
            "30 minutes",
            "1 hour",
            "15 minutes",
            "All day"
          ],
          "ans": 0,
          "kw": "within 30 minutes"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Getting Around",
          "questions": [
            {
              "q": "How do you usually commute around your town?",
              "tip": "Nêu phương tiện + thời gian đi.",
              "sample": "I usually ride a motorbike because it’s quick and easy to park. For short trips, I prefer walking."
            },
            {
              "q": "How do you politely ask a stranger for directions?",
              "tip": "Mở đầu bằng 'Excuse me'.",
              "sample": "Excuse me, could you tell me the way to the nearest bank? Is it far on foot?"
            }
          ]
        },
        {
          "subtopic": "Public Transport",
          "questions": [
            {
              "q": "Do you check map apps before heading somewhere new?",
              "tip": "Nêu lợi ích tránh lạc/kẹt xe.",
              "sample": "Yes, I check the route and travel time beforehand so I arrive punctually."
            },
            {
              "q": "What makes public transport more attractive?",
              "tip": "Đúng giờ, sạch sẽ, giá rẻ.",
              "sample": "Clean buses, reliable schedules, and affordable student fares."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Give clear directions from your home or school to the nearest coffee shop or market.",
        "bullets": [
          "Name the starting point",
          "Give at least two clear turns/landmarks",
          "Mention the distance or travel time",
          "Add one helpful tip (e.g. parking)"
        ],
        "sample": "Starting from the main gate, go straight for two blocks until you reach the intersection. Turn left at the roundabout and walk past the post office. The coffee shop is on your right, across from the park. It takes about five minutes on foot."
      }
    },
    "sentenceBuilding": [
      {
        "cues": "Turn left / second intersection / after / bridge.",
        "sample": "Turn left at the second intersection after the bridge.",
        "hint": "at the ... intersection"
      },
      {
        "cues": "Take / first exit / roundabout / ahead.",
        "sample": "Take the first exit at the roundabout ahead.",
        "hint": "Câu mệnh lệnh"
      },
      {
        "cues": "Bus fare / station / downtown / be / 10,000 dong.",
        "sample": "The bus fare from the station to downtown is 10,000 dong.",
        "hint": "from A to B"
      },
      {
        "cues": "Train 104 / depart / Platform 2 / ten minutes.",
        "sample": "Train 104 departs from Platform 2 in ten minutes.",
        "hint": "departs from + in"
      },
      {
        "cues": "It / take / ten minutes / walk / there.",
        "sample": "It takes ten minutes to walk there.",
        "hint": "It takes + time + to V"
      },
      {
        "cues": "Post office / be / across from / central park.",
        "sample": "The post office is across from the central park.",
        "hint": "across from"
      }
    ]
  },
  "Pharmacy & Clinic (Hiệu thuốc & Phòng khám)": {
    "extraVocab": [
      {
        "word": "Prescription",
        "ipa": "/prɪˈskrɪp.ʃən/",
        "meaning": "Đơn thuốc",
        "example": "You need a doctor’s prescription for this antibiotic."
      },
      {
        "word": "Symptom",
        "ipa": "/ˈsɪmp.təm/",
        "meaning": "Triệu chứng",
        "example": "Please describe your main symptoms clearly to the doctor."
      },
      {
        "word": "Dosage",
        "ipa": "/ˈdəʊ.sɪdʒ/",
        "meaning": "Liều lượng thuốc",
        "example": "Read the label carefully to follow the correct dosage."
      },
      {
        "word": "Allergy",
        "ipa": "/ˈæl.ə.dʒi/",
        "meaning": "Dị ứng",
        "example": "Tell the pharmacist if you have any drug allergy."
      },
      {
        "word": "Fever",
        "ipa": "/ˈfiː.vər/",
        "meaning": "Cơn sốt",
        "example": "Drink warm water and rest if you have a mild fever."
      }
    ],
    "cloze": {
      "title": "Getting Clear Advice at the Pharmacy",
      "text": "When visiting a pharmacy, explain each {{1}} clearly—such as a cough, sore throat, or mild {{2}}. Stronger medicines require a doctor’s {{3}} before purchase. Always inform the pharmacist if you have an {{4}} to any ingredient. Before leaving, double-check the exact {{5}} written on the box so you recover {{6}}.",
      "blanks": [
        {
          "id": 1,
          "answer": "symptom",
          "exp": "'each symptom' = mỗi triệu chứng (số ít)."
        },
        {
          "id": 2,
          "answer": "fever",
          "exp": "'mild fever' = sốt nhẹ."
        },
        {
          "id": 3,
          "answer": "prescription",
          "exp": "'doctor’s prescription' = đơn thuốc bác sĩ."
        },
        {
          "id": 4,
          "answer": "allergy",
          "exp": "'an allergy' = một tình trạng dị ứng."
        },
        {
          "id": 5,
          "answer": "dosage",
          "exp": "'exact dosage' = liều lượng chính xác."
        },
        {
          "id": 6,
          "answer": "safely",
          "exp": "'recover safely' = hồi phục an toàn."
        }
      ],
      "bank": [
        "symptom",
        "fever",
        "prescription",
        "allergy",
        "dosage",
        "safely"
      ]
    },
    "errorId": [
      {
        "sentence": "You (A) should (B) taking (C) this medicine (D) after meals.",
        "options": [
          "A. should",
          "B. taking",
          "C. medicine",
          "D. after"
        ],
        "ans": 1,
        "fix": "take",
        "exp": "Sau 'should' dùng nguyên mẫu 'take'."
      },
      {
        "sentence": "She (A) have (B) a bad (C) sore throat (D) since yesterday.",
        "options": [
          "A. have",
          "B. bad",
          "C. sore throat",
          "D. since"
        ],
        "ans": 0,
        "fix": "has had",
        "exp": "'since yesterday' với 'She' dùng Hiện tại hoàn thành 'has had'."
      },
      {
        "sentence": "Do (A) you have (B) any (C) allergy (D) on medicine?",
        "options": [
          "A. Do",
          "B. any",
          "C. allergy",
          "D. on"
        ],
        "ans": 3,
        "fix": "to",
        "exp": "Cụm chuẩn: 'allergy to something'."
      },
      {
        "sentence": "Follow (A) the correct (B) dosage (C) in (D) the label.",
        "options": [
          "A. Follow",
          "B. correct",
          "C. dosage",
          "D. in"
        ],
        "ans": 3,
        "fix": "on",
        "exp": "Thông tin trên nhãn: 'on the label'."
      },
      {
        "sentence": "Drinking (A) warm water (B) help (C) soothe a (D) cough.",
        "options": [
          "A. Drinking",
          "B. help",
          "C. soothe",
          "D. cough"
        ],
        "ans": 1,
        "fix": "helps",
        "exp": "Danh động từ số ít → 'helps'."
      },
      {
        "sentence": "How (A) many (B) tablets should (C) I takes (D) per day?",
        "options": [
          "A. many",
          "B. tablets",
          "C. should",
          "D. takes"
        ],
        "ans": 3,
        "fix": "take",
        "exp": "Sau 'should' dùng nguyên mẫu 'take'."
      },
      {
        "sentence": "These pills (A) doesn’t (B) cause (C) drowsiness (D) at all.",
        "options": [
          "A. pills",
          "B. doesn’t",
          "C. cause",
          "D. drowsiness"
        ],
        "ans": 1,
        "fix": "don’t",
        "exp": "'These pills' số nhiều → 'don’t'."
      },
      {
        "sentence": "If the fever (A) continue, (B) please visit (C) a doctor (D) immediately.",
        "options": [
          "A. continue",
          "B. please",
          "C. visit",
          "D. immediately"
        ],
        "ans": 0,
        "fix": "continues",
        "exp": "'the fever' số ít → 'continues'."
      }
    ],
    "listen3": {
      "title": "Pharmacy Medicine Instructions",
      "instruction": "Nghe hướng dẫn dùng thuốc của dược sĩ và điền chỗ trống.",
      "script": "Pharmacist: Here is your cold medicine. Take 2 tablets every 8 hours, right after meals. Customer: Should I take it with warm water? Pharmacist: Yes, warm water is best. Please note this box lasts for 5 days, and avoid driving if you feel sleepy. Come back to see a doctor if your fever stays above 38 degrees.",
      "formTitle": "PHARMACY — DOSAGE NOTE",
      "fields": [
        {
          "label": "Dose:",
          "before": "",
          "after": " tablets each time",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Frequency:",
          "before": "Every ",
          "after": " hours",
          "ans": [
            "8",
            "eight"
          ],
          "displayAns": "8"
        },
        {
          "label": "When:",
          "before": "After ",
          "after": "",
          "ans": [
            "meals"
          ],
          "displayAns": "meals"
        },
        {
          "label": "Course length:",
          "before": "",
          "after": " days",
          "ans": [
            "5",
            "five"
          ],
          "displayAns": "5"
        },
        {
          "label": "Fever warning:",
          "before": "Above ",
          "after": " degrees",
          "ans": [
            "38"
          ],
          "displayAns": "38"
        }
      ]
    },
    "read3": {
      "title": "Clinic Walk-in Hours Notice",
      "docType": "NOTICE",
      "docHeader": "CAREPLUS CLINIC — OPERATING HOURS",
      "docBody": [
        "Mon – Fri: 7:30 a.m. – 8:00 p.m. | Sat – Sun: 8:00 a.m. – 5:00 p.m.",
        "Walk-in Patients: Please register at Counter 2 and bring your ID or health insurance card.",
        "Prescription Refills: Ready within 15 minutes at the ground-floor pharmacy.",
        "Emergency? Call 115 immediately instead of waiting for a clinic appointment."
      ],
      "docFooter": "Masks are recommended if you have a cough or fever.",
      "questions": [
        {
          "q": "What time does the clinic close on Saturdays?",
          "options": [
            "5:00 p.m.",
            "8:00 p.m.",
            "7:30 a.m.",
            "6:00 p.m."
          ],
          "ans": 0,
          "kw": "Sat – Sun: 8:00 a.m. – 5:00 p.m."
        },
        {
          "q": "Where do walk-in patients register?",
          "options": [
            "Counter 2",
            "Ground-floor pharmacy",
            "Counter 1",
            "Online only"
          ],
          "ans": 0,
          "kw": "register at Counter 2"
        },
        {
          "q": "How long do prescription refills take?",
          "options": [
            "Within 15 minutes",
            "1 hour",
            "Next day",
            "30 minutes"
          ],
          "ans": 0,
          "kw": "Ready within 15 minutes"
        },
        {
          "q": "What should patients do in an emergency?",
          "options": [
            "Call 115 immediately",
            "Wait at Counter 2",
            "Visit the pharmacy",
            "Book next week"
          ],
          "ans": 0,
          "kw": "Call 115 immediately"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "At the Pharmacy",
          "questions": [
            {
              "q": "How do you describe a simple cold to a pharmacist?",
              "tip": "Nêu 2 triệu chứng + số ngày bị.",
              "sample": "Hello, I’ve had a runny nose and a mild sore throat for two days. Could you recommend something for it?"
            },
            {
              "q": "What questions do you ask before taking new medicine?",
              "tip": "Hỏi liều lượng, trước/sau ăn.",
              "sample": "How many tablets should I take each day, and should I take them before or after meals?"
            }
          ]
        },
        {
          "subtopic": "At the Clinic",
          "questions": [
            {
              "q": "Why should you mention allergies to a doctor?",
              "tip": "Tránh tác dụng phụ nguy hiểm.",
              "sample": "So the doctor can prescribe a safe medicine and avoid any bad reaction."
            },
            {
              "q": "What do you bring when visiting a clinic?",
              "tip": "CMND/CCCD, bảo hiểm y tế, đơn cũ.",
              "sample": "I usually bring my ID card, health insurance card, and any previous prescriptions."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Speak with a pharmacist about mild symptoms and confirm how to take the medicine.",
        "bullets": [
          "Describe your symptoms and how long you’ve had them",
          "Mention whether you have any allergies",
          "Ask for the exact dosage and timing",
          "Thank the pharmacist"
        ],
        "sample": "Hello! I’ve had a mild headache and sore throat since yesterday. I don’t have any drug allergies. Could you suggest something suitable? Also, should I take it after meals, and how many times a day? Thank you for your help!"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "You / need / prescription / this antibiotic.",
        "sample": "You need a prescription for this antibiotic.",
        "hint": "prescription for"
      },
      {
        "cues": "Describe / symptoms / clearly / doctor.",
        "sample": "Describe your symptoms clearly to the doctor.",
        "hint": "clearly to"
      },
      {
        "cues": "Read / label / follow / correct dosage.",
        "sample": "Read the label carefully to follow the correct dosage.",
        "hint": "to + V chỉ mục đích"
      },
      {
        "cues": "Tell / pharmacist / if / have / allergy.",
        "sample": "Tell the pharmacist if you have any allergy.",
        "hint": "if + mệnh đề"
      },
      {
        "cues": "Drink / warm water / rest / mild fever.",
        "sample": "Drink warm water and rest if you have a mild fever.",
        "hint": "Câu mệnh lệnh + if"
      },
      {
        "cues": "Take / two tablets / after meals.",
        "sample": "Take two tablets after meals.",
        "hint": "after meals"
      }
    ]
  },
  "Bank & Post Office (Ngân hàng & Bưu điện)": {
    "extraVocab": [
      {
        "word": "Account",
        "ipa": "/əˈkaʊnt/",
        "meaning": "Tài khoản ngân hàng",
        "example": "I’d like to open a savings account with my ID card."
      },
      {
        "word": "Transfer",
        "ipa": "/ˈtræns.fɜːr/",
        "meaning": "Chuyển khoản",
        "example": "Please double-check the recipient number before making a transfer."
      },
      {
        "word": "Parcel",
        "ipa": "/ˈpɑː.səl/",
        "meaning": "Bưu kiện",
        "example": "This parcel weighs two kilos and goes to Hanoi."
      },
      {
        "word": "Postage",
        "ipa": "/ˈpəʊ.stɪdʒ/",
        "meaning": "Cước phí gửi bưu điện",
        "example": "How much is the express postage for this envelope?"
      },
      {
        "word": "Tracking number",
        "ipa": "/ˈtræk.ɪŋ ˌnʌm.bər/",
        "meaning": "Mã vận đơn theo dõi",
        "example": "Save your tracking number to check delivery updates online."
      }
    ],
    "cloze": {
      "title": "Handling Everyday Bank & Postal Tasks",
      "text": "When opening a new bank {{1}}, bring your original ID card and fill out a short form. To send money safely, confirm the account name before hitting {{2}}. At the post office, weigh your {{3}} at the counter to calculate the {{4}}. Finally, keep the receipt with your {{5}} so you can monitor delivery {{6}} anytime.",
      "blanks": [
        {
          "id": 1,
          "answer": "account",
          "exp": "'bank account' = tài khoản ngân hàng."
        },
        {
          "id": 2,
          "answer": "transfer",
          "exp": "'hitting transfer' = bấm chuyển khoản."
        },
        {
          "id": 3,
          "answer": "parcel",
          "exp": "'weigh your parcel' = cân bưu kiện."
        },
        {
          "id": 4,
          "answer": "postage",
          "exp": "'calculate the postage' = tính cước phí gửi."
        },
        {
          "id": 5,
          "answer": "tracking number",
          "exp": "'tracking number' = mã vận đơn."
        },
        {
          "id": 6,
          "answer": "status",
          "exp": "'delivery status' = trạng thái giao hàng."
        }
      ],
      "bank": [
        "account",
        "transfer",
        "parcel",
        "postage",
        "tracking number",
        "status"
      ]
    },
    "errorId": [
      {
        "sentence": "I (A) would like (B) open (C) a new savings (D) account.",
        "options": [
          "A. would like",
          "B. open",
          "C. savings",
          "D. account"
        ],
        "ans": 1,
        "fix": "to open",
        "exp": "Cấu trúc 'would like to + V'."
      },
      {
        "sentence": "How (A) many (B) is the express (C) postage to (D) Danang?",
        "options": [
          "A. many",
          "B. is",
          "C. postage",
          "D. Danang"
        ],
        "ans": 0,
        "fix": "much",
        "exp": "Hỏi giá tiền/cước phí dùng 'How much'."
      },
      {
        "sentence": "Please (A) checks (B) the account number (C) before transferring (D) money.",
        "options": [
          "A. checks",
          "B. number",
          "C. transferring",
          "D. money"
        ],
        "ans": 0,
        "fix": "check",
        "exp": "Câu mệnh lệnh dùng nguyên mẫu 'check'."
      },
      {
        "sentence": "This parcel (A) weigh (B) three kilos (C) in (D) total.",
        "options": [
          "A. weigh",
          "B. three kilos",
          "C. in",
          "D. total"
        ],
        "ans": 0,
        "fix": "weighs",
        "exp": "'This parcel' số ít → 'weighs'."
      },
      {
        "sentence": "Can (A) I exchange (B) US dollars (C) on (D) Vietnamese dong here?",
        "options": [
          "A. exchange",
          "B. dollars",
          "C. on",
          "D. dong"
        ],
        "ans": 2,
        "fix": "into / for",
        "exp": "Cụm chuẩn: 'exchange A into/for B'."
      },
      {
        "sentence": "You (A) must (B) brings (C) your ID card (D) to withdraw cash.",
        "options": [
          "A. must",
          "B. brings",
          "C. ID card",
          "D. withdraw"
        ],
        "ans": 1,
        "fix": "bring",
        "exp": "Sau 'must' dùng nguyên mẫu 'bring'."
      },
      {
        "sentence": "Keep (A) your tracking number (B) for (C) check the delivery (D) status.",
        "options": [
          "A. Keep",
          "B. tracking",
          "C. for",
          "D. check"
        ],
        "ans": 2,
        "fix": "to",
        "exp": "Chỉ mục đích dùng 'to check'."
      },
      {
        "sentence": "The bank (A) closes (B) on (C) 4:30 p.m. on (D) weekdays.",
        "options": [
          "A. closes",
          "B. on",
          "C. 4:30 p.m.",
          "D. weekdays"
        ],
        "ans": 1,
        "fix": "at",
        "exp": "Trước giờ cụ thể dùng 'at'."
      }
    ],
    "listen3": {
      "title": "Sending a Parcel at the Post Office",
      "instruction": "Nghe hội thoại gửi bưu kiện và điền thông tin còn thiếu.",
      "script": "Clerk: Good morning! Sending a parcel today? Customer: Yes, I’d like to send this box to Hanoi by express mail. Clerk: Let’s weigh it—it’s 2 kilos. Express postage is 45,000 dong, and it will arrive in 2 days. Here is your tracking number: VN8824. Customer: Great, thank you!",
      "formTitle": "POST OFFICE — SHIPPING RECEIPT",
      "fields": [
        {
          "label": "Destination:",
          "before": "",
          "after": "",
          "ans": [
            "hanoi",
            "ha noi"
          ],
          "displayAns": "Hanoi"
        },
        {
          "label": "Service:",
          "before": "",
          "after": " mail",
          "ans": [
            "express"
          ],
          "displayAns": "express"
        },
        {
          "label": "Weight:",
          "before": "",
          "after": " kilos",
          "ans": [
            "2",
            "two"
          ],
          "displayAns": "2"
        },
        {
          "label": "Postage:",
          "before": "",
          "after": " VND",
          "ans": [
            "45,000",
            "45000"
          ],
          "displayAns": "45,000"
        },
        {
          "label": "Tracking code:",
          "before": "",
          "after": "",
          "ans": [
            "vn8824"
          ],
          "displayAns": "VN8824"
        }
      ]
    },
    "read3": {
      "title": "Bank Branch Service Hours Notice",
      "docType": "NOTICE",
      "docHeader": "MEKONG BANK — BRANCH INFORMATION",
      "docBody": [
        "Counter Hours: Monday – Friday, 8:00 a.m. – 4:30 p.m. (Lunch break: 12:00 p.m. – 1:00 p.m.).",
        "ATM Zone: Open 24/7 for cash withdrawals and transfers.",
        "Required Documents: Original ID card or passport for opening accounts or large withdrawals.",
        "Lost Card Hotline: Call 1900-555-888 immediately to freeze your card."
      ],
      "docFooter": "Free mobile banking setup assistance available at Counter 1.",
      "questions": [
        {
          "q": "When is the bank closed for lunch?",
          "options": [
            "12:00 p.m. – 1:00 p.m.",
            "11:30 a.m. – 12:30 p.m.",
            "1:00 p.m. – 2:00 p.m.",
            "Not closed"
          ],
          "ans": 0,
          "kw": "12:00 p.m. – 1:00 p.m."
        },
        {
          "q": "When is the ATM Zone open?",
          "options": [
            "24/7",
            "Mon–Fri only",
            "Until 4:30 p.m.",
            "Until 9:00 p.m."
          ],
          "ans": 0,
          "kw": "Open 24/7"
        },
        {
          "q": "What should customers do if they lose a card?",
          "options": [
            "Call 1900-555-888",
            "Visit after lunch",
            "Send a parcel",
            "Wait until Monday"
          ],
          "ans": 0,
          "kw": "Call 1900-555-888 immediately"
        },
        {
          "q": "Where can customers get help setting up mobile banking?",
          "options": [
            "Counter 1",
            "ATM Zone",
            "Post Office",
            "Online only"
          ],
          "ans": 0,
          "kw": "available at Counter 1"
        }
      ]
    },
    "speak": {
      "part1": [
        {
          "subtopic": "Banking Tasks",
          "questions": [
            {
              "q": "What do you say when opening a bank account?",
              "tip": "Nêu loại tài khoản + đưa giấy tờ.",
              "sample": "Good morning, I’d like to open a personal savings account. Here is my ID card."
            },
            {
              "q": "Do you prefer mobile banking or visiting a branch?",
              "tip": "So sánh tốc độ và an toàn.",
              "sample": "I use mobile banking for daily transfers because it’s instant, and visit the branch only for paperwork."
            }
          ]
        },
        {
          "subtopic": "Post Office Tasks",
          "questions": [
            {
              "q": "How do you ask for postage cost?",
              "tip": "Nêu nơi nhận + gói thường/nhanh.",
              "sample": "Excuse me, how much is express postage to send this parcel to Hanoi?"
            },
            {
              "q": "Why is a tracking number useful?",
              "tip": "Theo dõi hành trình, yên tâm.",
              "sample": "It lets you check where your parcel is online and confirm when it arrives safely."
            }
          ]
        }
      ],
      "part2": {
        "topic": "Role-play: Send an express parcel at the post office and confirm delivery time and tracking.",
        "bullets": [
          "Say where the parcel is going",
          "Ask about standard vs. express postage",
          "Ask how many days delivery takes",
          "Confirm you have the tracking number"
        ],
        "sample": "Hello! I’d like to send this parcel to Hanoi. How much is the difference between standard and express mail? Express sounds great since I need it there in two days. Here’s the postage fee—could you show me my tracking number on the receipt? Thank you!"
      }
    },
    "sentenceBuilding": [
      {
        "cues": "I / would like / open / savings account / ID card.",
        "sample": "I would like to open a savings account with my ID card.",
        "hint": "would like to + V"
      },
      {
        "cues": "Double-check / account number / before / transfer.",
        "sample": "Double-check the account number before making a transfer.",
        "hint": "before + V-ing"
      },
      {
        "cues": "This parcel / weigh / two kilos / go / Hanoi.",
        "sample": "This parcel weighs two kilos and goes to Hanoi.",
        "hint": "Chủ ngữ số ít 'weighs... goes'"
      },
      {
        "cues": "How much / be / express postage / envelope?",
        "sample": "How much is the express postage for this envelope?",
        "hint": "postage for"
      },
      {
        "cues": "Save / tracking number / check / delivery updates.",
        "sample": "Save your tracking number to check delivery updates.",
        "hint": "to + V chỉ mục đích"
      },
      {
        "cues": "Lost card / call / hotline / immediately.",
        "sample": "If you lose your card, call the hotline immediately.",
        "hint": "Câu điều kiện loại 1"
      }
    ]
  }
};
