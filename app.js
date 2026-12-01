const ideas = [
  {title:'The Compliment Postcard',type:'creative',label:'CREATIVE CONNECTION',time:20,size:'small',energy:'calm',description:'Give everyone a postcard-sized piece of paper and invite them to write an anonymous, specific encouragement for someone in the group. Make a little mailbox and let people take home a surprise note.',materials:['Paper or index cards','Pens','A small box or envelope'],steps:['Set a relaxed tone and model a kind, specific compliment.','Give everyone 5 minutes to write one note; offer drawing or opting out as alternatives.','Collect, shuffle, and hand out notes. Let people share only if they want to.'],tip:'Keep notes appropriate and affirming. Check them before handing them out, and make sure nobody is left out.'},
  {title:'Human Bingo: The Surprisingly Specific Edition',type:'game',label:'ICEBREAKER · HIGH ENERGY',time:15,size:'large',energy:'high',description:'Skip the usual facts and make a bingo card full of light, welcoming prompts: “has a pet,” “can name three pizza toppings,” or “likes rainy days.” Find someone who fits each square.',materials:['Printed bingo cards or paper','Pens'],steps:['Make a 4×4 grid with friendly, low-pressure prompts.','Give everyone 7 minutes to mingle and find a different person for each square.','Celebrate a few discoveries; no one needs to share anything personal.'],tip:'Avoid prompts about money, family structure, identity, or anything a young person may not want to disclose.'},
  {title:'The One-Word Check-In',type:'discussion',label:'MEANINGFUL MOMENT',time:10,size:'any',energy:'meaningful',description:'A gentle way to hear how everyone is arriving. Invite each person to choose one word for their week, their current mood, or what they hope to get from tonight.',materials:['No materials needed','Optional: a bowl of word cards'],steps:['Offer a few example words to get things started.','Go around the circle and let each person share one word—or pass.','Reflect back on any themes without trying to fix or explain them.'],tip:'Passing is always okay. Listen with curiosity, and follow your organization’s safeguarding guidance if someone shares a concern.'},
  {title:'Kindness, Close to Home',type:'service',label:'PUT CARE INTO ACTION',time:45,size:'medium',energy:'meaningful',description:'Look around your community and choose one small, practical act of care you can complete together: write thank-you notes, assemble welcome packs with a local partner, or tidy a shared space.',materials:['Paper and pens, or partner-approved supplies','A little local research'],steps:['Ask the group what would genuinely help in your community.','Choose one doable action and confirm it with a trusted local partner.','Do it together, then take a moment to reflect on what you noticed.'],tip:'Partner with a responsible adult or organization first; check permissions, accessibility, allergies, and supervision needs.'},
  {title:'Build the Tallest Paper Tower',type:'game',label:'TEAMWORK · HANDS-ON',time:20,size:'medium',energy:'high',description:'Small teams get a limited stack of paper and a few minutes to build the tallest freestanding tower. The surprise challenge: halfway through, everyone has to trade one builder with another team.',materials:['Recycled paper','Optional: masking tape','A timer'],steps:['Split into teams and give each team the same supplies.','Build for 8 minutes, then announce the builder swap.','Measure the towers and ask teams what helped them adapt.'],tip:'Make a seated-friendly team role available, keep the space clear, and celebrate creative solutions—not just the tallest tower.'},
  {title:'Playlist of Our Week',type:'creative',label:'CREATIVE · LOW-KEY',time:30,size:'small',energy:'creative',description:'Create a shared playlist where each person can suggest a song that matches their week, sparks a memory, or lifts their mood. Listening and explaining are both optional.',materials:['A shared playlist or song list','A speaker (optional)'],steps:['Set clear, age-appropriate guidelines for song choices.','Invite everyone to contribute one track or simply listen.','Play a few selections and let contributors share the story behind a song if they like.'],tip:'Use a trusted adult-managed account, preview tracks, respect privacy, and offer a non-music way to participate.'},
  {title:'Pass the Story',type:'game',label:'QUICK · GET CREATIVE',time:15,size:'any',energy:'creative',description:'Build a completely improvised story together, one sentence at a time. Start with a wonderfully ordinary opening—“On Wednesday, a very confused penguin walked into the room…”',materials:['No materials needed'],steps:['Choose a playful opening line and go around the circle.','Each person adds one sentence; anyone can say “pass.”','Wrap up the story after two rounds and give it a title together.'],tip:'Keep the story kind and inclusive; gently redirect jokes that target a person or group.'},
  {title:'A Pocket-Sized Gratitude Jar',type:'creative',label:'SLOW DOWN & NOTICE',time:30,size:'small',energy:'calm',description:'Decorate a jar or envelope for the group and fill it with small, everyday things people appreciate. Keep it around for future meetups when the group needs a reminder of good moments.',materials:['A jar, box, or envelope','Scrap paper','Markers or stickers'],steps:['Decorate the container together.','Invite everyone to add one gratitude, big or small; anonymous notes are welcome.','Read a few aloud only with the group’s agreement, then save the rest for another day.'],tip:'Keep sharing optional and acknowledge that gratitude can feel hard during a tough season.'},
  {title:'Would You Rather? Team Edition',type:'game',label:'QUICK · GET TO KNOW YOU',time:10,size:'any',energy:'high',description:'Read out fun, low-stakes choices and have people move to one side of the room or signal their answer: sunrise or sunset, board games or video games, mountains or ocean?',materials:['A list of questions','Enough space to move—or seated signals'],steps:['Explain that there are no right answers and people can pass.','Read a series of playful, non-personal choices.','Invite a couple of volunteers to share why they chose their side.'],tip:'Offer a seated or non-verbal option, and never make someone explain a choice.'},
  {title:'Small Wins, Big Deal',type:'discussion',label:'CELEBRATE EACH OTHER',time:15,size:'medium',energy:'meaningful',description:'Make space to notice the small wins people often overlook. Invite each person to share something they tried, finished, learned, or got through this week.',materials:['Optional: slips of paper','A bowl'],steps:['Share a small win of your own to make it easy to start.','Invite people to share aloud, write anonymously, or pass.','Celebrate each contribution without ranking or comparing them.'],tip:'Some weeks are harder than others. Make clear that showing up can count as a win.'},
  {title:'Design a Dream Hangout',type:'creative',label:'IMAGINE & COLLABORATE',time:30,size:'medium',energy:'creative',description:'In small groups, sketch the ultimate welcoming hangout space for young people. What would it feel like? What would people do there? What makes it comfortable for everyone?',materials:['Paper or sticky notes','Markers'],steps:['Ask groups to draw or describe their ideal youth space.','Invite them to think about quiet corners, access, activities, and snacks.','Share ideas and choose one small, realistic improvement to try.'],tip:'Value different access needs and quiet preferences as much as high-energy ideas.'},
  {title:'Community Scavenger Hunt',type:'game',label:'GET OUT & EXPLORE',time:30,size:'large',energy:'high',description:'Work in teams to spot or photograph things from a safe, adult-approved list: something that makes people smile, a sign of spring, or a place where neighbors gather.',materials:['A prepared list','Phones or paper for recording','Adult supervision'],steps:['Set clear boundaries and review the route before starting.','Teams complete the list together without disturbing people or property.','Regroup at the agreed time and share a favorite discovery.'],tip:'Get guardian and venue approval, provide adult supervision, keep everyone together, and offer an indoor alternative.'},
  {title:'The Question Bowl',type:'discussion',label:'MAKE SPACE FOR GOOD QUESTIONS',time:20,size:'any',energy:'calm',description:'Collect anonymous, friendly questions in a bowl and draw a few for the group to discuss. Try prompts like “What makes someone a good friend?” or “What is something you wish more people understood?”',materials:['Paper slips','A bowl','Pens'],steps:['Set kind boundaries for questions and explain that anyone can pass.','Collect and review questions before reading them.','Pick a few prompts and let the conversation go where it naturally goes.'],tip:'An adult leader should screen questions first and be ready to follow safeguarding procedures if a concern comes up.'},
  {title:'Cup Stack Relay—With a Twist',type:'game',label:'TEAMWORK · BIG ENERGY',time:15,size:'large',energy:'high',description:'Teams race to build and unbuild a simple cup pyramid. Halfway through, change the rule: now the team can only use one hand each, or must communicate without talking.',materials:['Reusable or paper cups','A clear table or floor space'],steps:['Make teams and demonstrate the stack pattern.','Run one practice round so the challenge is clear.','Add a silly new rule for the final round and cheer on every team.'],tip:'Skip running, keep pathways clear, and offer alternative roles for anyone who would rather not handle cups.'},
  {title:'A Postcard to Future Me',type:'discussion',label:'REFLECT & LOOK AHEAD',time:20,size:'small',energy:'calm',description:'Write or draw a note to your future self about something you hope to remember, try, or give yourself credit for. Participants choose whether to keep it or seal it for later.',materials:['Cards or paper','Pens','Envelopes (optional)'],steps:['Offer a few gentle prompts, such as “I hope I remember…”','Give everyone quiet time to write, doodle, or simply reflect.','Let participants take their notes home; sharing is completely optional.'],tip:'Don’t collect personal notes. Make sure young people can keep their writing private.'}
];

