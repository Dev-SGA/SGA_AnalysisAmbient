export type Moment = "Defending" | "Pressing" | "Building" | "Final third" | "Transition";

export type TacticalQuestion = {
  id: string;
  moment: Moment;
  position: string;
  title: string;
  situation: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  clipUrl?: string;
};

export const MOMENTS: { name: Moment; summary: string; keys: string[] }[] = [
  { name: "Defending", summary: "Organised team without the ball.", keys: ["Protect the space behind", "Stay compact between lines", "Control distance in 1v1"] },
  { name: "Pressing", summary: "Actions to win the ball back.", keys: ["Press with a reason", "Cut passing lanes first", "Jump together as a unit"] },
  { name: "Building", summary: "Exit and progression with the ball.", keys: ["Find the free player", "Scan before receiving", "Break lines with purpose"] },
  { name: "Final third", summary: "Creating and finishing chances.", keys: ["Create numerical superiority", "Time the runs", "Choose the right option, not the hardest"] },
  { name: "Transition", summary: "Reaction after winning or losing the ball.", keys: ["React in the first seconds", "Close the nearest passing lanes", "Decide: counter-press or recover"] },
];

export const QUESTIONS: TacticalQuestion[] = [
  {
    id: "def-1",
    moment: "Defending",
    position: "Centre-back",
    title: "The ball goes wide",
    situation: "Your team defends in a 4-4-2 block. The opponent switches the ball to their right winger and your left full-back steps out to close him down.",
    question: "What should the back line do?",
    options: ["Stay flat on the same line", "Shift toward the ball side, stay compact and cover the space behind the full-back", "Drop to the edge of the box", "Follow the ball and step out together"],
    answer: 1,
    explanation: "When the full-back steps out, the back line slides toward the ball to keep the distances short and the centre-back closest to the ball covers the space left behind him.",
  },
  {
    id: "def-2",
    moment: "Defending",
    position: "Full-back",
    title: "1v1 at the edge of the box",
    situation: "An attacker faces you near your box. A teammate is covering behind you, and the touchline is on his right.",
    question: "What is the best defensive decision?",
    options: ["Dive in to win the ball immediately", "Stand off, angle your body to push him wide and wait for the right moment", "Back off to the goal line", "Ask for a foul"],
    answer: 1,
    explanation: "Controlling the distance and angling the body leads the attacker to the less dangerous side, while your cover reduces the risk if he beats the first challenge.",
  },
  {
    id: "press-1",
    moment: "Pressing",
    position: "Striker",
    title: "Pressing the goalkeeper",
    situation: "The opposing goalkeeper has the ball and both centre-backs have split wide. Their holding midfielder is open centrally.",
    question: "How should the striker press?",
    options: ["Sprint straight at the goalkeeper", "Press the goalkeeper while staying on the line that blocks the pass to the holding midfielder", "Mark a centre-back", "Stay in the centre circle"],
    answer: 1,
    explanation: "Using a cover shadow closes the central lane and forces the goalkeeper to play wide, where the rest of the team can jump and trap the ball.",
  },
  {
    id: "build-1",
    moment: "Building",
    position: "Goalkeeper / Centre-back",
    title: "3v2 in the first line",
    situation: "The opponent presses high with two forwards against your two centre-backs and goalkeeper. Your holding midfielder is marked.",
    question: "How do you take advantage of the extra player?",
    options: ["Clear the ball long immediately", "Circulate through the goalkeeper to drag a forward and release the free player", "Pass to the marked midfielder", "Dribble out with the centre-back"],
    answer: 1,
    explanation: "With a 3v2 the free player always exists. Moving the ball and the pressers creates the gap, so the unmarked player receives with time to progress.",
  },
  {
    id: "build-2",
    moment: "Building",
    position: "Midfielder",
    title: "Receiving under pressure",
    situation: "You are about to receive between the lines. An opponent is closing you down from behind.",
    question: "What should you do before the ball arrives?",
    options: ["Wait for the pass and then look", "Scan over both shoulders to know the pressure and your options", "Shout for the ball", "Move toward the passer"],
    answer: 1,
    explanation: "Scanning before receiving lets you choose the first touch and the next action early, instead of reacting once the opponent is already on you.",
  },
  {
    id: "final-1",
    moment: "Final third",
    position: "Winger",
    title: "Overlap or cut inside?",
    situation: "You receive wide. The opposing full-back stays close to you and your full-back is overlapping on the outside.",
    question: "What is the strongest option?",
    options: ["Cross immediately", "Cut inside and shoot from distance", "Play to the overlapping full-back to create a 2v1 on the outside", "Pass back to the goalkeeper"],
    answer: 2,
    explanation: "When the opposing full-back is attached to you, the overlap creates a 2v1 and forces him to choose who to follow.",
  },
  {
    id: "final-2",
    moment: "Final third",
    position: "Striker",
    title: "Timing the run in behind",
    situation: "Your midfielder is about to play a through ball. The defender is watching the ball.",
    question: "When should you start the run?",
    options: ["Before the midfielder looks up", "When the passer's head is up and the defender is focused on the ball", "After the ball is played", "Only when the defender looks at you"],
    answer: 1,
    explanation: "Starting when the passer is ready and the defender is ball-watching gives you the head start while you stay onside.",
  },
  {
    id: "trans-1",
    moment: "Transition",
    position: "Midfielder",
    title: "Losing the ball in midfield",
    situation: "You lose the ball in the middle third. Three teammates are close, and your back line is still organised.",
    question: "What is the best reaction?",
    options: ["Stop and wait for the opponent", "Counter-press immediately with the nearest players while others cut the passing lanes", "Everyone sprints back to the box", "Complain to the referee"],
    answer: 1,
    explanation: "With nearby support, reacting in the first seconds can win the ball back before the opponent organises the counter-attack.",
  },
];
