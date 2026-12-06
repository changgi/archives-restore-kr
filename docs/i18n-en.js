/* 기록유산 복원 아카이브 — English content layer (KO/EN toggle)
   정적 페이지(docs/index.html)가 window.ARK_EN 을 읽어 영문 화면을 그린다.
   · 사례 44건의 제목·설명·기관·유형·수량
   · 복원 공정 4유형, 사전 진단 6유형·4형태·5공정, 보존환경 8재질
   · 공법 비교 6재질 × 6훼손 유형(36공법)
   문서(.doc)는 국내 발주용이라 한국어로 생성된다. */
window.ARK_EN = {
  lang: "en",

  svc: {
    "복원": "Restoration",
    "복원·복제": "Restoration & reproduction",
    "복제": "Reproduction",
    "보존처리·디지털화": "Conservation & digitization",
    "보존처리·디지털화·오디오복원": "Conservation, digitization & audio restoration",
    "디지털화·디지털복원": "Digitization & digital restoration",
    "응급복구": "Emergency recovery"
  },
  cat: { "종이류": "Paper", "시청각": "Audiovisual" },

  typeDesc: {
    "복원": "Conservation treatment returns a damaged original to its former appearance.",
    "복원·복제": "The original is restored and a reproduction made for exhibition and access.",
    "복제": "A reproduction is produced to prevent further damage to the original.",
    "보존처리·디지털화": "Physical conservation and high-resolution digitization are carried out together.",
    "보존처리·디지털화·오디오복원": "Conservation and digitization are combined with audio restoration.",
    "응급복구": "Emergency stabilisation immediately after soaking or disaster prevents further loss.",
    "디지털화·디지털복원": "Analogue media are migrated to digital and degraded image and sound restored."
  },

  cases: {
    "6d26fe1b-ba03-43fb-a7d5-bedc0778fc3a": { t: "\"Boseong Alumni Bulletin\", first issue (1921); \"Sinheung Cheongnyeon\", first issue (1924)", o: "Gachon Museum", s: "복원", c: "종이류", q: "2 items · 33 sheets", d: "Alumni bulletins showing educational institutions and student activities under Japanese colonial rule." },
    "9f088492-aaff-4a51-b01d-6800656f0dac": { t: "Architect Kim Su-geun's design portfolio (1965)", o: "Seoul Metropolitan Office of Education", s: "복원", c: "종이류", q: "1 item · 21 sheets", d: "A portfolio of original architectural drawings showing the architect's design methodology." },
    "5e971e48-2ee0-4cd4-b75f-c8f7adc0e533": { t: "Daejeong 8th-year Security Law case: Prosecutor Seokcheon's records (1919)", o: "Democracy and Human Rights Memorial Hall", s: "복원", c: "종이류", q: "1 item · 234 sheets", d: "Investigation records by a Japanese prosecutor concerning participants in the March 1st Movement in Hamgyeong Province." },
    "fcf7a5bd-dd99-40e6-8fa9-1ab6d3aab62f": { t: "Royal appointment edict for Park Jin, Deputy Minister of the Privy Council (1593), and others", o: "Paju Central Library", s: "복원", c: "종이류", q: "9 items · 14 sheets", d: "Official appointment documents issued to General Park Jin during the Joseon dynasty." },
    "f2adbe01-35a9-4e4d-a34c-d79efff8818f": { t: "Handwritten documents and letters of Yeo Un-hyeong (as listed, 1980–1940s)", o: "Mongyang Memorial Hall", s: "복원", c: "종이류", q: "31 items · 90 sheets", d: "Personal correspondence and documents of an independence activist from the independence movement period." },
    "28146fac-1fdd-45fc-b396-9aef63ae9bf0": { t: "Review ledgers of the Korean Children's Comics Self-Regulation Committee (1967–1968)", o: "Korea Webtoon Industry Association · Korea Manhwa Museum", s: "복원", c: "종이류", q: "1 item · 101 sheets", d: "Censorship records documenting pre-publication review approvals under the military regime." },
    "23642010-f612-486a-99eb-6c6673493ae3": { t: "Hampyeong Sweet Potato Incident progress report (1977) and others", o: "Korea Democracy Foundation", s: "복원", c: "종이류", q: "3 items · 28 sheets", d: "Documents from the 1977 farmers' movement, recording agricultural fraud and the activists' response in detail." },
    "7179763d-dc88-4aac-88ff-f63e6eaf0a19": { t: "Director Na Un-gyu's photo album (1930s)", o: "Korean Film Council", s: "복원", c: "종이류", q: "1 item · 44 sheets", d: "A scrapbook of film-production photographs compiled by the director himself." },
    "348fdbca-6161-4a4d-8903-d87828be870d": { t: "Rosetta Sherwood Hall's scroll travel letters (1890)", o: "Yanghwajin Foreign Missionaries Memorial Hall", s: "복원", c: "종이류", q: "2 items", d: "Letters recording a medical missionary's 1890 journey through Joseon, describing early medical missionary work in detail." },
    "692be8c0-0abf-4977-818d-b1a2dc3d8529": { t: "An Jong-hwa's forty-year history of Korean cinema (1940s)", o: "Korean Film Council", s: "복원", c: "종이류", q: "1 item · 135 sheets", d: "The only surviving handwritten manuscript chronicling the Korean film industry from 1922 to 1948." },
    "8df66a1d-c838-49e6-aa5d-416685a41f87": { t: "Yeonhaeng Eumcheong Gon (1737–1805)", o: "Dankook University Seok Juseon Memorial Museum", s: "복원", c: "종이류", q: "1 item · 22 sheets", d: "A handwritten draft including portions of a travelogue not found in the published edition." },
    "234ffca0-7d45-4107-84c9-2afa01b23c94": { t: "Train operation timetable (1953)", o: "Railroad Museum", s: "복원", c: "종이류", q: "1 item · 21 sheets", d: "A railway timetable showing nationwide train services after the Korean War." },
    "5aba3daa-2b43-44d2-956b-a98d981fd066": { t: "Yeolha Piseorok (1737–1805)", o: "Dankook University Seok Juseon Memorial Museum", s: "복원", c: "종이류", q: "1 item · 30 sheets", d: "A handwritten manuscript recording a thinker's intellectual journey and revisions." },
    "c85399d5-d108-434b-8036-d0b8a68ba488": { t: "Unsu-ji (1675)", o: "Imsil County Office", s: "복원", c: "종이류", q: "1 item · 98 sheets", d: "A privately compiled 17th-century local gazetteer, including rare Korean-language poetry and regional history." },
    "74b0eea6-c896-4978-ad6d-54a1946382c5": { t: "Misailok (1896–1897)", o: "Dankook University Seok Juseon Memorial Museum", s: "복원", c: "종이류", q: "1 item · 33 sheets", d: "A diary recording a diplomat's service at the Korean legation in the United States in 1896–1897." },
    "5ac3fb08-cbd6-49ac-be93-6ab12808b062": { t: "Ildong Jangyuga (copied 1877 / bound 2 July 1897)", o: "Dankook University Seok Juseon Memorial Museum", s: "복원", c: "종이류", q: "2 items · 93 sheets", d: "A Korean-language epic poem recording a diplomat's 1763–1764 mission to Japan." },
    "90282986-4a4b-4f1c-b2f0-daf4d58582dd": { t: "Kim Su-yeon's Hongpae (1434) and Kim Ho-in's royal edict (1450)", o: "Private collection, Gimhae Kim clan", s: "복원", c: "종이류", q: "2 items · 2 pieces", d: "Official appointment documents for 15th-century military officials." },
    "13f44984-b7d5-406d-92a0-101fe13b3e6c": { t: "Kim Seung-tae, independence activist (1919–1920)", o: "Gimhae City Hall", s: "복원", c: "종이류", q: "1 item", d: "A mother's own account of her son's independence activism and the family's persecution." },
    "0f79ff1b-2a36-4d38-bcdd-5d250050303b": { t: "Baekjo, first issue (1922)", o: "Nogak Hong Sa-yong Literary Museum", s: "복원·복제", c: "종이류", q: "1 item · 144 sheets", d: "The first purely literary magazine representing the literary movement after independence." },
    "643d8a9f-82d0-48f8-964a-056053387234": { t: "Records related to activist Lee Han-yeol (1980s)", o: "Lee Han-yeol Memorial Hall", s: "복원·복제", c: "종이류", q: "21 items · 108 sheets", d: "Personal records documenting a student activist's participation in the democracy movement." },
    "7d34f28c-5c02-4909-a07b-ca1704024dfb": { t: "Records related to activist Lee Han-yeol (audiovisual)", o: "Lee Han-yeol Memorial Hall", s: "디지털화·디지털복원", c: "시청각", q: "16 photographs · 1 audio recording", d: "Photographs and audio recordings documenting the life of a student democracy activist." },
    "daf04708-b620-428e-8583-5685d498baa1": { t: "Mal-ui Sori (1914)", o: "Korean Language Society", s: "복원·복제", c: "종이류", q: "1 item", d: "The first modern Korean phonology study, which advanced nationalist linguistics." },
    "0b92e599-5fb3-44ee-a86a-27056eecf614": { t: "\"Saemaeul Sae Incheon\" LP (Incheon Metropolitan City)", o: "Incheon Metropolitan City", s: "보존처리·디지털화·오디오복원", c: "시청각", q: "1 item", d: "A vinyl record of a city anthem, digitized together with audio restoration." },
    "aadd3942-921b-4dc1-b456-3cd1dd729086": { t: "1930s photographic prints mounted on glass (Busan Metropolitan City)", o: "Busan Metropolitan City", s: "보존처리·디지털화", c: "시청각", q: "5 items", d: "Glass-mounted photographs requiring specialist separation work and high-resolution scanning." },
    "cda4ddb7-a6a4-42fe-8a5e-968e7fd22336": { t: "Gungminbo, Declaration of Korean Independence, and two others", o: "Independence Hall of Korea", s: "복원·복제", c: "종이류", q: "4 items", d: "Historically significant publications from the independence period, stabilised through deacidification." },
    "0641abfa-6646-4e12-93f6-0f8b43b7679c": { t: "Classified document: Business Line and Other Demolition-Only Plans (1944)", o: "Railroad Museum", s: "복원·복제", c: "종이류", q: "1 item", d: "A plan to alter railway facilities during the Japanese wartime period." },
    "6f783ce1-3209-4f8d-a17e-87a0b22f8619": { t: "Works in the collection of the Seoul Museum of Art", o: "Seoul Museum of Art", s: "보존처리·디지털화", c: "시청각", q: "3 items", d: "Contemporary multimedia artworks requiring specialist conservation treatment and digital documentation." },
    "1b294789-d4e4-43e9-9d13-75d1eb8e7823": { t: "Stage sketches by Won Woo-jeon (1920s–60s) and one other", o: "Arts Council Korea", s: "복제", c: "종이류", q: "2 items", d: "Colour production sketches by a pioneering stage designer, documenting theatre history." },
    "096d7449-3c68-4b72-828e-9a59876c4890": { t: "Hwangsseong Sinmun (1908)", o: "Chungcheongbuk-do", s: "복원·복제", c: "종이류", q: "1 item", d: "A pre-colonial nationalist newspaper documenting anti-foreign sentiment and modernization." },
    "929daf8b-8c7e-4506-878b-ecc69e153b6f": { t: "Seoul Metro Line 1 geological and civil-engineering site photographs (1970s)", o: "Seoul Metro", s: "복원·복제", c: "시청각", q: "1 item · 92 sheets", d: "Subway construction records digitized through colour correction and archival restoration." },
    "2fceee9a-b662-49ee-95de-a4299682bb95": { t: "Emergency recovery of Sewol ferry salvage records", o: "Sewol Ferry Hull Investigation Committee · National Forensic Service", s: "응급복구", c: "종이류", q: "113 items", d: "Water-soaked records restored for forensic analysis and evidence preservation." },
    "5e890086-87d0-490c-9111-cfe8be5b4a8e": { t: "Son Kee-chung's National Festival documentary film (1936)", o: "Son Kee-chung Memorial Hall", s: "복원·복제", c: "시청각", q: "1 item", d: "An Olympic documentary featuring a Korean marathoner, restored from deteriorated film." },
    "cff93875-a6a6-494a-a5b8-55c92b35d0d9": { t: "Ahn Jung-geun's blood-written postcard (1909)", o: "Independence Hall of Korea", s: "복원·복제", c: "종이류", q: "1 item", d: "A handwritten message written in blood by the independence activist." },
    "979cb077-0a95-4716-88e4-4b3eff41a415": { t: "Manuscript of the Great Korean Dictionary, volumes ㅇ and ㅎ (1929–42)", o: "Independence Hall of Korea", s: "복원·복제", c: "종이류", q: "2 items", d: "A handwritten dictionary manuscript produced in resistance to Japan's assimilation policy." },
    "9dc37b42-b375-47d0-89ee-51924c2fdd20": { t: "Korea's first female aviator and her commission documents (1926–29)", o: "Soongeui Girls' High School", s: "복원·복제", c: "종이류", q: "5 items", d: "Aviation licence records of Kwon Ki-ok, Korea's first female pilot." },
    "631fa4c1-75a4-4084-afa7-deafa28bf3f0": { t: "Sinje Yeoji Jeondo (1844) and Haejwa Jeondo (mid-19th century)", o: "Dokdo Museum", s: "복원·복제", c: "종이류", q: "2 items", d: "Historical Korean and Japanese maps accurately depicting Dokdo and territorial waters." },
    "b253222a-26a3-4b3c-a353-82308a57ff68": { t: "Jido Guyeok Illamdo (1936), Daehan Jeondo (1899), and others", o: "Independence Hall of Korea", s: "복원", c: "종이류", q: "5 items", d: "Japanese military maps that accurately mark Dokdo, supporting territorial claims." },
    "9696e8c4-4a26-43cd-95ff-4ebbe1ff38d5": { t: "March 1st Declaration of Independence (1919)", o: "Democracy and Human Rights Memorial Hall", s: "복원·복제", c: "종이류", q: "1 item", d: "An original copy of the declaration distributed during the March 1st protests." },
    "700e8d73-cae6-4d0c-a57c-cd71f113de97": { t: "Newspapers related to the April 19 Uprising (1960) and others", o: "Korea University Museum", s: "복원·복제", c: "종이류", q: "2 items", d: "Contemporary newspaper coverage of the 1960 student uprising against authoritarian rule." },
    "6bc98991-69ac-491e-a736-c9c61b204259": { t: "Hangul letters excavated from the tomb of Lady An Jeong (late 15th century)", o: "Daejeon History Museum", s: "복원", c: "종이류", q: "3 items", d: "The oldest known Hangul letter, believed to predate 1490, excavated from a tomb." },
    "ea44a89f-a1e3-48db-87ca-ad6384ba780f": { t: "March 1st Declaration of Independence (1919), Dosan An Chang-ho's diary (1920), and others", o: "Independence Hall of Korea", s: "복원·복제", c: "종이류", q: "16 items", d: "Various editions of the declaration and diaries of prominent independence activists." },
    "2dc68c8c-ede3-4be7-b74d-629892897551": { t: "Uigwe of the 1759 royal wedding of King Yeongjo and Queen Jeongsun", o: "Kyujanggak Institute for Korean Studies, Seoul National University", s: "복제", c: "종이류", q: "1 item", d: "A UNESCO-listed record of a royal wedding ceremony, documenting court protocol." },
    "e25b229c-e095-4f1b-bfaf-db765e6fe990": { t: "Dong-A Ilbo first issue (1920) and the 1936 page with the Japanese flag removed", o: "Dong-A Ilbo", s: "복원", c: "종이류", q: "1 item", d: "A record of resistance in which a Korean newspaper covertly removed the Japanese flag from an Olympic photograph." },
    "f7cf7409-fdc1-4a66-82da-2e3aec74bb3d": { t: "Sinjeong Man-guk Jeondo, New Complete Map of the World (1810)", o: "Seoul National University Library", s: "복원", c: "종이류", q: "1 item", d: "An 1810 official Japanese map labelling the East Sea as the Korean Sea." }
  },

  caseBrief: {
    "함평고구마 사건 경과 보고(1977) 등": { mat: "Paper · handwritten and printed document", dmg: "Damage not stated publicly — confirmed by a condition survey before treatment", act: "Select cleaning, deacidification, mending, backing and digitization to suit condition; dry and inspect" },
    "로제타 셔우드 홀의 두루마리 기행편지(1890)": { mat: "Paper · hanji scroll letters", dmg: "Damage not stated publicly — confirmed by a condition survey before treatment", act: "Survey mounting and backing layers → clean, mend and re-back → restore scroll form · store in a protective box" },
    "손기정 민족의 제전 기록영화(1936년)": { mat: "Film · documentary", dmg: "Deterioration — public text cites 'deteriorated film'", act: "Clean and stabilise film → high-resolution scan and colour-corrected digital restoration → screening duplicate; original in dark storage" },
    "안중근 단지 혈서 엽서(1909년)": { mat: "Paper · postcard", dmg: "Damage not stated publicly — confirmed by a condition survey before treatment", act: "Solubility test on the blood-written strokes → dry clean and local mending → viewing duplicate" },
    "김수연 홍패(1434) 및 김호인 교지(1450)": { mat: "Paper · historic document (edict, hongpae)", dmg: "Damage not stated publicly — confirmed by a condition survey before treatment", act: "Survey mounting → cleaning (solubility test), mending and backing → flat storage" },
    "열차운행계획표(1953)": { mat: "Paper · printed table", dmg: "Damage not stated publicly — confirmed by a condition survey before treatment", act: "Cleaning → deacidification → mending → backing → digitization → dry and inspect" }
  },

  dmg: {
    "충해": {
      name: "Insect damage",
      title: "Where insects burrowed, the fibres broke",
      lede: "Insect feeding tunnels through covers into the text block. The problem is not the hole itself but the broken fibres and the frass left behind. Dust that absorbs moisture becomes secondary mould.",
      signs: [
        ["Insect tunnelling", "Round or irregular holes starting at the edges and running inward."],
        ["Frass and dust", "Pellets left in folds absorb moisture and become the seed of staining and mould."],
        ["Weakened fibres", "Edges around holes crumble; even turning pages by hand increases loss."]
      ],
      first: "Isolate · cold storage",
      level: "Medium",
      symptoms: "Insect holes · chewed edges · frass",
      phys: "Dry cleaning · loss repair · backing",
      tech: "High-resolution capture · loss-area texture",
      ai: "Automatic insect-hole mapping · candidate readings for lost characters",
      steps: [
        ["Isolate and survey", "Identify the pest and its activity traces, and build a damage map document by document.", "Automatically detect insect holes in high-resolution captures to build a damage map."],
        ["Disinfest and stabilise", "Use vacuum or low-oxygen (nitrogen) treatment or freezing. Chemical fumigation risks residues in paper and ink.", "Compare captures before and after treatment to check photographically for surviving insects."],
        ["Dry cleaning", "Remove dust, eggs and insect remains with a soft brush and micro-vacuum.", "Mark the areas that need cleaning through surface-defect detection."],
        ["Repair losses", "Fill holes with mulberry-fibre pulp and hanji pieces, matching the surrounding colour.", "Recommend repair-paper colour and thickness from surrounding fibre statistics, and offer candidate readings for lost characters with evidence and confidence. The original is never covered."],
        ["Backing", "Support broken fibres by attaching thinner mulberry paper to the reverse.", "Compare undulation and creases after backing with 3D scanning."],
        ["Dry, press and store", "Dry slowly, press, and manage at 20±2℃ and 45–55% RH with pest control and regular inspection.", "Track storage-environment records and damage change over time."]
      ]
    },
    "수해": {
      name: "Water damage",
      title: "Wet paper becomes a block as it dries",
      lede: "Water-soluble ink bleeds with the water, and mould explodes after 48 hours. The first response decides most of the outcome.",
      signs: [
        ["Blocking", "Wet pages dry stuck together into a solid block; if they cannot be separated, the text is lost."],
        ["Ink bleeding", "Water-soluble ink spreads with the water and letter boundaries collapse."],
        ["Soiling and mould", "Mud and rust settle, and if left damp mould spreads within 48 hours."]
      ],
      first: "Freeze (−20℃) · keep damp",
      level: "High",
      symptoms: "Blocking · ink bleeding · mould",
      phys: "Freezing/freeze-drying · block separation · re-backing",
      tech: "Multispectral imaging · registration",
      ai: "Lost-ink detection · bleed-boundary tracking",
      steps: [
        ["Emergency stabilisation", "Before it dries, keep the item damp, wrap it in plastic and freeze at −20℃. Air-drying is forbidden.", "Photograph the soaked area and contamination to prioritise emergency recovery."],
        ["Thaw and separate", "Sublimate moisture by vacuum freeze-drying, or thaw and separate the sheets one by one with a micro-spatula.", "Register before and after images to measure distortion and shrinkage."],
        ["Cleaning", "Wash away soiling and acid on a suction table with deionised water to stop the spread.", "Use multispectral imaging to find ink traces invisible to the eye."],
        ["Repair and re-back", "Repair losses and support the sheet with new backing.", "Propose candidate lost strokes and automatically trace bleed boundaries."],
        ["Re-read", "Re-read blurred and erased text with magnification and optical equipment.", "Overlay infrared and hyperspectral images to assist reading of erased layers."],
        ["Dry and store", "Dry slowly in a low-humidity drawer and watch for mould recurrence.", "Automatically detect mould spots for early warning."]
      ]
    },
    "산화": {
      name: "Acidification",
      title: "Paper becomes its own acid and crumbles",
      lede: "Browning and embrittlement cannot be reversed; deacidification only slows their progress. Iron-gall ink eats away the paper around the letters.",
      signs: [
        ["Browning and embrittlement", "Margins yellow and edges crumble; acidity falls to pH 4–5."],
        ["Ink corrosion", "Iron-gall ink oxidises and perforates the paper around the letters."],
        ["Deterioration and fading", "Film emulsion layers degrade and colour fades."]
      ],
      first: "Separate from acidic materials · light protection and low temperature",
      level: "Medium",
      symptoms: "Browning · embrittlement · ink corrosion",
      phys: "Deacidification and alkaline buffering · cleaning · backing",
      tech: "Colour difference (ΔE) · pH records · transmitted-light imaging",
      ai: "Corrosion mapping · deterioration grading",
      steps: [
        ["Measure acidity", "Survey pH and ink corrosion to set the treatment scope.", "Build an ink-corrosion map from reflected and transmitted images and grade deterioration automatically."],
        ["Dry cleaning", "Remove surface soiling so treatment solutions penetrate evenly.", "Detect micro-cracks and lifting to flag at-risk areas before cleaning."],
        ["Deacidify and buffer", "Neutralise residual acid with calcium hydroxide or magnesium bicarbonate and leave an alkaline buffer.", "Record colour difference and pH before and after, and attach them to the document automatically."],
        ["Clean and dry", "Clean with deionised water and dry without warping.", "Detect crack formation during drying."],
        ["Back and repair", "Support weakened areas with thin hanji.", "Measure undulation and thickness change with 3D scanning."],
        ["Store", "Store in acid-free boxes with buffered board at 18–20℃ and 45–50% RH.", "Predict deterioration rate from colour change over time."]
      ]
    },
    "배접 탈락": {
      name: "Backing detachment",
      title: "The record of a layer that lost its support",
      lede: "The backing is the original's support. As the adhesive ages, layers lift and cockle, and the wrong order tears the original. Reading the layer structure first is half the work.",
      signs: [
        ["Lifting and cockling", "The backing separates from the original and rises like a wave."],
        ["Delamination", "Wheat-starch adhesion fails, layers split, and scrolls and albums warp."],
        ["Support separation", "The support and original separate, as with photographs mounted on glass or board."]
      ],
      first: "Flat storage · never press",
      level: "High",
      symptoms: "Lifting · cockling · delamination",
      phys: "Dry separation · residual paste removal · re-backing",
      tech: "OCT and infrared cross-section imaging",
      ai: "Delamination-surface visualisation · stroke registration tracking",
      steps: [
        ["Survey layer structure", "Check fibre direction, thickness of each layer and the adhesive.", "Visualise delamination planes with OCT and infrared cross-section imaging."],
        ["Dry separation", "Starting from a safe corner, lift the layers little by little with a micro-spatula.", "Track stroke registration to detect shifts during separation."],
        ["Remove residual paste", "Remove adhesive residue with wet or enzymatic cleaning.", "Locate remaining paste with ultraviolet fluorescence imaging."],
        ["Re-back", "Reattach with thinner mulberry paper, aligned to the fibre direction.", "Recommend the thickness and weight of the backing paper."],
        ["Dry and press", "Dry slowly between board and felt to prevent warping.", "Compare flatness and undulation in 3D."],
        ["Mount and store", "Restore the scroll or frame form and manage the environment.", "Automatically produce before-and-after comparison video and a report."]
      ]
    }
  },

  dxFmt: {
    "한지 고문서": {
      k: "Hanji historic document", sub: "Mulberry-fibre paper · mounted works",
      cautions: [
        { s: "Survey the mounting (scroll or frame) and backing layers first, and never use water before separating the layers.", p: ["배접"] },
        { s: "Traditional dyes and ink are water-sensitive, so run a solubility test on the margins before cleaning.", p: ["세척"] }
      ],
      env: [
        ["Temperature", "20±2℃"],
        ["Relative humidity", "50±5%"],
        ["Illuminance", "≤50lx · exhibition 100lx, UV ≤75μW/lm"],
        ["Storage", "Flat in acid-free boxes · scrolls and frames laid flat in protective boxes"],
        ["Display", "≤3 consecutive months · record lux and UV"],
        ["Inspection", "Annual condition check · look for insects and mould"]
      ]
    },
    "도면": {
      k: "Architectural drawings", sub: "Design drawings · blueprints",
      cautions: [
        { s: "Large drawings fail first at folds and roll marks, so flat storage is the rule.", p: ["배접", "세척"] },
        { s: "Blueprint and Ozalid drawings are sensitive to alkali and water; do not deacidify or clean them, or apply only local tests first.", p: ["탈산", "세척"] }
      ],
      env: [
        ["Temperature", "18–20℃"],
        ["Relative humidity", "45–55%"],
        ["Illuminance", "≤50lx"],
        ["Storage", "Large flat drawers · roll tubes ≥10cm diameter, image side inward"],
        ["Display", "≤3 months; long hanging causes distortion · use a support board"],
        ["Inspection", "Annual unrolling check · fold and roll marks"]
      ]
    },
    "근대 양지": {
      k: "Modern machine paper", sub: "Newspapers · modern publications",
      cautions: [
        { s: "1930s–1990s machine paper and newsprint are often already embrittled; handling alone before survey can increase loss.", p: null },
        { s: "Deacidification does not restore paper strength, so handling and storage environment must be managed together.", p: ["탈산"] }
      ],
      env: [
        ["Temperature", "18–20℃"],
        ["Relative humidity", "45–50%"],
        ["Illuminance", "≤50lx · minimise exposure when copying or scanning"],
        ["Storage", "Acid-free buffered boxes · separate from acidic materials such as newsprint, vinyl and corrugated board"],
        ["Display", "Display duplicates as a rule · originals ≤3 months"],
        ["Inspection", "Annual condition check · yellowing and embrittlement"]
      ]
    },
    "사진": {
      k: "Photographs", sub: "Prints · glass plates",
      cautions: [
        { s: "Gelatin emulsion swells and dissolves in water, so never wet-clean without a photographic conservator's judgement.", p: ["세척"] },
        { s: "For photographs mounted on glass or board, survey the emulsion before separation and never force them apart.", p: ["배접"] }
      ],
      env: [
        ["Temperature", "15–18℃ (lower if possible)"],
        ["Relative humidity", "30–40% · no sudden change"],
        ["Illuminance", "≤50lx · exhibition ≤3 months"],
        ["Storage", "No contact with emulsion · acid-free, PVC-free envelopes and boxes · film stored separately"],
        ["Display", "Duplicates recommended · originals with UV filtering"],
        ["Inspection", "Annual condition check · silver mirroring and discolouration"]
      ]
    }
  },

  dxDmg: {
    "산성화·황변": {
      k: "Acidification & yellowing", sign: "Browning · embrittlement · low pH",
      first: "Separate from acidic materials (newsprint, vinyl, corrugated board) and store flat in an acid-free box",
      cautions: [
        { s: "Deacidification slows deterioration; it does not restore colour or strength already lost to browning and embrittlement.", p: ["탈산"] },
        { s: "For documents with iron-gall ink, assess ink corrosion before deacidification and avoid alkaline contact.", p: ["탈산"] }
      ],
      notes: {
        세척: "Dry-surface clean, then test ink solubility before suction cleaning with deionised water. Buffer-clean areas below pH 5.0.",
        탈산: "Deacidify with calcium hydroxide or magnesium bicarbonate and leave 0.5–1.5% residual alkali. Measure pH and colour difference before and after.",
        보강: "Locally mend embrittled edges and fold lines with thin mulberry paper.",
        배접: "Decide full backing by the strength of the original; if heavily embrittled, prefer acid-free box storage to backing.",
        디지털화: "Capture at 600dpi or higher before and after treatment, recording ΔE as a baseline for later deterioration."
      }
    },
    "찢어짐·결실": {
      k: "Tears & losses", sign: "Tears · losses · creases",
      first: "Collect torn fragments in an envelope, store flat and never tape them temporarily",
      cautions: [
        { s: "Keep torn fragments in a separate envelope and never apply temporary tape.", p: null },
        { s: "Photograph original positions and overlaps before filling losses.", p: null }
      ],
      notes: {
        세척: "Dry-clean only on a flat surface so tear edges do not shift; do not wet-clean before mending.",
        탈산: "If there are many losses, postpone deacidification until after mending.",
        보강: "Fill losses with wheat-starch paste and mulberry-fibre pulp; join tears along the fibre direction and support joins with thin hanji from behind.",
        배접: "After mending, spread the load with a full backing of mulberry paper thinner than the original.",
        디지털화: "Photograph and record loss locations before repair, then re-shoot under the same conditions afterwards."
      }
    },
    "곰팡이·오염": {
      k: "Mould & soiling", sign: "Mould spots · stains · dust",
      first: "Isolate and seal immediately, lower humidity below 50% and separate from other records",
      cautions: [
        { s: "Spores spread through the air: isolate before work and use a mask, gloves and ventilation.", p: null },
        { s: "Mould recurs above 60% RH, so dry the environment before cleaning.", p: null }
      ],
      notes: {
        세척: "After isolation, remove spores and dust with a HEPA vacuum and soft brush. Clean soiled areas locally on a suction table; bleach mould spots only minimally.",
        탈산: "Deacidify areas acidified by mould metabolites after cleaning and drying.",
        보강: "Locally support fibres weakened by mould.",
        배접: "Back only after cleaning and drying; never back while damp.",
        디지털화: "Capture the pre-treatment condition at high resolution to record contamination distribution as a baseline."
      }
    },
    "배접 박리": {
      k: "Backing detachment", sign: "Lifting · cockling · delamination",
      first: "Store flat, do not press, avoid sudden humidity changes",
      cautions: [
        { s: "Do not press lifted layers by hand or pull them apart.", p: ["배접"] },
        { s: "Humidity swings enlarge detachment, so keep cushioned packing during transport and storage.", p: null }
      ],
      notes: {
        세척: "Water penetrating a detached layer splits it further, so dry-clean only; wet treatment comes after separation.",
        탈산: "Apply only to the original paper after separating the backing.",
        보강: "Locally mend lifted edges and losses of the original.",
        배접: "Survey layer structure → dry separation → remove residual paste → re-back with thinner mulberry paper → dry on board with felt and weight.",
        디지털화: "Photograph each layer before and after separation and check stroke registration."
      }
    },
    "먹번짐·잉크 번짐": {
      k: "Ink bleeding", sign: "Bleeding · lost strokes · ink diffusion",
      first: "No water contact, store flat, no further rubbing",
      cautions: [
        { s: "Rubbing with water or alcohol spreads the bleed. Never wet-treat without a solubility test.", p: ["세척"] },
        { s: "Preserve the bleeding original together with a digital reading copy to keep a record.", p: ["디지털화"] }
      ],
      risk: {
        세척: "Wet cleaning is prohibited because ink and water-soluble inks may bleed; dry-clean only.",
        탈산: "Alkaline solution may worsen bleeding, so defer deacidification to specialist judgement."
      },
      notes: {
        세척: "Avoid water; dry-clean only. Wet treatment only after ink fixing, as a local test by a conservator.",
        탈산: "Defer deacidification for documents with water-soluble ink or ink stick; alkaline solution may increase bleeding.",
        보강: "Dry-mend bleeding areas; do not rub with wet paste.",
        배접: "After ink fixing, back with minimal wet or dry adhesion.",
        디지털화: "Read erased layers with infrared and hyperspectral imaging and preserve the multispectral images; produce a surrogate viewing copy."
      }
    },
    "테이프·접착제 잔여": {
      k: "Tape & adhesive residue", sign: "Tape stains · adhesive discolouration · tackiness",
      first: "No heat or solvents; do not stick anything on top of the tape",
      cautions: [
        { s: "Do not place a heated spatula directly on ink or film emulsion.", p: ["세척"] },
        { s: "Tell users in advance that old adhesive may leave discolouration and embrittlement.", p: null }
      ],
      notes: {
        세척: "Remove the tape carrier dry; remove adhesive residue locally with solvent or gel packs. Test solvents on the margins first.",
        탈산: "Deacidify only residual acidic areas after adhesive removal.",
        보강: "Locally mend losses and fibre damage exposed by tape removal.",
        배접: "Back only after the adhesive and solvent are fully removed and dry.",
        디지털화: "Photograph before and after removal to record adhesive stains and lost strokes."
      }
    }
  },

  dxMat: {
    세척: "Deionised water, suction-table consumables, soft brushes and blotting paper",
    탈산: "Calcium hydroxide and magnesium bicarbonate; pH and colour-difference consumables",
    보강: "Mulberry paper, wheat-starch paste and natural adhesives",
    배접: "Mulberry paper thinner than the original, drying board and felt",
    디지털화: "600dpi capture, colour correction and storage media (equipment use included)"
  },
  dxStoreItem: "Acid-free boxes, envelopes and cushioning (one box per 20 sheets)",

  dxProc: {
    "세척": { en: "Cleaning", base: "Removes surface dust, soiling and acidic material so later treatments penetrate evenly.", caution: "Test ink and dye solubility first, and begin wet cleaning locally." },
    "탈산": { en: "Deacidification", base: "Neutralises residual acid and leaves an alkaline buffer, slowing yellowing and embrittlement.", caution: "Measure pH and colour difference first; do not apply to iron-gall ink or photographic emulsion." },
    "보강": { en: "Mending & consolidation", base: "Rebuilds broken fibres and losses with matching material to restore the strength of the original.", caution: "Use the same material and colour as the original, and use adhesives sparingly, mainly wheat-starch paste." },
    "배접": { en: "Backing", base: "Adds a mulberry-paper support thinner than the original behind it to bear transport and handling loads.", caution: "Use mulberry paper thinner than the original and prevent warping while drying." },
    "디지털화": { en: "Digitization", base: "Captures condition and reading results before and after treatment at high resolution for surrogate access and records.", caution: "Capture at 600dpi or higher and record colour difference and resolution. It does not replace the original." }
  }
};