const form = document.querySelector('#idea-form');
const result = document.querySelector('#result-content');
const count = document.querySelector('#result-count');
const actions = document.querySelector('#result-actions');
let previousIdea = null;
let currentIdea = null;

function matches(idea, filters) {
  const kindMatch = filters.kind === 'any' || idea.type === filters.kind;
  const energyMatch = filters.energy === 'any' || idea.energy === filters.energy || (filters.energy === 'meaningful' && idea.type === 'discussion');
  const timeMatch = filters.time === 'any' || (filters.time === 'quick' && idea.time <= 15) || (filters.time === 'standard' && idea.time >= 15 && idea.time <= 35) || (filters.time === 'long' && idea.time >= 30);
  const sizeMatch = filters.groupSize === 'any' || idea.size === filters.groupSize || idea.size === 'any';
  return kindMatch && energyMatch && timeMatch && sizeMatch;
}

function renderIdea(idea, total) {
  currentIdea = idea;
  const list = (items) => items.map(item => `<li>${item}</li>`).join('');
  result.innerHTML = `<article class="idea-card"><span class="idea-type">${idea.label}</span><h3>${idea.title}</h3><p class="idea-description">${idea.description}</p><div class="idea-meta"><span>◷ &nbsp;${idea.time} min</span><span>♧ &nbsp;${idea.size === 'any' ? 'Any group size' : idea.size === 'small' ? 'Under 10 people' : idea.size === 'medium' ? '10–25 people' : '26+ people'}</span><span>✳ &nbsp;${idea.energy === 'high' ? 'High energy' : idea.energy === 'calm' ? 'Calm' : idea.energy === 'creative' ? 'Creative' : 'Meaningful'}</span></div><h4>You’ll need</h4><ul>${list(idea.materials)}</ul><h4>How it works</h4><ol>${list(idea.steps)}</ol><p class="leader-tip"><strong>Leader note:</strong> ${idea.tip}</p></article>`;
  count.textContent = `${total} ${total === 1 ? 'GOOD FIT' : 'GOOD FITS'}`;
  actions.hidden = false;
}

