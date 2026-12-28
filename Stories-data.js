/* ============================================================
   ARTICLES DATA
   Add a new article by adding a new object to this array.
   `slug` must be unique — it's what article.html?slug=... looks up.
   `body` is an array of strings; each string becomes one <p>.
   Use body items starting with "## " to render as an <h2> heading,
   and items starting with "> " to render as a blockquote.
   ============================================================ */

const STORIES = [
  {
    slug: "will-never-meet-again",
    title: "WILL NEVER MEET AGAIN",
    category: "Poetry",
    author: "Jesse Mabery",
    date: "December 24, 2026",
    readTime: "2 min read",
    image: "/Assets/nma.jfif",
    imageCaption: ".",
    excerpt: "He noticed that he liked her braided hair as well, and the color of it - white, heavy culturally braided, not too long, not too short.",
    tags: ["Boy", "girl", "Love", "Goodbye"],
    body: [
      "A boy went out one night to find some food. He wanted some noodles. The noodles wasn't ready, so he sat there waiting.",
      "A girl with a dress with somewhat a long skirt and younger sat beside him. \nHe thought to himself \"This one is quite different\".  She spoke to him \"is this your first time buying this noodles?\" - \"No\" he responded.",
      "He noticed that he liked her braided hair as well, and the color of it - white, heavy culturally braided, not too long, not too short.",
      "She looked to her fingernails, he noticed there were no artificial fingernails. He thought to himself \"Truly, this one is different\". She used her fingernails  scratching the tiny dark spots on her palm which every African child has. \"Was it tension?\" He asked himself. \nThe boy finally spoke too and said \"wouldn't you cut yourself?\"\n She immediately replied \"it's not sharp\". She persisted to mention her course and another girl walks in, upon seeing the boy was distracted she said \"Lady!!\" Pointing to a seat beside her.",
      "\"My guy\" - the boy reads the moment as that's what this young girl wants. \nThe noodles was finally ready. Not saying too much, the boy knew to himself this young girl had passed everything he ever wanted his girl to be but upon leaving, the boy never asked for her name or her phone number and he could see upon leaving she wanted him to speak, but he did not and both left waving eachother.",
      "What the girl didn't know was the boy left that place a little healed before he came there. He understood that if he made \"a move\" he would destroy the healing and the hope it was creating inside. And it would be a blaspheme to something pure and rare and lovely. So he let it be, he let the moment play out and he enjoyed it because it was real.",
      "The boy's regret is not knowing what she thought, for instance - was she disturbing? At least she saw he was broken and that is why she spoke. And that was soothing to his soul and enough for the night."
    ]
  },
    {
    slug: "here-comes-the-rain",
    title: "HERE COMES THE RAIN",
    category: "Poetry",
    author: "Jennifer Agyei",
    date: "December 24, 2026",
    readTime: "1 min read",
    image: "/Assets/rain.jfif",
    imageCaption: "istockphoto, Credit: Julia_Sudnitskaya",
    excerpt: "",
    tags: ["Jennifer Agyei", "Rain", "Life"],
    body: [
      "From whence cometh the rain?\nFrom the clouds above,\nLittle droplets from the skies above,\nEnough to make a plant to grow.",
      "From whence cometh the rain?\nFrom the clouds above.\nThe outpour gives forth enough water.\nFor a livelihood.\nFor all things living and non-living.",
      "From whence cometh the rain?\nFrom the clouds above.\nIt fills the room with relief,\nFrom the heat of the scorching sun.",
      "From whence cometh the rain?\nFrom the clouds above.\nWe stand to enjoy the whips of the rain,\nWith smiles and laughter,\nWith umbrellas of various coloured and shapes.\nAs canopies from above,\nWith creative minds \nmaking tiny paper boats\nTo sail through the streams of rain."
    ]
  },
  {
    slug: "are-we-bound-by-our-own-limitations-to-live-the-same-way",
    title: "ARE WE BOUND BY OUR OWN LIMITATIONS TO LIVE THE SAME WAY?",
    category: "Poetry",
    author: "Jesse Mabery",
    date: "December 24, 2026",
    readTime: "1 min read",
    image: "/Assets/WhatsApp Image 2026-12-23 at 01.21.12.jpeg",
    imageCaption: "",
    excerpt: "The very things taught to a large number of people...those people inherit the limitations/shortcomings, advantages and disadvantages of those things taught to them. And this is how a society is ruled.",
    tags: ["Society", "Life", "Narrow - mindedness", "Foundation", "Shuckles"],
    body: [
      "Ancient, lost,who was there to tell your story.\n No one? A pity. It could have told us what secrets your time held,\n what stories you must hold, what lies you must have. \nDo you also preach that everything built with foundations find itself bound with the shuckles of that same foundation;\n a prison of our own making. Strong externally but broken internally,\n is this the story you have for us? Thus the pressure fill up so? \nThat you didn't have a choice? \nDear lost story, I'm sorry. \nNone of us were strong enough to be free from the shuckles of our own foundations."
    ]
  },
    {
    slug: "the-other-side-of-happiness-episode-three-being-a-mum",
    title: "The Other side Of Happiness | EPISODE THREE: BEING A MUM",
    category: "Story",
    author: "JenniferAgyei",
    date: "November 26, 2026",
    readTime: "2 min read",
    image: "/Assets/IMG_38f318e1-88b7-4fea-9a55-b46c7ac3ce31.webp",
    imageCaption: "Credit: Rankofsoft Designs",
    excerpt: "Mr. Quarshie ensured that his lovely wife took all her prescriptions and also drove her to the hospital at times for antenatal before going to the office. Mrs. Jane was five months pregnant",
    tags: ["Jennifer Agyei", "The Other Side of Happiness", "Being a Mum"],
    body: [
      "The joy of being a mother filled Mrs. Jane's heart so much. She broke the news to her family as well as her in- laws and they all danced with joy. The doctor advised her to be always wary of doing things that will tire her out. She was now cautious with the kind of shoes she wears and the food she takes. She ensured that she takes her supplements prescribed by her doctor too. She made sure she attended the antenatal care and never skipped since she wanted to have a healthy baby.",
      "Mr. Quarshie ensured that his lovely wife took all her prescriptions and also drove her to the hospital at times for antenatal before going to the office. Mrs. Jane was five months pregnant and they needed to know the sex of  the baby.",
      "Dr. Johnson performed an ultrasound scan on Mrs. Jane and lo and behold, the results showed a boy just as her husband wanted. From the hospital, they went to buy a lot of stuff for the baby boy. He made one of the rooms available to be prepared solely for the baby. Since Mr. Quarshie was an instrumentalist, he bought a lot of instruments and planned to teach the baby boy as soon as he starts to walk.",
      "The nine months period of the pregnancy was due and Mrs. Jane was scheduled to give birth in the afternoon. Mr. Quarshie took a day off from work to attend to his wife. He drove her to Mercyme hospital and just when they had arrived, her water broke. She was then rushed to the maternity room. Just with one push she gave birth to a bouncing baby boy.",
      "The cry of the baby brought tears to her eyes. She delivered safely without any complications by the grace of God. The baby boy was given to her mother. She kissed him on his forehead and laid him on her chest. The midwife took the baby boy and wrapped him in a linen cloth she had brought. Both mother and baby boy were taken to one of the female wards to rest.",
      "Mr. Quarshie was allowed to see his wife. When he entered, Mrs. Jane was asleep but the baby boy was still awake and playing. He went to him and took him.",
      "“He looks so lovely just like his mum.” Mr. Quarshie said.\nJust Then, the baby boy smiled as if he heard what his father said."
    ]
  },
  {
    slug: "the-creatures-with-man-and-the-creature-politics",
    title: "THE CREATURES WITH MAN AND THE CREATURE POLITICS",
    category: "Poetry",
    author: "Jesse Mabery",
    date: "November 25, 2026",
    readTime: "2 min read",
    image: "/Assets/IMG_38f318e1-88b7-4fea-9a55-b46c7ac3ce34.webp",
    imageCaption: "Credit:Daniel Shi",
    excerpt: "the creature Unity among the people is dying, wounded, by the very attacks of this creature called Politics and we are left to see the creature Unity lay there breathing slowly.",
    tags: ["Politics", "Creatures", "Unity", "Trust", "Action", "Ghana", "Ghanaian Citizens"],
    body: [
      "Politics, the creature with a calm gaze but a chaotic backaround",
      "Politics, the cunning creature who tells the people is its savior but leaves them full of regrets after showing its true face",
      "Politics, the creature who soothes under\nour skin until it bites",
      "Politics, the very creature bringing us\ndown. What say you?",
      "The creature called Politics, is now ruling over the places of the people, worst... their very lives. The creature Politics is separating the very thing we call unity, the creature Unity among the people is dying, wounded, by the very attacks of this creature called Politics and we are left to see the creature Unity lay there breathing slowly.",
      "The creature Politics told the people a lot of things, but now, the people themselves\nhave attacked the Creature of Trust. The\npeople now, do not even gaze upon the\nglorious brother of Action; because you\nwould have to trust before you act, these\ntwo creatures have been left, distanced by\nthe people, as they also watch us from far\naway, awaiting for our reunion.",
      "The creature Politics cannot be seen making a face, puzzled by the people; if its making a laugh, or making a different expression not knowing what kind of face it's making.",
      "The creature Politics has somewhat and somehow destroyed the creatures which once lived with the people right after the creature Politics itself joined them.",
      "The creature of Trust can no longer be found. The creature of Action has been enslaved into personal deeds leaving the creature of Unity alone, wounded and bleeding all because... of the creature Politics.",
      "The creature Politics is now ruling over the\nhomes of the people, the workplaces of\nthe people even... the creature Politics is\nessentially making itself the only creature\nwhich the people will have. Every place the\npeople can be found, there is the scent of\nthe creature Politics. The creature Politics is merciless and has no empathy for the\ncreatures it came to meet with the people. The people are lost since the creatures given to stay with people have been separated from the people. The creature, Politics..."
    ]
  },
  {
    slug: "if-a-house-could-speak-what-would-it-say",
    title: "IF A HOUSE COULD SPEAK, WHAT WOULD IT SAY...",
    category: "Life",
    author: "Jesse Mabery",
    date: "November 5, 2026",
    readTime: "1 min read",
    image: "/Assets/download.webp",
    imageCaption: "Credit: vatmh.org",
    excerpt: "Many people have me, but not many people know the advise I can give. ",
    tags: ["House", "Wind", "Lightning", "Life", "Death", "Stand Still", "People"],
    body: [
      "Many people have me, but not many people know the advise I can give. I take rain, I take dust, I take wind, sometimes I even take lightening, but I stand. I shelter you, I watch your teary nights, I watch your happy days and when you're ready to move on, you destroy me and I become part of the ground from which I was made. Some also sell me off to someone to become their next guardian. I saw your changes, I saw your growth, I saw your pain and struggles and the attempts you made to soothe that pain; but only ended up in adding more pain. I hear your screams, the things you throw to me... me.... who is not your enemy, yet I bear it all, just to prove a point to you.",
      "Regardless I try my best to the ability I was given from the very day of my creation. A home accepts the pretty and the ugly, I just stand regardless. I have the best memories of you and the worst memories of you, yet, I do my job; I cover you in the best of my ability... always. Regardless, I do my job. Many people have me, but not many people know the advise I can give. Stand still, for the lashes of the wind and rain are all causes and effects, regardless of the causes and effects, stand firm and do your job. Affection or not, stand, and do your job. Then again, I'm only a house... the one who will still cover you today. A house is the one who died for us; Christ - Who can be likened to the character of a house."
    ]
  },
  {
    slug: "cannibal",
    title: "CANNIBAL",
    category: "Story",
    author: "Jesse Mabery",
    date: "October 29, 2026",
    readTime: "16 min read",
    image: "/Assets/IMG_d3713374-55ed-4cad-b8aa-5241ac0fa748-Recovered29.jpg",
    imageCaption: "",
    excerpt: "A holographic AI speaks: Welcome to Cannibal, the tallest building in the city with five thousand rooms...and within the rooms are state-of-the-art AI modules. We bring you... ",
    tags: ["Cannibalism", "Tallest Building", "Manuel", "Death", "Angel"],
    body: [
      "A holographic AI speaks: Welcome to Cannibal, the tallest building in the city with five thousand rooms...and within the rooms are state-of-the-art AI modules. We bring you... A whole new world...\nPeople walk around checking out places in this building, taking the elevators. It was a place of ingenuity. \nGrown Woman: Wow, I can’t believe this place is finally open.\nManny: Yeah, me too. \nGrown Woman: Well you’ll have more fun with it than I would, you still have more time than I do.\nManny: Oh come on, I’m just in my forty’s.\nGrown Woman: And I’m in my sixty’s.\nOld man: And I’m in my Seventy’s but I’m beating you two to the elevator.\n(Manny smiles and the Grown woman laughs)\nGrown Woman: Well what are we waiting for?\nManny: Please, after you.\nIn the Elevator... this elevator was transparent and you could see the whole city from the elevator as it went up.",
      "Manny: wow, they say this building is about five thousand meters from the ground, in the range of 6,500 feet to 23,000 feet, that... is just insane.\nOld man: Well I’m not waiting for you. I’ve been waiting for this for a long time. A building to get away from my wife... Why not...\nThe Grown woman and Manny don’t look surprised. \nThey got to a higher level, continuously exploring, and the Grown woman called it quits, to descend and go back home, just as many families were and the crying kids who wanted to explore more being dragged home by their parents because evening had come. The Old man fell asleep somewhere on one of the levels. Manny still wanted to explore more and so He got back into the Elevator. A man with glasses about his age was already in this elevator and Manny joined him.  \nAI: Warning, if you wish to proceed, please put on these breathing masks if you are asthmatic or a having height phobia.",
      "The Elevator stopped and the guy stepped out. Just as the Elevator was about to close, Manny said: Not a lot of people on this level huh, awfully quiet... (The guy turns to Manny and smiles and gets thrown down by someone in a flash.) Frightened Manny taps on the Elevator button several times to go up. It closes and goes further. Manny notices he is short of breath and takes one of the breathing masks to calm himself down by breathing deeply and slowly. The clouds began to look violent and Manny sees nothing. Rain drops start falling on the views of the elevator. \nAI: On this level you will find what vehicles will look like in years to come.\n The Elevator stops and opens. Manny gets out slowly watching his sides. On the sight of these futuristic vehicles he forgets himself and explores once more. He laughs to himself and hears chiming around the corner. He takes a look and a young man was eating the breasts of a young female looking lifeless on the floor, with her pink T-shirt being all bloody. Shocked, Manny retraces his steps backwards without making a sound. He gets far enough and turns to find a man staring at him. The man runs to Manny and Manny runs to the Elevator, taps on the button constantly to open and taps on it continuously to close. The man draws near and shouts raging towards Manny.\nAI: Would you like to go up?\nManny: Go up! Go up!\nThe Elevator closes. Manny slowly leans at the back of the elevator breathing deeply and slides to the floor. Manny is caught by the art of the clouds and sees a distant lightning moving from cloud to cloud and kind of drawing closer. \nManny: Let me out\nAI: Can you repeat your request?\nManny: Let me out!\nManny leans to the doors of the elevator hitting it aggressively.\nManny: Let me out now!\nThe elevator stopped and opened for Manny as the Lightening struck the elevator shattering its glasses and throwing Manny into this polished large room unlike the others. Manny gets up and gets a distant peak at the lightning and realises the lightning had a form and somehow was alive and had a conscience, as it moved slowly in the distant cloud starring at him.",
      "Manny moves back further and turns to see a grown man in suit sitting on a couch pouring a glass of wine. \nBoss: You must be wondering what this place is?\nManny: This place is the tallest building in the city. \nBoss: That’s correct. You have passed your time, and you have entered into a realm unlike yours. \nManny: What are you saying?\nBoss: What is the name of this building?\nManny: Cannibal.\nBoss: And do you know what Cannibal means?\nManny: ...\nBoss: Your world builds a building so high it tears through the fabric of reality at its  weakest point; that is in your time, midnight. Now, let me guess, you seeked to explore more and now you’re in a reality which is not yours... A pity.\nManny: Help me...\nBoss: We are humans who have been imprisoned in this reality for our... Misdeeds. They called us cannibals for our curse and so in my reality this flourish building is... a prison build to hold us, until you guys came along, letting others like me feast on you; like the feast in their dreams.\nManny holds his head as if he is having a brain attack.\nBoss: Yes, I understand that you can go mad, even with all what I’ve told you. \nManny: How do I get back?\nBoss: The same way you came up. \nA chill breeze came into the room through the shattered elevator, reminding Manny the elevator is no longer functional. He looks at the elevator rubbing his arms around his shoulders and slowly turns to this Old well body-figured man.\nManny: So, you eat humans...human flesh.\nBoss: Don’t push it. \nManny: I need to get back.\nBoss: Trust me, your priorities will change in time. Let me ask you... What do you want?\nManny: To get back!\nBoss: What’s your name?\nManny: Manny...\nBoss: Well... Manny, they call me Boss, so I expect you to do same. \nManny: Boss?\nBoss: Don’t worry. \nManny: ...\nBoss: I have decided to help you, I sense you have a good heart.\nManny: You won’t lure me into a place to kill me?\nBoss: Like I said, you have a good heart, good hearts have light in them, makes it difficult to eat. But a dark hardened heart is like it’s already roasted for me. It’s like their hearts is already served for me to eat, while their still in their bodies. (Manny looks disgusted) Well, if you want to get out of here, you’re in luck. On this very level there is a beast.\nManny: Beast!\nBoss: Yes Beast, who found himself here through the same way. The way we got here... imprisoned. Surprisingly he doesn’t consume human flesh. He is a total different being from all of us.\nManny: I don’t actually know how to feel about that.\nBoss: Let me ask you again Manny, what do you need to do before getting back?\nManny: To survive (he says desperately) \nBoss: Let’s go then.",
      "Boss and Manny walked to the place where this beast had been placed.\nBoss: Hey beast, I got a visitor for you. \nA hallway with Manny’s right side a wall and on a the left a glass, just like in the elevator he could see clouds and vast sky. Manny does not see any beast, since Boss spoke into the air. A voice came through a distant darkness in front of them, “Boss” (echoing through the hallway) Manny felt terrified. And in this distant darkness in front of them, orange lit eyes, and a groan as of a lion was heard and seen.  \nBoss: Go forth Manny.\nBeast: WHAT DO YOU WANT?\nManny: I...I want to go home!\n Beast: CHILDISH (Manny is swept off his feet and hits the wall)\nBoss: Stupid.\nBeast allows his head to come out of the shadows and asks again...\nBeast: WHAT DO YOU WANT?\nManny: I just want to go home!\nBoss: shit...\nManny is thrown to hit the ceiling without being touched and hits the ground hard.\nBeast: WHAT DO YOU WANT?\nManny looks into the eyes of this beast and took some seconds to think.\nManny: To survive.\nBeast re-enters the darkness of the hallway. And an elevator appeared behind Boss and Manny. \nBoss: You are free to go now. \nBut Manny looks so terrified, leaning to the wall. \nManny: I don’t think I can make it.\nBoss: I just said you are free to go.\nManny looks behind Boss to see the elevator open, waiting for him. He starts to come down and looks at the vast openness of the sky and sees little sparks here and there, within the clouds, he quickly recalls the lightning with a form. He starts to panic again. Boss looks to what has caught the attention of Manny and says to Manny... “run”  Manny is caught up in his gaze and sees clearly this time; a lightning in a form of a  two horned snake, so fast, it breaks through the glass with its mouth wide open while Boss and Manny makes a run for it that same moment. It uses its shocking tail to hit Boss through the building and swallows Manny while he looked at his freedom right before his eyes. It quickly gets back into the clouds immediately spitting Manny out and somehow elevating him between the clouds by circling around him making lightning from clouds struck him hard. Boss sees the torture from afar and feels sorry for Manny, and bows his head to pray. Manny is got on fire now, and dropped from that height to the ground. \nSamuel: Hello Manuel, glad you’re awake... (Manny wakes up to see a man, a good looking man) \nManny: Where am I? \nSamuel: Above the clouds...(Just as he was about to continue Manny stepped back and said to himself – “No no no, it all happened, but how am I still...”) Yes, it all happened. You had a quite terrible ending. We brought you here because even the sinner prayed for you. (He touches Manny’s shoulder gently and breaks the news to him) Manny, you died, and this is your soul. We are going to transport you to where you should actually be. But because you did not get here the usual way, we are going to travel, and you may see some things...more frightening to you than before. Due to this, it has been considered as fair for you to rest in the place we are taking you, in addition to a sinner praying for you. And finally you need to voluntary say something that I cannot tell you. \nManny: No! Not this again, I’m not doing it! \nSamuel: Be quiet (Subtle he said but frighteningly it was). People come here through death because it is only with your soul that you can see and be in this place, not the physical body. Some people come here since they were already close to this place; like you. People have come to this place from your realm through planes which got lost in the vast openness of the sky, birds which flew to eye of the storm, all find themselves here, and they cannot go back. Some become mad, some find a new way of living and move on; leaving the past life behind (His glowing eyes and intense sense emanating from him turn down and suddenly he doesn’t look frightening to Manny anymore). \nManny kneels to the ground helplessly and says: “Take me to the place”. \nSamuel: Follow me. You see those storehouses, you would have worked there just like anybody else of your kind; who arrived here (He looks to him). Cheer up, it will be a little bit fun.",
      "Samuel and Manny arrived at a great sea. Manny surprised and said: “It’s wider than the ocean.”\nSamuel: Yes, your ocean, let’s board the boat quickly. And also prepare your mind. (Manny clenches his fist and boards the giant ship which seemed to be sailing on its own). This is a journey, stand tall. Do not lose your mind. \nAs they sailed: \nSamuel: Look ahead Manuel, what do you see?\nManuel: ...Endless.\nSamuel: I see a man with little time to figure out who he is, before you are thrown to the Northern side of the place we are nearing. \nManuel: ...\n Samuel: Manuel...Manuel... \nNo response as he was panicking and broke down and knelt on the floor with his head down with thoughts “Why am I here, why am I here, why did I even enter Cannibal, I don’t even know what’s going on!... Samuel knelt on the floor as well and said: “Now that you’re a soul, you now know that your soul can also have thoughts; even negative ones. It is your body, take control of it. You are going to pass this test. Be the man. Look at the great ocean, it asks no permission to be who it is. It is calm when it wants to, aggressive when it wants to. Be still... Now that you’re a soul (he touches his back) you’ve gotten to know you still have a mind, a heart even. This is how it is. The reality within the reality you’ve been told. Stand up, the ocean wishes to test your will.”",
      "The boat stops, and a part of the great ocean arises right up in front of them, overflowing on itself forming something like a head, unable to tell if a female or a male. \nGreat Ocean: Who are you? \nWithout it speaking verbally Manuel heard its question as it was intended to be and Samuel stood behind watching the scenery. \nManuel: I am the soul Manuel, son of Elizabeth, I hoped seeking an audience with the one who has called me, the One, you and I obey. I am doing as commanded. \nThe Great Ocean: You may pass.\nQuickly it became formless and poured back into itself.\nSamuel: Why did you mention only your mother’s name?\nManny: She was the only one who kept her faith.\nSamuel: And?\nManny: And I felt more of a deeper connection with her. \nSamuel: You are your mother’s son...We have arrived. (They get down from the giant boat) Unlike the place we came from, this place is awfully noisy. Stay close to me. (Manuel stands there fairly confident looking at the Great Ocean and turns to look at Samuel when Samuel looked at him) \nManny: If all this is true, why hasn’t He come, save us all?  \nSamuel: There are chosen bloodlines which are handpicked which are yet to do their jobs. It has elongated because each bloodline has to do their job. You Manuel, are from one of the chosen bloodlines. Everyone alive today are the chosen bloodlines, but many are lost, too many. That’s why it was sad to see you lost down there; unaware of your origin, and be lost up here as well. So, your soul is getting an escort to the place it’s supposed to be... Finally, no longer lost. Don’t get me wrong, some Bloodlines have corrupted their bloodlines throughout time, who exist and have doom their generation to eternal darkness.",
      "Manny: What does this...Why? Why are we...\nSamuel: Because it is too sad, too sad, brothers and sisters look at you and you prioritize one of your kind’s dead man’s idea; raising a number in your inferior built system and they taught you that was reality, and this was the dream. All bloodlines alive today survived history for a purpose, it was allowed. Tainted bloodlines now rule your world, as predicted. Also, not all bloodlines will yield, because they made sure to trust their origin. Those who endure to the end will be saved by my brothers and sisters. And we will kill all those tainted bloodlines, for the many souls they’ve sent to hell. Don’t worry, you will get a glimpse of it. \nManuel gets reminded of how terrifying Samuel can be. He takes off his gaze from Samuel and sees darkness ahead as they drew closer. Both enter with no hesitation and Samuel lights the way using his luminous body. Manuel sees another light with humanoid form ahead. The get closer and Manuel realises this guy is exactly like Samuel...Being more surprised, this handsome guy was chained, standing there looking angry. \nHim: You bring one of these lesser kind to our prison. (Says with Pride)\nSamuel: Do not forget that these ‘lesser kind’ become equal to us when they die.\nHim: He somehow managed to make their prison worse than ours. (He says laughing and Samuel walks away. Manuel being frightened followed Samuel the moment his luminous body moved).",
      "Manuel: Why was he chained up?\nSamuel: Lust.\nManuel: Right...Noted. But... he called us lesser kind...\nSamuel: Pride.\n\nManuel: Right...\n\nThey enter into a hall with many who looked like Samuel hanging on the walls with chains like images. Manuel stepped back looking at the frightening scene. \nSamuel: Manuel...Manuel...Focus. \nManuel takes a deep breath and stays still like a child with his head down. Following Samuel seeing clearly now because all the prisoners were having luminous bodies just like Samuel but asleep, tired, staring, singing, sobbing quietly. \nManuel: I cannot lose my mind...I cannot lose my mind...\nSamuel did not say anything till they walked out of there. For hours following Samuel through the darkness and noises Manuel could not decipher who, what or whom was making them although they were silent themselves...Until Samuel spoke...\nSamuel: We’re almost at the end of this place. Well done, just keep following. \nWhen they got to where they would cross the border, Samuel said;\nSamuel: Before we cross to the other side, which has it’s northern side worst than what we’ve just seen and heard, but all other parts of the land are the Utopia your people never had. You know, of all the beauty of your heavens and earth...\nManuel: The skies and land...\nSamuel: It was never called Paradise. Manuel, you need to do something before you get to where your soul really deserves. I want you to search within, feel yourself.",
      "Manuel:.. My...my soul calls for someone or something... (he kneels to the ground when realisation struck) I have not been alone all this time have I? He was there...You were there. I was just numb or ...weak. I could not sense any of you. \nSamuel: Well done...Let’s go home. \nManuel walks with Samuel to find out this place was like the world but just too much light literally, even the floor. A big city with people like Manuel and people like Samuel doing exactly what the world does when you get out...Living, building, security, mailing.\nManuel: Will I get to see Him? \nSamuel: (Samuel touches his shoulder) You already have. \n\nTHE END."
    ]
  },
  {
    slug: "its-always-the-last-but-one",
    title: "IT'S ALWAYS THE LAST BUT ONE",
    category: "Story",
    author: "Jesse Mabery",
    date: "October 20, 2026",
    readTime: "3 min read",
    image: "/Assets/IMG_d3713374-55ed-4cad-b8aa-5241ac0fa748-Recovered2.jpg",
    imageCaption: "",
    excerpt: "In one world, two brothers, Win and Failure set out on a Journey. In every checkpoint of the journey, Failure always had reached there first. Caring less about how lonely, scared and the low level of knowledge his brother had to be an equipped traveler as him. Win cried...physically tired from the Journey. What was he to do?",
    tags: ["WIN", "FAILURE", "TWO BROTHERS", "ADVICE"],
    body: [
      "In one world, two brothers, Win and Failure set out on a Journey. In every checkpoint of the journey, Failure always had reached there first. Caring less about how lonely, scared and the low level of knowledge his brother had to be an equipped traveler as him. Win cried...physically tired from the Journey. What was he to do?",
      "Yet again, Failure reached another Checkpoint earlier than him. This then breaks Win down; both emotionally and physically, lying on the ground sobbing harder than before. But who was to get him? How he felt, what was going on with him?",
      "Win in his agony, rolled over to the other side of his body and saw this child just sitting on the ground observing him as he sobbed. Win was surprised this young child wasn't afraid or didn't seem surprised or didn't have any expression on his face but a portrait face (a state of a facial expression of a person where emotions cannot be truly detected). The child just uttered out  “it's always the last but one.\" The child got up and left. Win looked at the child leaving, as observation was ongoing, his mind played back these words uttered by the child: “it's always the last but one.” A new set of adrenaline kicked in, made a fist on the ground, got up and started to look for Help. Searched for an expert Traveller in that same Checkpoint and found some but one who was willing to understand his situation and help him right away. This expert Traveller taught him what he Needed to reach the final destination first before Failure did.",
      "After some time to rest and regain strength, both brothers then set off again and this would be their final destination; where their journey ends. Now as Win had equipped what he needed to reach the final destination first, he undoubtedly reached there earlier than Failure. Win became so amazed, thrilled and his eyes filled with tears of Joy. Win went back to the Expert Traveller. The Expert traveller told him “Well Done\" and since the people of all the Checkpoints heard of Win's Victory, the people called him Won, honouring him by changing his name.",
      "LESSON : IT'S ALWAYS THE LAST BUT ONE PERSON WHO GETS YOU TO THAT LAST DESTINATION AND IT'S ALWAYS THAT LAST BUT ONE MOMENT THAT MOST OF US GIVE UP. IN THIS JOURNEY WE HAVE SET ON (LIFE), FAILURE MOST AT TIMES TEND TO REACH WHERE WE WANT WINNING TO BE; BUT PUTTING IN THE RIGHT AMOUNT OF EFFORT TO THE SITUATION OR MATTER CAN FINALLY LET WINNING REACH WHERE YOU WANT WINNING TO BE IN YOUR LIFE.",
      "It's always the last but one destination that Breakdown hits us the most but if one concentrates or holds on to the spark of hope of thought that cuts across one's mind in that very moment. The Final destination is a Go.",
      "There is always that last but one(who has what you need) person who gives you a hand to your Final Destination filled with Glory awaiting to shower you to change the way people see you, for good. To beat Failure, we need to put in the right amount of effort required to winning that situation.",
      "A Lesson to the teacher(Generally speaking): You are supposed to teach what your child needs to reach a targeted destination, not sidetrack lessons."
    ]
  },
    {
    slug: "the-other-side-of-happiness-episode-two-the-good-news",
    title: "The Other Side Of Happiness | Episode Two: The Good News",
    category: "Story",
    author: "Jennifer Agyei",
    date: "October 15, 2026",
    readTime: "2 min read",
    image: "/Assets/IMG_d3713374-55ed-4cad-b8aa-5241ac0fa742.jpg",
    imageCaption: "",
    excerpt: "Both got ready and went to see the family doctor and a friend, Dr. Johnson.",
    tags: ["The Other Side of Happiness", "The Good News", "Jennifer Agyei"],
    body: [
      "<b>“It has been months now and I have not taken seed yet. The pressure is too much for me to bear.” She said to herself. While thinking of what to do, her husband came in and asked why she was so moody. She said nothing and he was worried.</b>",
      "“The doctor called and asked to see us concerning the test results.” He said to his wife.",
      "“I hope to hear good news today.” Mrs. Jane replied.",
      "Both got ready and went to see the family doctor and a friend, Dr. Johnson. When they got to his office, he gave them a seat and started smiling. Mrs. Jane was very anxious to hear what the doctor had to say. He told the couple that the test results showed that they were both okay and could bear a child. He handed over the letter to them and Quarshie read it aloud. They hugged each other and afterwards thanked Dr. Johnson.",
      "When they arrived home, they thanked God and prayed that this miracle would be permanent. Both sang “All things are possible”, a song by Women of Faith. Few weeks after, Mrs. Jane started experiencing signs of pregnancy. She rushed to the hospital to see Dr. Johnson who run some tests on her.",
      "“I have good news for you dear Jane. I am very pleased to tell you that you are a week pregnant.” He told Mrs. Jane.\nMrs. Jane could not believe her ears. Thank you Jesus was all that she said.",
      "She thanked Johnson and made her way to her husband’s office. When she arrived she was told by his secretary, Rosaline that he was in a meeting. She led her to her husband’s office and made her way back to her desk. Not long after, the meeting was over and Mr. Quarshie was informed that his wife was in his office. When he opened the door, his wife rose and came up to him and hugged him.",
      "“God has done it again Honey. I am a week pregnant.” She said.",
      "“I can’t believe this. Hallelujah!.” He said.\nBoth knelt down and thanked God."
    ]
  },
    {
    slug: "the-other-side-of-happiness-episode-one-the-divorce-letter",
    title: "The Other Side Of Happiness | Episode One: The Divorce Letter",
    category: "Story",
    author: "Jennifer Agyei",
    date: "October 12, 2026",
    readTime: "2 min read",
    image: "/Assets/file_000000004cb48243b006f9bbd711682e.png",
    imageCaption: "",
    excerpt: "Mr. Quarshie and his wife Mrs. Jane have been married for 10 years now.",
    tags: ["The other side of Happiness", "The Divorce letter", "Jennifer Agyei"],
    body: [
      "As he read the papers he insisted to speak to his wife. Mrs. Jane was so depressed with the issues she had with her husband yester night. Thinking about what brought up the whole divorce thing to her was unbearable. She had no choice but to ask for a divorce.",
      "So she thought. Mr. Quarshie thought that when he jokingly made mention of the divorce to his wife, she will not take it likely. He called his wife several times to explain things to her but to no avail.",
      "Mr. Quarshie and his wife Mrs. Jane have been married for 10 years now. Back on campus, they were known as the love birds and many of their course mates envied their relationship. They did almost everything together and their colleagues knew that they will end up marrying after graduation. Aside from being so close to each other, they never neglected their studies.",
      "They excelled in most of their courses and their lecturers admired them. On the day of graduation, Quarshie was awarded the valedictorian award while Jane had a first class too. After the graduation ceremony, Quarshie and Jane introduced themselves to their families and made their relationship known to them. Both families agreed and asked to see Jane’s family in a week’s time. They decided that after their national service they would tie the knot. As soon as their national service was over, Quarshie’s family went to see Jane’s family as custom demands to perform the marriage rites for her.",
      "The marriage ceremony between Quarshie and Jane was a spectacular one. Most of their colleagues witnessed their marriage and their lectures graced the wedding with their presence. The fathers of the couple paid for the honeymoon for them and right after the wedding ceremony, they flew to Dubai for their honeymoon.",
      "In a month's time, they arrived back home. With much expectancy, Mr. Quarshie‘s  mother, Mrs. Mensah thought that Mrs. Jane was by now few weeks pregnant but she was disappointed when they informed her that she was not. Days, weeks, months and years passed by with no signs of pregnancy."
    ]
  },
  {
    slug: "the-maze",
    title: "THE MAZE",
    category: "Poem",
    author: "Jennifer Agyei",
    date: "September 16, 2026",
    readTime: "1 min read",
    image: "/Assets/4320.jpg",
    imageCaption: "",
    excerpt: "Read \"The Maze\" , a poem by Miss Jennifer Agyei.",
    tags: ["Maze", "Jennifer Agyei", "Life"],
    body: [
      "Looking on and on toward my destination,",
      "with my head lifted high.",
      "I only see a glimpse.",
      "As l draw closer, it fades away.",
      "I turn and walk,",
      "side by side, like kids on the street.",
      "The more steps l take toward my destination,",
      "the deeper l’m led through a maze of paths",
      "As l try to choose between the paths,",
      "behold - a guide appears from the end of the maze.",
      "I thank the heavens",
      "for a way out of this difficult path.",
      "Indeed, there is always a light at the end of the tunnel."
    ]
  },
    {
    slug: "a-license-to-date",
    title: "A LICENSE TO DATE",
    category: "Story",
    author: "Jennifer Agyei",
    date: "August 18, 2026",
    readTime: "7 min read",
    image: "/Assets/licenseto date.png",
    imageCaption: "",
    excerpt: "Paul and Beauty had been friends since their childhood and both families were elated that their kids were getting along so well with each other.",
    tags: ["A LICENSE TO DATE", "Jennifer Agyei"],
    body: [
      "<b>Paul and Beauty had been friends since their childhood and both families were elated that their kids were getting along so well with each other. They wished for them to be more than just friends but since they did not want to mount pressure on them, they decided that they gave them their freewill to choose whomever they would want to go out with.</b>",
      "The childhood friendship between Paul and Beauty transpired into love unknown to their parents but classmates and schoolmates knew and were nicknamed “The Lovebirds”. No one either a male or a female came close to Paul or Beauty to tell them about how they felt for them because they saw how those two loved and cared for each other.",
      "One evening, Mr. Aidoo, Beauty’s dad realized this when he heard his daughter talking at length with Paul on the phone. He waited long hours behind his daughter’s door to hear if she was done talking but to no avail. He got tired of standing so he retired to bed and decided to talk to her the next day since it was a weekend.  Mr. Aidoo had already woken up from bed and had had his breakfast and was patiently waiting for his daughter at the porch. He instructed Mrs. Aidoo, his wife to inform her daughter he would want to have a conversation with her when she finishes taking her breakfast.",
      "Mrs. Aidoo was itchy to hear what her husband had to say to her daughter but her husband would not spill a bean to her. He just told her he will let her know when he is done speaking to their daughter. Beauty soon woke up after sleeping for long hours. She freshened up and later went to the kitchen to have her lunch. Her mother informed her about going to see her father just after she had had lunch and she agreed.",
      "She hurriedly finished her lunch and went to the porch to see her father who was reading the day’s daily graphic.",
      "She greeted her father and her father asked her to sit. Mr. Aidoo asked about her daughter’s performance at school and she said she was doing extremely well in her academics. He asked for her to bring him her books and examination papers for confirmation. She gladly went upstairs to her room and returned with all of them. Her father was very much impressed and nodded his head when he flipped each of the pages and saw the marks his daughter had in each of them while she looked on not knowing what was happening. Her father then told her to feel at home.",
      "Mr. Aidoo asked about yester night. He asked who she was on phone with and she mentioned Paul. He then asked Beauty how she felt bout Paul and she revealed the cat out of the bag. She beamed with smiles as she narrated to her father. All this while, Mrs. Aidoo was eavesdropping on father and daughter. Her husband noticed her and called her to come join them. Mrs. Aidoo advised that Beauty calls Paul to invite him over for supper so that they enquire from him if he felt the same way for their daughter and Mr. Aidoo agreed.",
      "Later in the afternoon, Beauty called Paul and informed him that her parents wanted him to come over for supper. Paul was anxious and asked why her parents would want to see him but she said nothing to him and hung up. After the call, Paul went to inform his parents and they gave him the permission to leave when it was time. When the clock struck 6’O clock in the evening, he took leave of them and set off to the Aidoo’s apartment which was just a stone throw. On his way, he called Beauty. Few minutes after he had arrived at her house, she was",
      "already at the gate waiting for him. She opened the gate and welcomed him with a hug.",
      "“Hope all is well”. He asked Beauty.",
      "“Yes, there’s no problem and you don’t need to worry”. Beauty assured him.",
      "She took him to the porch where her father was patiently awaiting his guest and she dashed off to the kitchen to help her mother finish up with the rest of the dishes. Paul greeted Mr. Aidoo and he offered him a seat. Soon, supper was ready and they all went to the dining table. The sumptuous meals were eaten in silence since one of the rules was not to talk at the table. After supper, Mr. Aidoo told Paul to join him in the living room to watch one of his favorite documentaries about the animal kingdom and after they had taken their seats, he engaged Paul in a conversation. He asked him about his studies and how he used his leisure times. He also asked that he would want him to bring his books and examination papers to the house so he would have a look at it. He said yes and added that the next day which was a Sunday; he will do well to bring them to him after he had closed from church.",
      "Paul was very eager to hear from Mr. Aidoo as to why he invited him over to his house but he had no idea as to how to ask him.\n“Wondering why I sent for you kiddo?” Said Mr. Aidoo.\n“Yes please Sir”. Replied Paul.",
      "Mr. Aidoo told him how he had liked him like a son throughout his childhood and how that he has seen him so attached to his daughter and has grown fond of her. Paul started scratching his head not knowing what Mr. Aidoo was drawing at and thinking of what his answer will be, when asked a question.",
      "Mr. Aidoo went on to ask him how he felt about his lovely daughter. Paul told him how that he had loved his daughter since they were young and would like to date her with his permission. Mr. Aidoo asked him if he was so sure of what he felt because they were still young and he would not want his daughter to get hurt if what he felt for her instead was just care and not love. Paul narrated to him his feelings towards his daughter without haste.",
      "Mr. Aidoo asked him if he knows if his daughter felt the same way for him and he said yes. He also wanted to find out if he had made it known to his parents and he said he had already discussed with them and they had decided to come and meet with Beauty and her family. After the conversation, Mr. Aidoo called mother and daughter to join them in the living room. Mrs. Aidoo sat beside her husband and Beauty went to sit beside Paul and held his hand. Mr and Mrs. Aidoo watched as the young couple giggled and chatted amongst themselves.",
      "“Two lovebirds indeed.” Mrs. Aidoo said.",
      "Mr. and Mrs. Aidoo advised the young couple not to neglect their studies and also engage in premarital sex since they were still young. They also added that if they are unsure of certain things, they should not hesitate to speak to their parents. Mr. Aidoo rose up from his seat and went to shake hands with Paul and said,",
      "“You now have license to date my girl, boy.”\n“Don’t disappoint me kiddo.” He added.",
      "Paul also stood up and thanked Mr. and Mrs. Aidoo for the pieces of advice given to them and he added that since he had now been given the license to date their daughter, his pearl, he will ensure to do the right thing so that both families will be proud of them.",
      "“Well said son. You are indeed the true son of your father, my friend.” Mr. Aidoo said.",
      "It was getting late so Paul asked for permission to leave. Mr. and Mrs. Aidoo asked that he extends their warmest greetings to his parents and Beauty escorted him to the gate.",
      "They hugged each other and then Beauty bade Paul bye."
    ]
  },
    {
    slug: "midnight-gold",
    title: "MIDNIGHT GOLD",
    category: "Poem",
    author: "Amani Emmanuel Kwarteng",
    date: "August 6, 2026",
    readTime: "1 min read",
    image: "/Assets/WhatsApp Image 2026-08-05 at 18.26.33.jpeg",
    imageCaption: "Web",
    excerpt: "Are you afraid of the mirror or the shade\nWishing the skin of your father would fade\nWho told you the sun was better than the moon?\nWho told you the night needed mercy for noon?",
    tags: ["Poem", "Midnight Gold"],
    body: [
      "Are you afraid of the mirror or the shade\nWishing the skin of your father would fade\nWho told you the sun was better than the moon?\nWho told you the night needed mercy for noon?",
      "They put the poison in a pretty little jar\nPromising to make you a yellow born star",
      "They say scrub away the cocoa, scrub away the earth,",
      "They want you to forget what your melanin is worth.",
      ".But listen to me closer, let me tell you what I see.",
      "I see the beginning of all history",
      "You want to trade the ebony for the sand?\nYou want to erase the footsteps of the land? Stop!!!!!!!",
      "Look at the sky when the stars come out to play.\nThey can only shine when the sun goes away.",
      "The darker the canvas, the brighter the paint.\n\nDon't turn a goddess into a saint",
      "They sell you the cream to burn off the night.\nBut a diamond is dark before it sees the light.",
      "Don't wash night away.",
      "You are midnight gold",
      "You are the story that the ancients told",
      "Oh my ebony queen",
      "You are the deepest thing I have ever seen."
    ]
  },
    {
    slug: "behind-the-smile",
    title: "Behind the Smile",
    category: "Poem",
    author: "Jennifer Agyei",
    date: "August 3, 2026",
    readTime: "1 min read",
    image: "/Assets/behinds.jfif",
    imageCaption: "Web",
    excerpt: "Behind the Smile were agonies of pains and hurts from the past.",
    tags: ["Literature", "Poem", "Jenni's Corner"],
    body: [
      "1. Behind the Smile \n   were agonies of pains \n    and hurts from the past.",
      "2. The pains He so\n    desired to get away from,\n    lingered near like a baby \n    who is so attached to the mother.",
      "3. Behind that hidden smile\n    were His woes which He could not share.\n    Always was He wearing a smile.\n    His smile which brings comfort to others\n    but no one knew His pains.",
      "4. He had to live with them \n    as each day passes.\n    But not until He found his real love.\n    Who brought his smiles alive.\n    This time with so much love and warmth.",
      "5. Behind the smile now \n    was peace, love and comfort.\n    He could smile freely now,\n    without any pains, hurts or woes.\n    Cos He has found His first love.",
      "6. He did not need to think \n    about the aftermath of\n    His smiles anymore.\n    Cos behind that smile was LOVE"
    ]
  },
  {
    slug: "All-is-well-the-Mystery-Girl",
    title: "All is Well: The Mystery Girl",
    category: "Story",
    author: "Jennifer Agyei",
    date: "July 20, 2026",
    readTime: "4 min read",
    image: "/Assets/JB1.png",
    excerpt: "A Story about the girl who changed the story of his people",
    tags: ["Story", "Hope", "Jenni's Corner"],
    body: [
      "Once there was a small town that the neighbouring towns thought the people residing there would not amount to nothing. The inhabitants were rejected and no one saw the need to improve upon their living conditions. People were ailing and dying and no one was able to take seed.",
      "They thought all hope was lost. Then at dawn, they heard the cry of a newborn baby. Everybody rushed to the house where the baby was born with much joy and anticipation. “It has been years since we heard a cry of a newborn baby”. An elderly woman said.To them, this newborn baby was a mystery.The newborn baby was a beautiful girl. She had in her hand a piece of paper which she had gripped tightly. The inhabitants saw the inscription boldly written on it and everyone wondered what it was or meant. The father of the newborn baby brought it out and read it aloud to the hearing of all and sundry saying “All is well”.Everyone shed tears of joy.“Finally we have something to hold on to”. Said the baby’s grandmother.",
      " One by one they went into their homes rejoicing. The baby girl grew up so fast. She was a source of motivation and encouragement to the inhabitants.  She soon grew up to be a young girl with a lot of aspirations and expectations for her town. She yearned to be educated and thus informed her parents but they were adamant since no one in the town had ever been to school. She told them in order to take a bold step in life, you need to make sacrifices. She bade them bye and set off to a faraway town where she would work and enroll in an educational institution.",
      "Years passed by and the family as well as the inhabitants had not heard from her. Everyone thought either she is dead or had forgotten about them. Her parents went to enquire about their beloved daughter but to no avail. The father went to his daughter's room and brought out the piece of paper that she held in her hands when she was born. “All is well”. He read to himself. “Is this the end? If it is then I do not accept”. He said.As he made his way into the room, he heard someone call him father. He turned to see and surprisingly his daughter was standing beside her car and smiling.",
      "He called his wife to come and see their daughter. She danced all the way to where her child was. They hugged each other  in tears. Soon news reached the inhabitants that the mystery girl has returned. They rushed to the young girl father’s compound to see things for themselves. They were mesmerized when they saw her since they could not believe the transformation. She narrated to them all that had happened. She told them she met a grown and rich woman who took her in and saw her through school.",
      "She made it known to them that she had not forgotten about them but was planning on what to do for the town. She brought out a plan indicating her intentions. The plan showed schools, social amenities, recreational centres, parks, farmlands among others. She also handed over envelopes with sum of money to them and instructed them to use it wisely. She told them in months and years to come, their town will be amongst the wealthiest towns and people from all walks of life will come and enquire about their success. They made merry throughout the night. The birth of the baby girl opened avenues for everyone to take seed. Soon, there were a lot of newborn babies.",
      "There was decline in death rate, growth escalated and the town was filled with much joy and happiness. Indeed, this was a new beginning for them."
    ]
  },

];

/* Look up a single article by slug */
function getArticleBySlug(slug){
  return STORIES.find(a => a.slug === slug) || null;
}

/* Get other articles, excluding a given slug, up to `limit` */
function getOtherArticles(excludeSlug, limit = 4){
  return STORIES.filter(a => a.slug !== excludeSlug).slice(0, limit);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = STORIES;
}