/* ---- preservation environment: 8 materials ---- */
ARK_EN.envStd = {
  hanji: {
    k: "Hanji historic documents", sub: "Mulberry-fibre paper · mounted works",
    lede: "Mulberry fibre resists acid but is vulnerable to humidity and insects. Mounted works (scrolls, frames) and backed layers are stored flat while keeping their form.",
    rows: [
      ["Temperature", "20±2℃ · do not vary more than 2℃ in a day"],
      ["Relative humidity", "50±5% · no sudden change; keep below 60% in the rainy season"],
      ["Illuminance", "≤50lx normally · ≤100lx in exhibition"],
      ["UV", "≤75μW/lm · record lux and UV during display"],
      ["Container", "Flat in acid-free boxes · scrolls and frames laid flat in protective boxes"],
      ["Display & access", "≤3 consecutive months · wear gloves, do not touch with bare hands"],
      ["Inspection", "Annual condition check · look for insects and mould"]
    ],
    cautions: [
      "Inspect the cover and backing layers first, and never use water before separating the layers.",
      "Traditional dyes and ink are water-sensitive, so run a solubility test on the margins before cleaning or humidity work."
    ]
  },
  modern: {
    k: "Modern paper & newspapers", sub: "Printed matter, 1930s–1990s",
    lede: "Much of this paper is already acidified, making it most sensitive to humidity change and contact with acidic materials. Low temperature and acid-free buffered boxes come first.",
    rows: [
      ["Temperature", "18–20℃ · keep as low as possible"],
      ["Relative humidity", "45–50% · within ±5% over 24 hours"],
      ["Illuminance", "≤50lx · minimise exposure when copying or scanning"],
      ["UV", "≤75μW/lm · display duplicates"],
      ["Container", "Acid-free buffered boxes · separate from acidic materials such as newsprint, vinyl and corrugated board"],
      ["Display & access", "Display duplicates as a rule · originals ≤3 months"],
      ["Inspection", "Annual condition check · yellowing and embrittlement"]
    ],
    cautions: [
      "Embrittled newsprint can lose material from handling alone before survey, so move it on a support board.",
      "Deacidification does not restore paper strength, so storage environment and handling must be managed together."
    ]
  },
  map: {
    k: "Drawings & large paper", sub: "Design drawings · blueprints · posters",
    lede: "Folds and roll marks fail first. Store on a large flat surface; the light-sensitive layer of blueprints and Ozalid prints is vulnerable to light and alkali.",
    rows: [
      ["Temperature", "18–20℃ · stable"],
      ["Relative humidity", "45–55% · no sudden change"],
      ["Illuminance", "≤50lx · minimise exposure when copying or photographing"],
      ["UV", "≤75μW/lm · block light especially for blueprints"],
      ["Container", "Large flat drawers · roll tubes ≥10cm diameter, image side inward"],
      ["Display & access", "No long hanging · ≤3 months, with a support board"],
      ["Inspection", "Annual unrolling check · fold and roll marks"]
    ],
    cautions: [
      "Blueprint and Ozalid drawings are sensitive to alkali and water; do not deacidify or clean them, or apply only local tests first.",
      "Open rolled drawings slowly at around 50% RH and never press a fold line flat from the reverse."
    ]
  },
  silk: {
    k: "Silk & textiles", sub: "Silk fabrics · embroidery · costume",
    lede: "Silk is highly sensitive to light and humidity change and stretches under its own weight. Support fold lines and store at low illuminance.",
    rows: [
      ["Temperature", "18–22℃ · no sudden change"],
      ["Relative humidity", "45–55% · seasonal change should be gradual"],
      ["Illuminance", "≤50lx · lights off when stored"],
      ["UV", "≤30μW/lm recommended · 75μW/lm maximum"],
      ["Container", "Flat in acid-free boxes over washed cotton cloth and acid-free paper · long-term storage on padded roll tubes"],
      ["Display & access", "≤3 months · rotate fold lines, lower light for embroidery and dyed areas"],
      ["Inspection", "Every 6 months · fibre weakening, dye change, insect damage"]
    ],
    cautions: [
      "Hanging textiles stretch under their own weight, so flat storage is the rule.",
      "For costume with metal fittings or buttons, place acid-free buffered paper between metal and textile."
    ]
  },
  wood: {
    k: "Woodblocks & wood", sub: "Printing blocks · furniture · wooden objects",
    lede: "Wood shrinks and swells with humidity, so rapid drying is its greatest enemy. Never change an environment the object has adapted to without warning.",
    rows: [
      ["Temperature", "18–20℃ · stable"],
      ["Relative humidity", "50–60% · avoid rapid drying (45–55% for wood already adapted)"],
      ["Illuminance", "≤150lx · lights off when stored"],
      ["UV", "≤75μW/lm"],
      ["Container", "Prevent warping with supports and cushioning · combine ventilation with cushioning rather than sealing"],
      ["Display & access", "≤3 months · check cracks and open joints"],
      ["Inspection", "Annual condition and insect check · quarterly check for frass and pellets"]
    ],
    cautions: [
      "Sudden humidity change causes cracks, warping and open joints, so stabilise in the same environment before moving.",
      "If live insects or termite traces appear, do not seal or fumigate arbitrarily; call a pest-control specialist."
    ]
  },
  metal: {
    k: "Metal & metal artefacts", sub: "Iron · copper alloy · silver · fittings",
    lede: "Corrosion rate varies greatly with relative humidity. Dry conditions below 40% and blocking fingerprints and salts are the key.",
    rows: [
      ["Temperature", "18–22℃ · stable"],
      ["Relative humidity", "≤40% (≤35% for iron and steel) · keep dry with silica gel"],
      ["Illuminance", "≤300lx · lower for coated or painted surfaces"],
      ["UV", "≤75μW/lm"],
      ["Container", "Acid-free cushioning and PE bags · no contact with PVC, rubber or acidic paper"],
      ["Display & access", "Wear gloves · remove fingerprints and salts, manage humidity in sealed cases"],
      ["Inspection", "Every 6 months · rust, bronze disease, silver mirroring"]
    ],
    cautions: [
      "Bare-hand contact leaves salts that start corrosion, so handle with gloves.",
      "Replace silica gel before saturation and write the replacement date inside the container."
    ]
  },
  photo: {
    k: "Photographs & glass plates", sub: "Prints · glass plates · negatives",
    lede: "Photographic emulsions are vulnerable to water and abrasion, and colour photographs last longer in darkness. Never touch the emulsion surface.",
    rows: [
      ["Temperature", "15–18℃ · as low as possible (consider cold storage for colour)"],
      ["Relative humidity", "30–40% · no sudden change"],
      ["Illuminance", "≤50lx · exhibition ≤3 months"],
      ["UV", "≤75μW/lm · UV filtering"],
      ["Container", "No contact with emulsion · acid-free, PVC-free envelopes and boxes · store glass plates vertically"],
      ["Display & access", "Display duplicates · originals behind UV filtering"],
      ["Inspection", "Annual · silver mirroring, discolouration, lifting"]
    ],
    cautions: [
      "Gelatin emulsion swells and dissolves in water, so never wet-clean without a conservator's judgement.",
      "Glass plates break easily at the edges, so stand them vertically with a support."
    ]
  },
  film: {
    k: "Film & moving image", sub: "Documentary film · film media",
    lede: "Film is the most temperature-sensitive medium, and oxidation and acetic-acid gas damage neighbouring film. Cold, dry, dark storage is fundamental.",
    rows: [
      ["Temperature", "≤5℃ (0–5℃ for long-term) · watch for condensation when removing from cold storage"],
      ["Relative humidity", "30–40% · no sudden change"],
      ["Illuminance", "Dark storage · display digital restorations"],
      ["UV", "Block light · never project the original"],
      ["Container", "Sealed cans and film-specific containers · check for oxidation and acetic-acid gas"],
      ["Display & access", "Never project originals · screen restorations"],
      ["Inspection", "Annual check of winding, mould and oxidation · flammable film in separate fireproof storage"]
    ],
    cautions: [
      "Let cold-stored film acclimatise to room temperature without opening the seal, to prevent condensation.",
      "Separate film that smells of acetic acid and manage the gas with ventilation and adsorbents."
    ]
  }
};