function chooseIdea() {
  const filters = Object.fromEntries(new FormData(form).entries());
  const options = ideas.filter(idea => matches(idea, filters));
  if (!options.length) {
    currentIdea = null;
    result.innerHTML = '<div class="empty-state"><span class="empty-spark">✳</span><h3>No exact match just yet.</h3><p>Try changing one filter—there are lots of good ways to make an idea work for your group.</p></div>';
    count.textContent = 'TRY ANOTHER MIX';
    actions.hidden = true;
    return;
  }
  let choices = options.filter(idea => idea !== previousIdea);
  if (!choices.length) choices = options;
  const idea = choices[Math.floor(Math.random() * choices.length)];
  previousIdea = idea;
  renderIdea(idea, options.length);
}

form.addEventListener('submit', event => { event.preventDefault(); chooseIdea(); });
document.querySelector('#another-button').addEventListener('click', chooseIdea);
document.querySelector('#copy-button').addEventListener('click', async event => {
  if (!currentIdea) return;
  const text = `${currentIdea.title}\n${currentIdea.description}\nTime: ${currentIdea.time} min\n\nYou'll need:\n- ${currentIdea.materials.join('\n- ')}\n\nHow it works:\n1. ${currentIdea.steps.join('\n2. ')}\n\nLeader note: ${currentIdea.tip}`;
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied!';
    window.setTimeout(() => { button.textContent = 'Copy plan'; }, 1800);
  } catch {
    button.textContent = 'Copy unavailable';
    window.setTimeout(() => { button.textContent = 'Copy plan'; }, 1800);
  }
});
