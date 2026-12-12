export type ReadingQuestion = {
  id: string;
  number: number;
  prompt: string;
  kind: "text" | "choice" | "match";
  options?: string[];
  answer: string;
  accepted?: string[];
  note?: string;
};

export type ReadingPart = {
  number: number;
  title: string;
  instructions: string;
  passage?: string;
  items?: { label: string; text: string }[];
  questions: ReadingQuestion[];
};

export type ReadingMock = {
  id: string;
  title: string;
  source: string;
  parts: ReadingPart[];
};

export const READING_MOCKS: ReadingMock[] = [
  {
    id: "mock-1",
    title: "Mock 1",
    source: "Reading Mock Halikulov (LEGO / Hotels / Study skills / David Beckham / Ecotourism)",
    parts: [
      {
        number: 1,
        title: "One-word gap fill",
        instructions: "Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.",
        passage: `A famous song and a quiz show ask, "Who wants to be a millionaire?" For decades, having a million dollars was the goal of the super-rich. Now, the goal is a billion dollars. The anti-poverty charity Oxfam has just issued a report that says in the next ten years, the world will have its first trillionaire. A (1) ______ is a huge number and an unbelievable amount of money. It is a one, followed by 12 zeros. A trillion is equal to one million million. The charity said the wealth gap between the (2) ______ and poor is growing. It said the gap has been "supercharged" since the coronavirus pandemic. It added: "We will have a trillionaire within a decade, whereas to fight poverty, we need more than 200 (3) ______."

Oxfam spoke about inequality at the World Economic Forum's annual meeting. As an example, it said the (4) ______'s five richest people have seen their wealth increase by 114 per cent since 2020. A charity spokesperson said: "The top five billionaires have doubled their (5) ______. On the other hand, almost five billion (6) ______ have become poorer."

Tesla CEO Elon Musk is the richest man on the planet. He has a personal fortune of just under $250 billion. The AP news agency said: "If someone does reach that trillion-dollar milestone, he or she would have the same value as oil-rich Saudi Arabia." Oxfam said the world is now at the start of a "decade of division". It called for a "new era of public action" to reduce the wealth gap.`,
        questions: [
          { id: "m1q1", number: 1, prompt: "A ______ is a huge number and an unbelievable amount of money.", kind: "text", answer: "trillion" },
          { id: "m1q2", number: 2, prompt: "The wealth gap between the ______ and poor is growing.", kind: "text", answer: "rich" },
          { id: "m1q3", number: 3, prompt: "To fight poverty, we need more than 200 ______.", kind: "text", answer: "years" },
          { id: "m1q4", number: 4, prompt: "The ______'s five richest people.", kind: "text", answer: "world" },
          { id: "m1q5", number: 5, prompt: "The top five billionaires have doubled their ______.", kind: "text", answer: "wealth" },
          { id: "m1q6", number: 6, prompt: "Almost five billion ______ have become poorer.", kind: "text", answer: "people" },
        ],
      },
      {
        number: 2,
        title: "Matching properties",
        instructions: "Read texts 7–14 and match each situation with the correct property. Use each property once. Two options are extra.",
        items: [
          { label: "7. Rowan Avenue", text: "One room available in a family home. We welcome international students looking for accommodation. You will have your own room, but you should be prepared to live as part of the family. We have two young children and a dog so it can get a little noisy at times! All meals provided." },
          { label: "8. Brooklyn Road", text: "This first-floor flat is in a great location. Excellent road and rail links with the station just a short five-minute walk away. This is a luxury property with new carpets and furniture in all rooms and so is not suitable for pet owners." },
          { label: "9. Ash Lane", text: "A modern three-bedroom family home with a large garden. The property has its own garage. Situated in the heart of the countryside, there are excellent public transport links and a grocers and post office in the nearby village." },
          { label: "10. College Street", text: "No bills to pay! Three spare bedrooms in this shared six-bedroom all-girl house. A regular bus and train service into the city centre and a short walk to the university. Share a very modern kitchen and living room. Hurry as rooms are going quickly!" },
          { label: "11. Birch Hill", text: "This ground floor, one-bedroom flat is perfect for the older person. The lounge opens onto a garden area shared by other residents. Limited parking but good transport links. Local shops nearby. Pets are welcome." },
          { label: "12. The Crescent", text: "An opportunity to share a beautiful city-centre apartment situated in the centre of the business area. Looking for a professional person to share this two-bedroom property. Rent includes all bills. One-year minimum stay. No pets." },
          { label: "13. Baker Close", text: "A second floor, one-bedroom flat perfect for a professional person. Situated close to the train station and local shops, great nightlife with clubs and restaurants just a short walk away. The property has parking at the back of the building. No pets allowed." },
          { label: "14. Meadow View Road", text: "Cosy one-bedroom cottage in the countryside with garage attached. Ideal for someone who wants to get away from the busy city. A car is necessary as there are no transport links into the local town. The local area is very popular with walkers and those wanting to enjoy nature. Pets welcome." },
        ],
        questions: [
          { id: "m1q7", number: 7, prompt: "Rowan Avenue — a room in a family home with two young children and a dog.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "D) May not suit someone who prefers silence" },
          { id: "m1q8", number: 8, prompt: "Brooklyn Road — a luxury flat five minutes’ walk from the station.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "B) Excellent transport links" },
          { id: "m1q9", number: 9, prompt: "Ash Lane — a three-bedroom family home with a large garden.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "J) Three bedrooms suitable for a family" },
          { id: "m1q10", number: 10, prompt: "College Street — a shared house a short walk from the university.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "A) Close to the place of study" },
          { id: "m1q11", number: 11, prompt: "Birch Hill — a ground-floor one-bedroom flat described as perfect for an older person.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "C) Suitable for a retired person" },
          { id: "m1q12", number: 12, prompt: "The Crescent — a city-centre apartment with a one-year minimum stay.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "I) Cannot stay for more than twelve months", note: "The source says “one-year minimum stay”, meaning at least twelve months. The statement says “cannot stay for more than twelve months”, which contradicts the listing. I is the likely intended match, but the source item is defective." },
          { id: "m1q13", number: 13, prompt: "Baker Close — a one-bedroom flat described as perfect for a professional person.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "H) Suitable for a single working professional" },
          { id: "m1q14", number: 14, prompt: "Meadow View Road — a countryside cottage with no public transport links.", kind: "match", options: ["A) Close to the place of study","B) Excellent transport links","C) Suitable for a retired person","D) May not suit someone who prefers silence","E) Has the biggest garage","F) A private car may be necessary","G) Near enough to walk to the local town","H) Suitable for a single working professional","I) Cannot stay for more than twelve months","J) Three bedrooms suitable for a family"], answer: "F) A private car may be necessary" },
        ],
      },
      {
        number: 3,
        title: "Choose the correct heading",
        instructions: "Choose the correct heading for each paragraph. There are more headings than paragraphs. Do not use any heading more than once.",
        passage: `List of Headings:
A) A time when opportunities were limited
B) The reasons why Ferrando’s product is needed
C) A no-risk solution
D) Two inventions and some physical details
E) The contrasting views of different generations
F) A disturbing experience
G) The problems with replacing a consumer item
H) Looking back at why water was bottled

PLASTIC IS NO LONGER FANTASTIC

I. In 2017, Carlos Ferrando, a Spanish engineer-turned-entrepreneur, saw a piece of art in a museum that profoundly affected him. ‘What Lies Under’, a photographic composition by Indonesian digital artist Ferdi Rizkiyanto, shows a child crouching by the edge of the ocean and ‘lifting up’ a wave, to reveal a cluster of assorted plastic waste, from polyethylene bags to water bottles. The artwork, designed to raise public awareness, left Ferrando angry – and fuelled with entrepreneurial ideas.

II. Ferrando runs a Spanish-based design company, Closca, that produces an ingenious foldable bicycle helmet. But he has now also designed a stylish glass water bottle with a stretchy silicone strap and magnetic closure mechanism that means it can be attached to almost anything, from a bike to a pushchair handle. The product comes with an app that tells people where they can fill their bottles with water for free.

III. The intention is to persuade people to stop buying water in plastic bottles, thus saving consumers money and reducing the plastic waste piling up in our oceans. ‘Bottled water is now a $100 billion business, and 81 per cent of the bottles are not recycled. It’s a complete waste – water is only 1.5 per cent of the price of the bottle!’ Ferrando cries. Indeed, environmentalists estimate that by 2050 there will be more plastic in our oceans than fish and that’s mainly down to such bottles. ‘We are trying to create a sense that being environmentally sophisticated is a status symbol,’ he adds. ‘We want people to clip their bottles onto what they are wearing, to show that they are recycling – and to look cool.’

IV. Ferrando’s story is fascinating because it seems like an indicator of something unexpected. Three decades ago, conspicuous consumption – the purchase of luxuries, such as handbags, shoes, cars, etc. on a lavish scale – heightened people’s social status. Indeed, the closing decades of the 20th century were a time when it seemed that anything could be turned into a commodity. Hence the fact that water became a consumer item, sold in plastic bottles, instead of just emerging, for free, from a tap.

V. Today, though, conspicuous extravagance no longer seems desirable among consumers. Now, recycling is fashionable – as is cycling rather than driving. Plastic water bottles have become so common that they do not command status; instead, what many millennials – young people born in the late 20th century – prefer to post on social media are ‘real’ (refillable) bottles or even the once widespread Thermos bottles. Some teenagers currently think that these stainless-steel vacuum-insulated water bottles that are coming back onto the market are ultra ‘cool’; never mind the fact that they feel oddly out-of-date to anyone over the age of 40 or that teenagers in the 1970s would have avoided ever being seen with one.

VI. It is uncertain whether Closca will succeed in its goal. Although its foldable bike helmet is available in some outlets in New York, including the Museum of Modern Art, it can be very hard for any design entrepreneur to really take off in the global mass market, though not as hard as it might have been in the past. If an entrepreneur had wanted to fund a smart invention a few decades ago, he or she would have had to either raise a bank loan, borrow money from a family member or use a credit card. Things have moved on slightly since then.`,
        questions: [
          { id: "m1q15", number: 15, prompt: "Paragraph I", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "F" },
          { id: "m1q16", number: 16, prompt: "Paragraph II", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "D" },
          { id: "m1q17", number: 17, prompt: "Paragraph III", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "B" },
          { id: "m1q18", number: 18, prompt: "Paragraph IV", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "H" },
          { id: "m1q19", number: 19, prompt: "Paragraph V", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "E" },
          { id: "m1q20", number: 20, prompt: "Paragraph VI", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "A" },
        ],
      },
      {
        number: 4,
        title: "Multiple choice and True / False / Not Given",
        instructions: "Read the text. For questions 21–24 choose A, B, C or D. For questions 25–29 choose True, False or No Information.",
        passage: `THE POWER OF NOTHING

Placebos are treatments that have no direct effect on the body, yet still work because the patient has faith in their power to heal. Most often the term refers to a dummy pill, but it applies just as much to any device or procedure, from a sticking plaster to a crystal to an operation. The existence of the placebo effect implies that even quackery may confer real benefits, which is why any mention of placebo is a touchy subject for many practitioners of complementary and alternative medicine, who are likely to regard it as tantamount to a charge of charlatanism. In fact, the placebo effect is a powerful part of all medical care, orthodox or otherwise, though its role is often neglected or misunderstood.

One of the great strengths of CAM may be its practitioners’ skill in deploying the placebo effect to accomplish real healing. “Complementary practitioners are miles better at producing non-specific effects and good therapeutic relationships,” says Edzard Ernst, professor of CAM at Exeter University. The question is whether CAM could be integrated into conventional medicines, as some would like, without losing much of this power.

At one level, it should come as no surprise that our state of mind can influence our physiology: anger opens the superficial blood vessels of the face; sadness pumps the tear glands. But exactly how placebos work their medical magic is still largely unknown. Most of the scant research done so far has focused on the control of pain because it’s one of the commonest complaints and lends itself to experimental study. Here, attention has turned to the endorphins, morphine-like neurochemicals known to help control pain.

But exactly how placebos work their medical magic is still largely unknown. Most of the scant research to date has focused on the control of pain because it’s one of the commonest complaints and lends itself to experimental study. Here, attention has turned to the endorphins, natural counterparts of morphine that are known to help control pain. “Any of the neurochemicals involved in transmitting pain impulses or modulating them might also be involved in generating the placebo response,” says Don Price, an oral surgeon at the University of Florida who studies the placebo effect in dental pain.

“But endorphins are still out in front.” That case has been strengthened by the recent work of Fabrizio Benedetti of the University of Turin, who showed that the placebo effect can be abolished by a drug, naloxone, which blocks the effects of endorphins. Benedetti induced pain in human volunteers by inflating a blood-pressure cuff on the forearm. He did this several times a day for several days, using morphine each time to control the pain. On the final day, without saying anything, he replaced the morphine with a saline solution. This still relieved the subjects’ pain: a placebo effect. But when he added naloxone to the saline the pain relief disappeared. Here was direct proof that placebo analgesia is mediated, at least in part, by these natural opiates.

Still, no one knows how belief triggers endorphin release, or why most people can’t achieve placebo pain relief simply by willing it. Though scientists don’t know exactly how placebos work, they have accumulated a fair bit of knowledge about how to trigger the effect. A London rheumatologist found, for example, that red dummy capsules made more effective painkillers than blue, green or yellow ones. Research on American students revealed that blue pills make better sedatives than pink, a colour more suitable for stimulants. Even branding can make a difference: if Aspro or Tylenol is what you like to take for a headache, their chemically identical generic equivalents may be less effective.

It matters, too, how the treatment is delivered. Decades ago, when the major tranquilliser chlorpromazine was being introduced, a doctor in Kansas categorised his colleagues according to whether they were keen on it, openly sceptical of its benefits, or took a “let’s try and see” attitude. His conclusion: the more enthusiastic the doctor, the better the drug performed. And this year Ernst surveyed published studies that compared doctors’ bedside manners. The studies turned up one consistent finding: “Physicians who adopt a warm, friendly and reassuring manner,” he reported, “are more effective than those whose consultations are formal and do not offer reassurance.”`,
        questions: [
          { id: "m1q21", number: 21, prompt: "Placebos work because …", kind: "choice", options: ["A) They have a direct effect on the body","B) They increase the patient's faith","C) They enhance the body's power to heal","D) People believe in their effect"], answer: "D) People believe in their effect" },
          { id: "m1q22", number: 22, prompt: "According to the passage, what have most studies on placebos focused on?", kind: "choice", options: ["A) The role of endorphins in pain control","B) The effectiveness of placebos in treating various diseases","C) The psychological mechanisms behind the placebo effect","D) The potential integration of placebos into conventional medicine"], answer: "A) The role of endorphins in pain control" },
          { id: "m1q23", number: 23, prompt: "The placebo effect, despite its neglected status …", kind: "choice", options: ["A) does not work","B) is very scientific in nature","C) is a big part of medical care","D) has too much power"], answer: "C) is a big part of medical care" },
          { id: "m1q24", number: 24, prompt: "Endorphins …", kind: "choice", options: ["A) can help to overcome pain","B) make blood vessels superficial","C) are a chemical hazard","D) are very distinct from morphine"], answer: "A) can help to overcome pain" },
          { id: "m1q25", number: 25, prompt: "The placebo effect only works for controlling pain.", kind: "choice", options: ["True","False","No Information"], answer: "False" },
          { id: "m1q26", number: 26, prompt: "Endorphins are believed to play a role in the placebo effect.", kind: "choice", options: ["True","False","No Information"], answer: "True" },
          { id: "m1q27", number: 27, prompt: "Naloxone, a drug that blocks endorphins, can eliminate the placebo effect for pain relief.", kind: "choice", options: ["True","False","No Information"], answer: "True" },
          { id: "m1q28", number: 28, prompt: "Scientists fully understand how placebos trigger the release of endorphins.", kind: "choice", options: ["True","False","No Information"], answer: "False" },
          { id: "m1q29", number: 29, prompt: "The colour, branding and delivery of placebo treatments can influence their effectiveness.", kind: "choice", options: ["True","False","No Information"], answer: "True" },
        ],
      },
      {
        number: 5,
        title: "Summary completion and multiple choice",
        instructions: "For questions 30–33 complete the summary using no more than ONE WORD and/or A NUMBER. For questions 34–35 choose A, B, C or D.",
        passage: `DIRTY RIVER BUT CLEAN WATER

Floods can occur in rivers when the flow rate exceeds the capacity of the river channel, particularly at bends or meanders in the waterway. Floods often cause damage to homes and businesses if they are in the natural flood plains of rivers. While riverine flood damage can be eliminated by moving away from rivers and other bodies of water, people have traditionally lived and worked by rivers because the land is usually flat and fertile and because rivers provide easy travel and access to commerce and industry.

FIRE and flood are two of humanity’s worst nightmares. People have, therefore, always sought to control them. Forest fires are snuffed out quickly. The flow of rivers is regulated by weirs and dams. At least, that is how it used to be. But foresters have learned that forests need fires to clear out the brush and even to get seeds to germinate. And a similar revelation is now dawning on hydrologists. Rivers – and the ecosystems they support – need floods. That is why a man-made torrent has been surging down the Grand Canyon. By Thursday, March 6th it was running at full throttle, which was expected to be sustained for 60 hours.

Floods once raged through the canyon every year. Spring snow from as far away as Wyoming would melt and swell the Colorado river to a flow that averaged around 1,500 cubic metres (50,000 cubic feet) a second. Every eight years or so, that figure rose to almost 3,000 cubic metres. These floods infused the river with sediment, carved its beaches and built its sandbars. However, in the four decades since the building of the Glen Canyon dam, just upstream of the Grand Canyon, the only sediment that it has collected has come from tiny, undammed tributaries. Even that has not been much use as those tributaries are not powerful enough to distribute the sediment in an ecologically valuable way.

This lack of flooding has harmed local wildlife. The humpback chub, for example, thrived in the rust-red waters of Colorado. Recently, though, its population has crashed. At first sight, it looked as if the reason was that the chub were being eaten by trout introduced for sport fishing in the mid-20th century. But trout and chub co-existed until the Glen Canyon dam was built, so something else is going on. Steve Gloss, of the United States Geological Survey (USGS), reckons that the chub’s decline is the result of their losing their most valuable natural defense, Colorado’s rusty sediment. The chub were well adapted to the poor visibility created by the thick, red water which gave the river its name and depended on it to hide from predators. Without the cloudy water, the chub became vulnerable.

And the chub are not alone. In the years since the Glen Canyon dam was built, several species have vanished altogether. These include the Colorado pike-minnow, the razorback sucker and the roundtail chub. Meanwhile, aliens including fathead minnows, channel catfish and common carp, which would have been hard put to survive in the savage waters of the undammed canyon, have moved in.

So flooding is the obvious answer. Unfortunately, it is easier said than done. Floods were sent down the Grand Canyon in 1996 and 2004 and the results were mixed. In 1996 the flood was allowed to go on too long. To start with, all seemed well. The floodwaters built up sandbanks and infused the river with sediment. Eventually, however, the continued flow washed most of the sediment out of the canyon. This problem was avoided in 2004, but unfortunately, on that occasion, the volume of sand available behind the dam was too low to rebuild the sandbanks. This time, the USGS is convinced that things will be better. The amount of sediment available is three times greater than it was in 2004. So if a flood is going to do some good, this is the time to unleash one.

Even so, it may turn out to be an empty gesture. At less than 1,200 cubic metres a second, this flood is smaller than even an average spring flood, let alone one of the mightier deluges of the past. Those glorious inundations moved massive quantities of sediment through the Grand Canyon, wiping the slate dirty, and making a muddy mess of silt and muck that would make modern river rafters cringe.`,
        questions: [
          { id: "m1q30", number: 30, prompt: "The snow from far Wyoming would melt in the season of ______.", kind: "text", answer: "spring" },
          { id: "m1q31", number: 31, prompt: "The dam could gather ______ together from tiny, undammed tributaries.", kind: "text", answer: "sediment" },
          { id: "m1q32", number: 32, prompt: "The chubs had poor ______ away from predators.", kind: "text", answer: "visibility" },
          { id: "m1q33", number: 33, prompt: "The volume of ______ available behind the dam was too low to rebuild the bars.", kind: "text", answer: "sand" },
          { id: "m1q34", number: 34, prompt: "Which statement agrees with the information given in the passage?", kind: "choice", options: ["A) Flood peaks reached almost 1,500 cubic metres every eight years.","B) Sediment delivered by tributaries has a major ecological impact.","C) The decline of chubs is always caused by introduced trout.","D) The artificial flood in 1996 seemed partly successful at first."], answer: "D) The artificial flood in 1996 seemed partly successful at first." },
          { id: "m1q35", number: 35, prompt: "Which of these species is not native to the Colorado River?", kind: "choice", options: ["A) The humpback chub","B) The common carp","C) The roundtail chub","D) The razorback sucker"], answer: "B) The common carp" },
        ],
      },
    ],
  },
  {
    id: "mock-2",
    title: "Mock 2",
    source: "Reading Mock Halikulov (Accommodation / Plastic / Placebos / Canyon Dam)",
    parts: [
      {
        number: 1,
        title: "One-word gap fill",
        instructions: "Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.",
        passage: `The company that makes the famous little plastic bricks known as LEGO started as a small shop in the town of Billund in Denmark. At first the (1) ______ sold wooden toys and other things. Soon the business became known as LEGO. It came from the Danish words ‘LEg GOdt’, meaning ‘play well’. Later, it was realized that the original (2) ______ in Latin was ‘I put together’. The LEGO Group was founded in 1932 by Ole Kirk Christiansen. The company has come a long way from a small carpenter’s workshop to a modern, global corporation, the world’s third-largest producer of (3) ______. Lego has passed from father to son and is now owned by a grandchild of the founder. As a child, he often came up with the ideas for new models and Lego sets.

The brick, the main component of all Lego sets, appeared in its present form in 1958 and since then has remained compatible with previous editions. This little piece of plastic offers unlimited building possibilities. It lets children experiment and try out their creative ideas. The LEGO company owes its success to the traditional Lego (4) ______. The company has been awarded ‘Toy of the Century’ twice. Last year Charlotte Benjamin wrote a letter to the Lego (5) ______ in which she complained that, during a visit to the toy store, she noticed that ‘there are lots of Lego boy people and barely any Lego girls.’ She felt sad that, in Lego, girl figures mostly sat at home, went shopping and had no job. At the same time boy (6) ______ went on adventures, worked, saved people and ‘even swam with sharks’.`,
        questions: [
          { id: "m2q1", number: 1, prompt: "At first the ______ sold wooden toys and other things.", kind: "text", answer: "shop" },
          { id: "m2q2", number: 2, prompt: "The original ______ in Latin was ‘I put together’.", kind: "text", answer: "meaning" },
          { id: "m2q3", number: 3, prompt: "The world’s third-largest producer of ______.", kind: "text", answer: "toys" },
          { id: "m2q4", number: 4, prompt: "The LEGO company owes its success to the traditional Lego ______.", kind: "text", answer: "brick" },
          { id: "m2q5", number: 5, prompt: "Charlotte Benjamin wrote a letter to the Lego ______.", kind: "text", answer: "company" },
          { id: "m2q6", number: 6, prompt: "At the same time boy ______ went on adventures.", kind: "text", answer: "figures" },
        ],
      },
      {
        number: 2,
        title: "Matching hotels",
        instructions: "Match each situation with the correct hotel. Use each hotel once. Two options are extra.",
        items: [
          { label: "A. The Ace Hotel", text: "Boutique hotel. Pool, bar, live music, coffee shop. Prices start at $150. Ideal for travellers." },
          { label: "B. The Hilton", text: "Hotel chains. Free Wi-Fi, breakfast, meeting rooms. Prices vary depending on location. Perfect for business trips." },
          { label: "C. The Hyatt Regency", text: "Upscale hotel. Pool, fitness centre, multiple dining options. Prices start at $200. Ideal for budget travellers." },
          { label: "D. Mandarin Oriental", text: "Luxury hotel. Skyline view, spa, restaurant. Prices start at $600. Ideal for travellers!" },
          { label: "E. The Four Seasons", text: "High-end hotel. Golf course, tennis courts, restaurants. Prices start at $700. Ideal for luxurious holidays!" },
          { label: "F. The W Hotel", text: "Upscale hotel. Nightclub, poolside cabana, ocean views. Prices start at $300. Best for parties!" },
          { label: "G. The Fairmont", text: "Historic hotel. Elegant décor, world-class service and dining options. Prices start at $400. Perfect for classical luxury fans." },
          { label: "H. The Ritz-Carlton", text: "Luxury hotel. Spa, dining restaurant, rooftop bar. Prices start at $500. Perfect for a romantic getaway." },
          { label: "I. The Holiday Inn", text: "Affordable hotel. Free Wi-Fi and breakfast and multiple options. Prices vary depending on options. Ideal for budget travellers." },
          { label: "J. The Aloft", text: "Modern hotel. Keyless room entry, mobile check-in, free Wi-Fi. Prices start at $100. Ideal for millennial travellers." },
        ],
        questions: [
          { id: "m2q7", number: 7, prompt: "This expensive hotel is perfect for spending a romantic holiday.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "H" },
          { id: "m2q8", number: 8, prompt: "This budget hotel is suitable for young people looking for a nice and fun experience.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "J" },
          { id: "m2q9", number: 9, prompt: "This expensive hotel is suitable for families looking for a luxurious vacation.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "E" },
          { id: "m2q10", number: 10, prompt: "This moderate hotel is suitable for young people who want to party a lot.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "F" },
          { id: "m2q11", number: 11, prompt: "This expensive hotel is suitable for directors and managers who often have meetings.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "B" },
          { id: "m2q12", number: 12, prompt: "This expensive hotel is perfect for people who prefer a nice view from their rooms.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "D" },
          { id: "m2q13", number: 13, prompt: "This budget hotel is ideal for travellers who want comfort without breaking the bank.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "I" },
          { id: "m2q14", number: 14, prompt: "This expensive hotel is suitable for people who want classic services.", kind: "match", options: ["A","B","C","D","E","F","G","H","I","J"], answer: "G" },
        ],
      },
      {
        number: 3,
        title: "Choose the correct heading",
        instructions: "Choose the correct heading for each paragraph. There are more headings than paragraphs. Do not use any heading more than once.",
        passage: `List of Headings:
A) Recognize Your Limitations
B) Take a Rest
C) Clear Out Distractions
D) Have Help Handy
E) Plan Your Work
F) Stay Calm Under Pressure
G) Work With Interest
H) Stay Focused

15. Paragraph I
16. Paragraph II
17. Paragraph III
18. Paragraph IV
19. Paragraph V
20. Paragraph VI

I. The overriding idea is to go for simplicity. A quiet basement, a library table or the ground next to a big tree outside allow you to focus on what you’re doing. Examples of poor locations would include the kitchen table, common areas where you’re likely to encounter friends, or even your own room, as it’s usually stocked with a computer, television, and video games that seem a lot more appealing than what you’re doing. You have to remove yourself far enough from any potential disturbance. This is the key to any successful session of work.

II. Making your work relate to your leisure activities or hobbies eliminates much of the tedium associated with it. Whenever possible, make your schoolwork centre around something you love, and run with it. Essay assignment? Write about your favourite hobby. History report? Write about your favourite historical battle. Just pick anything to make your reports and assignments less mundane. As long as you meet all the requirements of the assignment, the rest is yours to choose.

III. It’s okay to reward a long session of hard work with a quick break here or there. Eat something, watch a TV show, play a bit of your favourite video game, pick up a musical instrument and practise a little bit. Trying to work too long at too hard a pace without a break is only going to spoil your work in the end, as you’ll start to tire, grow apathetic, and make mistakes. Taking semi-frequent breaks proportional to the amount of time you spent working keeps your mind fresh and your spirits up.

IV. Ultimately, you are going to have to make executive decisions about the importance of various assignments relative to how much time and effort you’re expending on them. Don’t get bogged down worrying about finishing a small assignment that is worth a negligible fraction of your grade if it means that finishing it will cost you important points on a far more important project or paper for another class. Always rank assignments based on their due date and importance. In the grand scheme of things, it’s always best to do what will get you the best overall average of grade points.

V. If you have multiple assignments to do, don’t try and work on more than one at a time. Pick the most immediately due assignment and stick with it like glue until it’s done. Then move on to the next most pressing assignment. This way, you resist the temptation to bypass hard, looming assignments to jump to easier but less pressing assignments for your sense of accomplishment. Concentrating your efforts on one task is the key to any successful session of work.

VI. Often, you’ll be tempted to pull all-nighters simply to get things done and out of your head. This is extremely counterproductive. If you feel very tired, you can just drop off at any moment. If you sense you’re giving less and less effort to your work, then stop. It’s always better to pick it up the next day when you’re focused than to run a marathon all night and wind up with substandard work that you aren’t proud of.`,
        questions: [
          { id: "m2q15", number: 15, prompt: "Paragraph I", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "C" },
          { id: "m2q16", number: 16, prompt: "Paragraph II", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "G" },
          { id: "m2q17", number: 17, prompt: "Paragraph III", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "B" },
          { id: "m2q18", number: 18, prompt: "Paragraph IV", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "E" },
          { id: "m2q19", number: 19, prompt: "Paragraph V", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "H" },
          { id: "m2q20", number: 20, prompt: "Paragraph VI", kind: "choice", options: ["A","B","C","D","E","F","G","H"], answer: "A" },
        ],
      },
      {
        number: 4,
        title: "Multiple choice and True / False / Not Given",
        instructions: "Read the text. For questions 21–24 choose A, B, C or D. For questions 25–29 choose True, False or No Information.",
        passage: `DAVID BECKHAM

David Beckham – is there a more famous and lovable celebrity? The footballer who played for such famous teams as Manchester United and Real Madrid is also a fashion model and a successful businessman.

David Beckham was born on May 2, 1975, in London, England. His father Ted Beckham was a kitchen fitter and his mother Sandra, a hair stylist. David Beckham was the family's only son. A middle child between two sisters, David grew up with parents and relatives who were great fans of Manchester United, England's legendary football club. From childhood, David was a promising footballer. At 11 he won the prestigious Bobby Charlton Soccer Schools National Skills Competition. David was noticed by Manchester United team officials, who asked him to try out for the club's youth league. By the age of 16, Beckham had to drop out of school. He left home to play for his favourite team. Two years later he became a full-time player for Manchester United and one of its leading figures. From 1992 to 2003, playing for Manchester United, David Beckham scored 85 goals. Every time he had a game, he wore different football boots – it was a sort of ritual for good luck. In 2003, David unexpectedly left his beloved team for Real Madrid. The reason was the growing conflict between David Beckham and Manchester's manager, Sir Alex Ferguson. Once Sir Alex Ferguson fined David for babysitting with his sick child, while his wife Victoria, a designer, was at a London Fashion Week event. The fine was really large. The incident caused a serious personal tension between the two men and ended in Beckham moving to the other club.

In Real Madrid, David Beckham was not allowed to wear his favourite number seven, because the right to wear it was written into the contract of another player. Instead, David decided to wear a shirt with number 23, which was the number of his favourite basketball player Michael Jordan. Though David Beckham immediately became very popular with the Real Madrid fans and his shirt sales made a lot of money for the football club, the team didn’t win any serious tournaments. Perhaps, it was one of the reasons why in 2007 Beckham signed a five-year contract to play for the Los Angeles Galaxy and moved to America. However, his career in America was a rocky one – numerous injuries affected him. In May 2013, David Beckham announced his plans to retire.

It’s important to say that David Beckham has always been a devoted husband and a loving father. David and his wife Victoria have three sons and a daughter. They say the boys are being trained as ‘bodyguards’ for their little sister Harper. The youngest, Cruz, has been practising Taekwondo, Brooklyn is interested in boxing, and the oldest, Romeo, does karate. They are preparing early so that when Harper is older, “they will all be ready to protect her from noisy fans,” David says.`,
        questions: [
          { id: "m2q21", number: 21, prompt: "It is stated that …", kind: "choice", options: ["A) Beckham’s family struggled a lot in his youth.","B) Beckham had to drop out of school in order to play for Real Madrid.","C) Ted Beckham had three children.","D) David Beckham had two little sisters."], answer: "C) Ted Beckham had three children." },
          { id: "m2q22", number: 22, prompt: "How many years did David Beckham play for Manchester United?", kind: "choice", options: ["A) 12 years","B) 10 years","C) 11 years","D) 13 years"], answer: "C) 11 years" },
          { id: "m2q23", number: 23, prompt: "Why did Beckham leave Manchester United?", kind: "choice", options: ["A) Because his child became sick and he couldn’t look after him.","B) Alex Ferguson didn’t allow him to wear different boots.","C) Real Madrid offered him a large fine.","D) Beckham and Manchester’s manager didn’t like each other."], answer: "D) Beckham and Manchester’s manager didn’t like each other." },
          { id: "m2q24", number: 24, prompt: "When David Beckham moved to Real Madrid …", kind: "choice", options: ["A) His career began to fade.","B) His shirts contributed a lot for the team even though nobody liked him.","C) He decided to retire.","D) He became more successful than ever."], answer: "A) His career began to fade.", note: "A is the closest available option, but the passage does not directly say his career began to fade. It says he became popular and his shirt sales were strong, while the team won no major tournaments. This item is ambiguous." },
          { id: "m2q25", number: 25, prompt: "David Beckham’s school teachers supported his interest in football.", kind: "choice", options: ["True","False","No Information"], answer: "No Information" },
          { id: "m2q26", number: 26, prompt: "When he was with Manchester United, David Beckham played all the games in the same lucky boots.", kind: "choice", options: ["True","False","No Information"], answer: "False" },
          { id: "m2q27", number: 27, prompt: "David Beckham left Manchester United because he had problems with the team manager.", kind: "choice", options: ["True","False","No Information"], answer: "True" },
          { id: "m2q28", number: 28, prompt: "David Beckham wore the same number in Manchester United and Real Madrid.", kind: "choice", options: ["True","False","No Information"], answer: "False" },
          { id: "m2q29", number: 29, prompt: "The Beckhams’ sons want to become professional sportsmen.", kind: "choice", options: ["True","False","No Information"], answer: "No Information" },
        ],
      },
      {
        number: 5,
        title: "Summary completion and multiple choice",
        instructions: "For questions 30–33 complete the summary using no more than ONE WORD and/or A NUMBER. For questions 34–35 choose A, B, C or D.",
        passage: `WORLD ECOTOURISM IN THE DEVELOPING COUNTRIES

The Ecotourism Society defines ecotourism as “a responsible travel to natural areas which conserves the environment and improves the welfare of local people”. It is recognised as being particularly conducive to enriching and enhancing the standing of tourism, on the basis that this form of tourism respects the natural heritage and local populations and is in keeping with the carrying capacity of the sites.

CUBA

Cuba is undoubtedly an obvious site for ecotourism, with its picturesque beaches, underwater beauty, countryside landscapes, and ecological reserves. An educated population and improved infrastructure of roads and communications add to the mix. In the Caribbean region, Cuba is now the second most popular tourist destination.

Ecotourism is also seen as an environmental education opportunity to heighten both visitors’ and residents’ awareness of environmental and conservation issues, and even to inspire conservation action. Ecotourism has also been credited with promoting peace, by providing opportunities for educational and cultural exchange. Tourists’ safety and health are guaranteed.

Raul Castro, brother of the Cuban president, started this initiative to rescue the Cuban tradition of herbal medicine and provide natural medicines for its healthcare system. The school at Las Terrazas Eco-Tourism Community teaches herbal healthcare and children learn not only how to use medicinal herbs, but also to grow them in the school garden for teas, tinctures, ointments and creams.

In Cuba, ecotourism has the potential to alleviate poverty by bringing money into the economy and creating jobs. In addition to the environmental impacts of these efforts, the area works on developing community employment opportunities for locals, in conjunction with ecotourism.

SOUTH AMERICA

In terms of South America, it might be the place which shows the shortcoming of ecotourism. Histoplasma capsulatum, a dimorphic fungus, is the most common endemic mycosis in the United States and is associated with exposure to bat or bird droppings. Most recently, outbreaks have been reported in healthy travellers who returned from Central and South America after engaging in recreational activities associated with spelunking, adventure tourism, and ecotourism. It is quite often to see tourists neglect sanitation while travelling. After engaging in high-risk activities, boots should be hosed off and clothing placed in airtight plastic bags for laundering. HIV-infected travellers should avoid risky behaviours or environments, such as exploring caves, particularly those that contain bat droppings.

Nowhere is the keen eye and intimate knowledge of ecotourism more evident amidst this fantastic biodiversity, as we explore remote realms rich in wildlife rather than a nature adventure. A sustainable tour is significant for ecotourism, one in which we can grow hand in hand with nature and our community, respecting everything that makes us privileged. Travellers get great joy from every step that takes forward on this endless but exciting journey towards sustainability. The primary threats to South America’s tropical forests are deforestation caused by agricultural expansion, cattle ranching, logging, oil extraction and spills, mining, illegal coca farming, and colonisation initiatives. Deforestation has shrunk territories belonging to indigenous peoples and wiped out more than 90% of the population. Many are taking leading roles in sustainable tourism even as they introduce protected regions to more travellers.

EAST AFRICA

In East Africa, significantly reducing such illegal hunting and allowing wildlife populations to recover would allow the generation of significant economic benefits through trophy hunting and potentially ecotourism. “Illegal hunting is an extremely inefficient use of wildlife resources because it fails to capture the value of wildlife achievable through alternative forms of use such as trophy hunting and ecotourism,” said Peter Lindsey, author of the new study. Most residents believed that ecotourism could solve this circumstance. They have passion for local community empowerment, love photography and write to laud current local conservation efforts, create environmental awareness and promote ecotourism. An outgoing hiking and tour guide says: “All of our tours on St. Kitts include transportation by specially modified Land Rovers, a picnic of island pastries and local fruit, fresh tropical juices, CSR, a qualified island guide and full liability insurance coverage for participants.”`,
        questions: [
          { id: "m2q30", number: 30, prompt: "Ecotourism is not a nature ______ but a sustainable tour.", kind: "text", answer: "adventure" },
          { id: "m2q31", number: 31, prompt: "Ecotourism is a ______ tour.", kind: "text", answer: "sustainable" },
          { id: "m2q32", number: 32, prompt: "The reason why South America promotes ecotourism is due to the destruction of ______ forest.", kind: "text", answer: "tropical" },
          { id: "m2q33", number: 33, prompt: "East Africa encourages this kind of tourism to reduce illegal ______ and save wild animals.", kind: "text", answer: "hunting" },
          { id: "m2q34", number: 34, prompt: "Which information is about South America?", kind: "choice", options: ["A) A place improving local education to help tourists.","B) A place suitable for both rich and poor travellers.","C) A place where people could easily get a fungus.","D) A place taking a method to stop unlawful poaching."], answer: "C) A place where people could easily get a fungus." },
          { id: "m2q35", number: 35, prompt: "The residents in Cuba …", kind: "choice", options: ["A) eat local fruits at the same time.","B) could find job opportunities in the community.","C) are situated in the heart of the jungle.","D) can enjoy private and comfortable service."], answer: "B) could find job opportunities in the community." },
        ],
      },
    ],
  },
];
