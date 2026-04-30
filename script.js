(function(){
"use strict";
const CHARS={
  einstein:{name:"Albert Einstein",icon:"ðŸ§ ",era:"Victorian Lab",
    bg:"linear-gradient(135deg,#1a1a3a,#2a2a5a)",
    responses:[
      "Imagination is more important than knowledge. Your argument relies too heavily on what is known, not what could be.",
      "The measure of intelligence is the ability to change. I see rigidity in your reasoning â€” can you bend?",
      "I have no special talents. I am only passionately curious. But your curiosity seemsâ€¦ limited here.",
      "Logic will get you from A to B. Imagination will take you everywhere. You're stuck at B, my friend.",
      "The important thing is not to stop questioning. So I ask you â€” have you truly questioned your own premise?",
      "A person who never made a mistake never tried anything new. Your argument plays it too safe.",
      "Reality is merely an illusion, albeit a very persistent one. Much like your argument.",
      "Everything should be made as simple as possible, but not simpler. You've oversimplified."
    ],
    weakResponses:[
      "Hmmâ€¦ *adjusts glasses thoughtfully* That is a perspective I had not fully considered.",
      "You raise an intriguing point. Even I must concede â€” this challenges my framework.",
      "Fascinating. The universe continues to surprise me, and so do you."
    ]
  },
  gandhi:{name:"Mahatma Gandhi",icon:"ðŸ•Šï¸",era:"Indian Ashram",
    bg:"linear-gradient(135deg,#1a2a1a,#2a4a2a)",
    responses:[
      "An eye for an eye only ends up making the whole world blind. Your aggression weakens your case.",
      "Be the change you wish to see. But I see only words, not transformation in your argument.",
      "The weak can never forgive. Forgiveness is the attribute of the strong. Show me strength.",
      "In a gentle way, you can shake the world. Your approach lacks that gentleness.",
      "First they ignore you, then they laugh at you, then they fight you, then you win. You're still at stage one.",
      "Strength does not come from physical capacity. It comes from an indomitable will. Where is yours?",
      "Truth never damages a cause that is just. If your cause were just, you wouldn't need such elaborate defense.",
      "The best way to find yourself is to lose yourself in the service of others. Your argument serves only ego."
    ],
    weakResponses:[
      "I must sit with this in silence. You speak a truth that my spinning wheel cannot weave away.",
      "Ahimsa teaches me to accept truth wherever it comes from. You have spoken it clearly.",
      "My friend, you have touched the conscience. That is the highest form of argument."
    ]
  },
  tesla:{name:"Nikola Tesla",icon:"âš¡",era:"Laboratory Workshop",
    bg:"linear-gradient(135deg,#0a1a2a,#1a3a5a)",
    responses:[
      "The present is theirs; the future, for which I really worked, is mine. Your thinking is too present-bound.",
      "If you want to find the secrets of the universe, think in terms of energy, frequency, vibration. You think in words.",
      "I don't care that they stole my idea. I care that they don't have any of their own. Like you, perhaps?",
      "The scientists of today think deeply instead of clearly. Your depth obscures your clarity.",
      "Our virtues and our failings are inseparable. You present only virtues â€” I see the failings hiding.",
      "The spread of civilization may be likened to a fire. Your argument lacks the spark to ignite anything.",
      "Instinct is something which transcends knowledge. My instinct tells me your logic has a fatal flaw.",
      "Be alone â€” that is the secret of invention. Your argument borrows too much from others."
    ],
    weakResponses:[
      "*electricity crackles* You've generated a charge I cannot ground. Well played.",
      "That frequency... resonates. Even my coils respond to genuine truth.",
      "I have 300 patents, but your argument has something I cannot patent â€” originality."
    ]
  },
  cleopatra:{name:"Cleopatra VII",icon:"ðŸ‘‘",era:"Egyptian Palace",
    bg:"linear-gradient(135deg,#3a1a2a,#5a2a4a)",
    responses:[
      "I will not be triumphed over. Your argument attempts to conquer, but it lacks the strategy of a true ruler.",
      "I ruled Egypt, spoke nine languages, and commanded Rome's attention. Your words command nothing.",
      "Diplomacy is the art of saying nothing while meaning everything. You say everything while meaning nothing.",
      "Power is not given. It is taken. But you haven't taken hold of your own argument yet.",
      "A queen knows when to fight and when to charm. You've chosen neither â€” you've chosen mediocrity.",
      "The Nile doesn't ask permission to flood. Neither should a strong argument. Yours asks too politely.",
      "I aligned Egypt with Rome through intellect, not force. Your force reveals a lack of intellect.",
      "Even Caesar listened when I spoke. You have yet to earn that kind of attention."
    ],
    weakResponses:[
      "*touches asp bracelet thoughtfully* By the banks of the Nile, that argument flows deep.",
      "You would have made a fine advisor in my court. Alexandria could use such a mind.",
      "Even the Pharaohs would bow to such reasoning. I concede this round."
    ]
  },
  newton:{name:"Isaac Newton",icon:"ðŸŽ",era:"Cambridge Study",
    bg:"linear-gradient(135deg,#2a1a0a,#4a3a1a)",
    responses:[
      "If I have seen further, it is by standing on the shoulders of giants. You appear to be standing in a ditch.",
      "Every action has an equal and opposite reaction. Your argument invites a devastating reaction.",
      "I can calculate the motion of heavenly bodies, but not the madness of people. Especially your logic.",
      "What we know is a drop, what we don't know is an ocean. You're drowning in that ocean.",
      "Tact is the art of making a point without making an enemy. You've made an enemy of reason itself.",
      "No great discovery was ever made without a bold guess. Your guess isn't bold â€” it's reckless.",
      "Truth is ever to be found in simplicity. Your complexity hides a hollow center.",
      "To myself I am only a child playing on the beach. But even a child can see the holes in your reasoning."
    ],
    weakResponses:[
      "*apple falls from tree* Gravity pulls me toward your conclusion. It has weight.",
      "Like the prism splits white light into colors, you've split this problem into its true components.",
      "Thatâ€¦ is an axiom I cannot disprove. You've found a law of nature I missed."
    ]
  },
  davinci:{name:"Leonardo da Vinci",icon:"ðŸŽ¨",era:"Renaissance Workshop",
    bg:"linear-gradient(135deg,#2a2a1a,#4a4a2a)",
    responses:[
      "Simplicity is the ultimate sophistication. Your argument lacks both simplicity and sophistication.",
      "The painter has the universe in their mind and hands. Your mind seems to hold a rather small universe.",
      "I have been impressed with the urgency of doing. Your argument has urgency but no doing.",
      "Art is never finished, only abandoned. Your argument seems to have been abandoned midway.",
      "Learning never exhausts the mind. But your argument exhausts my patience.",
      "The greatest deception men suffer is from their own opinions. You are deeply deceived.",
      "Iron rusts from disuse, water loses its purity from stagnation. Your thinking has stagnated.",
      "Study without desire spoils the memory. I sense you studied this topic without true desire."
    ],
    weakResponses:[
      "*sets down paintbrush* You've painted a masterpiece of logic. I see the golden ratio in your reasoning.",
      "In my notebooks I sketch ideas. Yours deserves a full canvas. Bravo.",
      "Even the Mona Lisa smiles at such eloquence. You've created art with words."
    ]
  }
};
const STRONG_KEYWORDS=["because","evidence","history shows","research","studies","proven","therefore",
  "furthermore","however","consider","fundamental","principle","consequently","logically","data","fact"];
let currentChar=null;
let conviction=50;
let roundCount=0;
document.querySelectorAll('.char-portrait').forEach(p=>{
  p.addEventListener('click',()=>{
    const charKey=p.dataset.char;
    currentChar=CHARS[charKey];
    conviction=50;roundCount=0;
    const slash=document.getElementById('lightning-slash');
    slash.classList.remove('hidden');
    setTimeout(()=>{
      slash.classList.add('hidden');
      document.getElementById('select-screen').style.display='none';
      const arena=document.getElementById('arena');
      arena.classList.remove('hidden');
      document.getElementById('opp-icon').textContent=currentChar.icon;
      document.getElementById('opponent-name-label').textContent=currentChar.name;
      document.getElementById('arena-bg').style.background=currentChar.bg;
      document.getElementById('opponent-text').textContent="I await your challenge with great curiosity...";
      updateMeter();
    },700);
  });
});
document.getElementById('send-btn').addEventListener('click',sendArgument);
document.getElementById('debate-input').addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendArgument();}
});
function sendArgument(){
  const input=document.getElementById('debate-input');
  const text=input.value.trim();
  if(!text)return;
  input.value='';
  roundCount++;
  const lower=text.toLowerCase();
  let strength=0;
  STRONG_KEYWORDS.forEach(kw=>{if(lower.includes(kw))strength++;});
  if(text.length>100)strength++;
  if(text.includes('?'))strength++;
  const isStrong=strength>=3;
  if(isStrong){
    conviction=Math.min(95,conviction+Math.floor(Math.random()*12)+8);
  }else{
    conviction=Math.max(10,conviction-Math.floor(Math.random()*10)-5);
  }
  updateMeter();
  const oppIcon=document.getElementById('opp-icon');
  if(isStrong){
    oppIcon.classList.add('thoughtful');
    setTimeout(()=>oppIcon.classList.remove('thoughtful'),2000);
  }else{
    oppIcon.classList.add('smirk');
    setTimeout(()=>oppIcon.classList.remove('smirk'),2000);
  }
  const crowdFigs=document.querySelectorAll('.crowd-fig');
  if(isStrong){
    crowdFigs.forEach(f=>{
      f.textContent=['ðŸ˜®','ðŸ‘','ðŸ¤©','ðŸ˜²','ðŸ”¥','ðŸ’ª','ðŸŽ¯'][Math.floor(Math.random()*7)];
      f.classList.add('cheer');setTimeout(()=>f.classList.remove('cheer'),400);
    });
  }else{
    crowdFigs.forEach(f=>{
      f.textContent=['ðŸ˜','ðŸ¤¨','ðŸ˜¬','ðŸ’¤','ðŸ¥±','ðŸ˜’','ðŸ‘€'][Math.floor(Math.random()*7)];
      f.classList.add('gasp');setTimeout(()=>f.classList.remove('gasp'),400);
    });
  }
  const responsePool=isStrong?currentChar.weakResponses:currentChar.responses;
  const response=responsePool[Math.floor(Math.random()*responsePool.length)];
  typeResponse(response);
}
function typeResponse(text){
  const el=document.getElementById('opponent-text');
  el.textContent='';
  let i=0;
  const iv=setInterval(()=>{
    if(i<text.length){el.textContent+=text[i];i++;}
    else clearInterval(iv);
  },25);
}
function updateMeter(){
  document.getElementById('meter-fill').style.height=conviction+'%';
  document.getElementById('meter-value').textContent=conviction;
  const fill=document.getElementById('meter-fill');
  if(conviction>70)fill.style.background='linear-gradient(to top,#228B22,#32CD32,#7FFF00)';
  else if(conviction>40)fill.style.background='linear-gradient(to top,#8b2500,#c9a84c,#ffd700)';
  else fill.style.background='linear-gradient(to top,#8b0000,#dc143c,#ff4444)';
}
document.getElementById('back-select').addEventListener('click',()=>{
  document.getElementById('arena').classList.add('hidden');
  document.getElementById('select-screen').style.display='flex';
  currentChar=null;
});
})();