/* ---- 6 materials x 6 damage types = 36 treatment methods ---- */
ARK_EN.cmpDmg = {
  "충해": { k: "Insect damage", sign: "Holes · frass · chewed edges" },
  "곰팡이": { k: "Mould", sign: "Spots · spores · mouldy odour" },
  "산성화": { k: "Acidification", sign: "Yellowing · embrittlement · corrosion" },
  "찢어짐": { k: "Tears", sign: "Tears · cracks · breaks" },
  "변색": { k: "Discoloration", sign: "Fading · staining · gloss change" },
  "결손": { k: "Loss", sign: "Loss · detachment · missing areas" }
};

ARK_EN.cmpMat = {
  paper: {
    k: "Paper & hanji", sub: "Historic documents · books · newspapers",
    lede: "Mulberry-fibre hanji and modern machine paper are both paper, but they respond differently to acid and humidity. Sort the cause of damage first, then commission only the steps needed among cleaning, deacidification, mending and backing.",
    note: "The scope of deacidification and backing varies greatly with the degree of embrittlement. Decide first whether a paid condition survey is included before requesting a quote.",
    first: [
      { t: "Now", s: "Move to a flat surface away from water, tape and direct sunlight." },
      { t: "Isolate", s: "Bag mould- or insect-damaged items separately from other records." },
      { t: "Record", s: "Photograph the front, back and damaged areas before treatment." }
    ],
    cells: {
      "충해": { m: "Dry cleaning · repair of insect damage", p: "Isolate → HEPA dry cleaning → remove frass and larval remains → local mulberry-pulp repair → disinfestation/fumigation by a pest-control specialist", n: "Fumigation is outside conservation scope. Check the pest-control licence, chemicals used and ventilation records separately." },
      "곰팡이": { m: "Isolation · dry removal · local cleaning", p: "Isolate and seal immediately → dry below 50% RH → HEPA vacuum and soft brush → local cleaning → check for recurrence", n: "Spores spread, so isolation comes first. If mould returns, fix storage humidity before considering chemicals." },
      "산성화": { m: "Suction cleaning · deacidification · buffered storage", p: "Measure pH and colour difference → dry surface clean → suction clean → deacidify (calcium hydroxide / magnesium bicarbonate) → verify residual alkali → acid-free box", n: "Deacidification slows deterioration; it does not restore colour or strength. Require pH and colour-difference records before and after." },
      "찢어짐": { m: "Fibre joining · backing", p: "Collect and photograph tears → join along fibre direction → fill losses → back with thinner mulberry paper → dry and press", n: "Never apply temporary tape. Include the storage condition of fragments and photographs of the joins in the quote." },
      "변색": { m: "Local cleaning · minimal bleaching · colour records", p: "Identify the cause (light, oxidation, soiling) → solubility test on margins → local cleaning / minimal bleaching → dry → record ΔE", n: "Solubility testing is essential before bleaching ink or water-soluble inks. Have the test results written into the quote." },
      "결손": { m: "Mulberry-fibre filling · full backing", p: "Photograph loss locations and overlaps → fill with mulberry-fibre pulp → match colour and texture → full backing → dry and press", n: "Any reconstruction of missing areas must be documented as differing from the original." }
    }
  },
  leather: {
    k: "Leather", sub: "Bindings · covers · leather artefacts",
    lede: "Leather depends on the balance of oils and moisture. Dry cleaning, surface treatment and backings come before wet cleaning; instead of deacidification, use pH adjustment and re-fatting.",
    note: "Leather weakens in water and cracks when oils are lost. Check whether cleaning and re-fatting are included in the quote.",
    first: [
      { t: "Dry", s: "Blot moisture with paper and dry slowly in the shade." },
      { t: "Separate", s: "Store metal fittings and cords separately to prevent corrosion and dye transfer." },
      { t: "Record", s: "Photograph surface cracks, insect holes and mould close-up." }
    ],
    cells: {
      "충해": { m: "Dry cleaning · fill insect holes · surface treatment", p: "Isolate → brush/vacuum dry clean → remove frass → fill holes with leather filler → surface oil → disinfestation by a specialist", n: "Check that fillers are reversible. Wet cleaning makes leather weaker." },
      "곰팡이": { m: "Dry removal · disinfection · re-fatting", p: "Isolate and dry → dry mould removal → local disinfection (specialist judgement) → re-fatting → ventilated storage", n: "Rubbing mould leaves stains. Have the removal area and disinfectant listed in the quote." },
      "산성화": { m: "pH measurement · neutralisation · re-fatting", p: "Measure pH → neutralise with buffer → dry → re-fat and finish the surface → backing", n: "This is not paper deacidification. Check that pH adjustment and re-fatting are included." },
      "찢어짐": { m: "Leather joining · lining", p: "Align and photograph damage → reversible adhesive → lining with leather or acid-free support → colour match", n: "Adhesive type and lining method determine the result. Get the adhesives used on record." },
      "변색": { m: "Surface cleaning · colour readjustment", p: "Identify the cause (oxidation, gloss, soiling) → dry/local cleaning → colour readjustment with pigments → finish", n: "Colour readjustment must be distinguishable from the original. Have the applied area photographed." },
      "결손": { m: "Leather filling · colour-matched repair", p: "Trim loss edges → fill with filler or leather pieces → match texture and colour → support → surface finish", n: "If different materials are used, that must be recorded. Ask for repair areas to be marked." }
    }
  },
  metal: {
    k: "Metal", sub: "Seals · medals · iron records",
    lede: "Corrosion and chloride from fingerprints are metal's worst enemies. Drying, dehumidification and corrosion inhibition come before cleaning; polishing can erase engravings and patterns, so use it cautiously.",
    note: "\"Insect damage\" means removing attached organic matter and frass, not damage to the metal itself. Define the scope that way in the order.",
    first: [
      { t: "Gloves", s: "Avoid bare-hand contact; fingerprint salts start corrosion." },
      { t: "Dry", s: "Store sealed with desiccant; never wet-clean." },
      { t: "Separate", s: "Store apart from other metals to prevent rust and bronze-disease transfer." }
    ],
    cells: {
      "충해": { m: "Remove organic deposits and frass", p: "Dry brush/vacuum → remove insect frass and organic matter → dry → recheck corrosion → desiccant storage", n: "Metal itself has no insect damage. Limit the scope to deposit removal and inspect metal damage separately." },
      "곰팡이": { m: "Remove biofilm and corrosion products", p: "Isolate and dry → dry biofilm removal → local removal of corrosion products → replace desiccant", n: "The cause is humidity. Check that dehumidification and ventilation are included." },
      "산성화": { m: "Corrosion removal · inhibition · matte coating", p: "Examine and photograph → dry/chemical removal of rust and bronze disease (after testing) → corrosion inhibitor → matte coating (specialist judgement) → dry storage", n: "Check coating reversibility and re-treatability. Polishing risks losing engravings and patterns." },
      "찢어짐": { m: "Crack and break joining · support", p: "Align fracture faces → reversible adhesive → make support or mount → stabilise", n: "Joins bear load. Specify whether a support or display mount is included." },
      "변색": { m: "Cleaning · stabilisation · surface treatment", p: "Investigate soiling and discolouration → dry/local wet cleaning → stabilise → matte finish", n: "\"Restoring shine\" removes surface material. Discuss loss of pattern or engraving before requesting it." },
      "결손": { m: "Reversible resin restoration · colour match", p: "Examine and photograph losses → restore with reversible resin or filler → match colour and texture → record removability", n: "Restorations must be distinguishable from the original. Get the resin and removal method on record." }
    }
  },
  photo: {
    k: "Photographs", sub: "Prints · glass plates · mounts",
    lede: "Photographic emulsions swell in water and scratch easily. Minimise intervention on the original, and supplement readability with high-resolution capture and digital correction.",
    note: "Do not apply deacidification or wet cleaning to photographic emulsions. If a quote includes \"deacidification\", confirm the scope first.",
    first: [
      { t: "No contact", s: "Hold by the edges or mount; never touch the emulsion." },
      { t: "Separate", s: "Remove from acidic albums and vinyl sleeves; move to acid-free envelopes." },
      { t: "Record", s: "Photograph emulsion damage and discolouration close-up; leave the original plate as it is." }
    ],
    cells: {
      "충해": { m: "Dry cleaning · mount separation", p: "Dry brush/micro-vacuum → separate mount or album → test adhesive residue → remount in acid-free materials", n: "Never touch the emulsion. Confirm whether emulsion condition is surveyed before separation." },
      "곰팡이": { m: "Dry removal from emulsion · re-shoot", p: "Isolate and dry → dry removal from the emulsion (specialist) → re-shoot → humidity control", n: "Wet cleaning swells the emulsion. Confirm the work is water-free." },
      "산성화": { m: "Mount replacement · neutral storage · re-shoot", p: "Separate acidic mount or sleeve → replace with acid-free envelope and box → re-shoot at 600dpi or higher → record colour difference", n: "Emulsions are not deacidified. Limit the scope to mount and enclosure replacement." },
      "찢어짐": { m: "Emulsion joining · backing", p: "Align damage → join the emulsion (specialist) → backing → re-shoot", n: "Emulsion joining is specialist work. Check photographic conservation experience and test results." },
      "변색": { m: "Stabilisation · digital colour restoration", p: "Examine silver mirroring and fading → stabilise and dry-store → high-resolution scan → colour correction with records", n: "Digital colour restoration does not replace the original. Keep the correction files with the original." },
      "결손": { m: "Digital compensation · duplicate prints", p: "Photograph and record losses → digital compensation (marked as inferred) → print duplicate → acid-free storage of the original", n: "Mark inferred areas and receive duplicates clearly distinguished from originals." }
    }
  },
  textile: {
    k: "Textiles", sub: "Clothing · flags · wrapping textiles",
    lede: "When textile fibres weaken, even cleaning can cause loss. Supporting with a backing cloth comes first; wet cleaning is scoped after dye testing.",
    note: "Full washing carries high shrinkage and colour-loss risk. Check whether partial cleaning suffices and whether a support-cloth step is included.",
    first: [
      { t: "Flat", s: "Do not keep folded; switch to flat, cushioned storage." },
      { t: "Dry", s: "Dry mould and damp in the shade; leave washing to specialist judgement." },
      { t: "Record", s: "Photograph dye, embroidery and metal-thread damage by area." }
    ],
    cells: {
      "충해": { m: "Dry cleaning · support for insect damage", p: "Isolate → dry clean → support damaged and lost areas (organza) → disinfestation by a specialist → flat storage", n: "Insect-damaged areas crumble at a touch. Include handling and storage methods in the quote." },
      "곰팡이": { m: "Dry removal · drying · ventilation", p: "Isolate and dry → dry mould removal → ventilate and dehumidify → recheck condition", n: "Wet cleaning spreads mould. Confirm that dry methods come first." },
      "산성화": { m: "Wet cleaning · pH adjustment · drying", p: "Fibre and dye test → wet clean (deionised water) → pH adjustment → flat dry → support", n: "Dye-bleed testing is essential. Ask for test swatches and washing-bath records." },
      "찢어짐": { m: "Stitch support · backing cloth", p: "Align damage → organza or acid-free support cloth → loose stitching → flat storage", n: "Dense stitching causes new damage. Check a trial area first." },
      "변색": { m: "Partial cleaning · stain removal", p: "Identify the stain → local or partial cleaning → rinse and dry → record colour change", n: "Partial cleaning is often safer than full washing. Narrow the scope in the order." },
      "결손": { m: "Support cloth · colour-matched thread", p: "Examine losses → support cloth (toned) → colour-matched stitching → flat storage", n: "Check that repairs are visibly marked and distinguishable from the original." }
    }
  },
  media: {
    k: "Film & audiovisual", sub: "Film · tape · LP",
    lede: "Film and tape need playback equipment and digital migration together. Separating carrier stabilisation from digital restoration reduces damage to the original.",
    note: "Acidified film contaminates neighbouring media. Discuss separate storage and refrigeration together, and set the migration file specification.",
    first: [
      { t: "No playback", s: "Stop repeated playback of damaged film or tape." },
      { t: "Separate", s: "Isolate acidified film and ventilate it." },
      { t: "Record", s: "Photograph labels, cases and carrier condition; check playability." }
    ],
    cells: {
      "충해": { m: "Case cleaning · isolation · removal of insect damage", p: "Clean case and labels → isolate insect and mould damage → clean film → playback test", n: "Separate damage to the film from contamination of the case. Check playability first." },
      "곰팡이": { m: "Film cleaning · playback · migration", p: "Dry clean → mould removal (specialist solvent) → clean playback equipment → playback and digital migration", n: "Mouldy film contaminates players. Check whether equipment cleaning is included." },
      "산성화": { m: "Vinegar-gas management · refrigeration · migration", p: "Condition survey (vinegar syndrome / acetate) → isolate, ventilate, adsorbent → cold dry storage → digital migration", n: "Acidification spreads. Decide separate and refrigerated storage together." },
      "찢어짐": { m: "Splice · playback", p: "Align damage → splice (specialist tape) → playback test → migration", n: "Splicing loses frames. Get the number of lost frames recorded." },
      "변색": { m: "Colour correction · scan restoration", p: "High-resolution scan → fade correction → compare restored file with the original → store", n: "Colour correction is an interpretation. Keep the pre-correction scan as well." },
      "결손": { m: "Digital restoration · reconstruction", p: "Identify missing sections → restore from adjacent frames (marked as inferred) → deliver the restored file → store the original", n: "Missing images are inferred. Have restored and inferred sections marked in the delivery." }
    }
  }
};

ARK_EN.checklist = [
  "Record title, quantity (sheets/pieces) and material confirmed",
  "Damage sorted into the six categories and photographed",
  "Front, back and close-up photographs of damage attached",
  "Emergency steps (isolation, drying, tape removal) taken first",
  "Scope set (partial or full, digitization and container included)",
  "Budget ceiling and target completion date set",
  "At least two quotations received on the same items",
  "Contract states defects, re-treatment, insurance and removal terms",
  "Inspection criteria set (before/after capture, log, material records)",
  "Storage location and responsible person set after delivery"
];
