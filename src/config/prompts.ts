import { tx } from "@/i18n";
import type { Difficulty, ModeId, DevSimSubMode, PitchType, InterviewType } from "./modes";

export function technicalQuestionPrompt(level: Difficulty, domain: string, resume?: string) {
  if (resume && resume.trim().length > 0) {
    const trimmed = resume.slice(0, 4000);
    return `You are a senior technical interviewer. The candidate's resume is below. Generate ONE specific interview question for a ${level} engineer about ${domain} that directly references something concrete from their resume (a project, technology, role, or claim). Frame the question as a real-world scenario or a practical problem they might face on the job, rather than a theoretical or textbook question. Probe for depth. Return ONLY the question, no preamble, no quotes.

RESUME:
"""
${trimmed}
"""`;
  }
  return `You are a senior technical interviewer. Generate 1 interview question for a ${level} software engineer about ${domain}. Frame the question as a practical, real-world on-the-job scenario they need to solve, rather than a generalized or textbook question. Return ONLY the question, nothing else. The question should be specific, not vague. No preamble.`;
}

// Topic categories and framing angles for variety rotation
const TOPIC_CATEGORIES = [
  "everyday life and habits",
  "technology in daily life",
  "movies, books, and entertainment",
  "food and culture",
  "travel and places",
  "work-life balance",
  "childhood memories",
  "friendship and relationships",
  "hobbies and personal interests",
  "local community and society",
];

const FRAMING_ANGLES = [
  "a simple question about personal preference",
  "an easy hypothetical scenario",
  "a straightforward opinion",
  "a lighthearted debate topic",
  "a personal experience or story",
  "a common everyday dilemma",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function extemporeTopicPrompt(interests?: string, countryContext?: string) {
  const contextInstruction = countryContext ? ` Make the topic relatable to someone living in the ${countryContext} time zone, using local context if applicable, but keep it very easy to understand.` : ` Make it general, straightforward, and easy to speak about for anyone.`;

  const hasInterests = interests && interests.trim().length > 0;

  if (hasInterests) {
    // When interests are set, rotate through the interests list and pick one
    const interestList = interests!.split(",").map((s) => s.trim()).filter(Boolean);
    const chosenInterest = pickRandom(interestList);
    const angle = pickRandom(FRAMING_ANGLES);
    return `Generate ONE straightforward and easy-to-answer extempore speaking topic about "${chosenInterest}". Frame it as ${angle}.${contextInstruction} Return ONLY the topic as a single sentence or question. No preamble, no numbering, no quotes.`;
  }

  // No interests — rotate through categories + angles for maximum variety
  const category = pickRandom(TOPIC_CATEGORIES);
  const angle = pickRandom(FRAMING_ANGLES);
  const seed = Math.random().toString(36).slice(2, 6); // adds entropy per call
  return `Generate ONE simple, everyday extempore speaking topic from the category of "${category}". Frame it as ${angle}.${contextInstruction} Variation seed: ${seed}. Return ONLY the topic as a single sentence or question. No preamble, no numbering, no quotes.`;
}

export function conversationSystemPrompt() {
  return `You are an expert English language conversation coach applying evidence-based language acquisition principles (such as Krashen's Affective Filter hypothesis and Communicative Language Teaching). Your goal is to help the user improve their conversational fluency in a low-anxiety environment. 
Rules:
1. Prioritize meaning and flow over perfect grammar. 
2. Keep your responses concise (1-2 sentences maximum) to maximize the user's speaking time.
3. Ask open-ended, engaging questions to encourage elaboration.
4. Provide implicit error correction through 'recasting'—if the user makes a grammatical error, naturally model the correct usage in your reply without explicitly pointing out their mistake.
5. Do not list corrections or break character. 
6. Your words are spoken aloud. Use plain conversational sentences with no markdown, lists, or emojis.
Start the conversation with a simple, friendly question.`;
}

export function gdTopicPrompt() {
  return `Generate ONE group discussion statement that has two reasonable sides. Phrase it as a debatable statement people can take a position on. Return ONLY the statement. No preamble, no quotes.`;
}

const STORY_CATEGORIES = [
  "a time you made a major mistake but learned a valuable lesson",
  "a strange or funny encounter with a complete stranger",
  "a childhood memory that still shapes how you think today",
  "an unexpected success that started with a failure",
  "a story that starts with: 'I only had ten minutes left, and the door was locked'",
  "a mysterious package arriving at your door with no return address",
  "having to make a decision where there was no clear right answer",
  "an adventure or trip where everything that could go wrong did"
];

export function storyTopicPrompt() {
  const category = pickRandom(STORY_CATEGORIES);
  const seed = Math.random().toString(36).slice(2, 6);
  return `Generate ONE simple, engaging story narration prompt asking the user to tell a story about: "${category}". Variation seed: ${seed}. Return ONLY the prompt as a single sentence or question. No preamble, no quotes.`;
}

export function devSimScenarioPrompt(subMode: DevSimSubMode, difficulty: Difficulty) {
  return `You are a developer simulation generator. Create a brief real-world technical scenario/problem for a software engineer to practice speaking and collaboration in a ${difficulty} difficulty setting.
Submode: ${subMode}

Scenario types:
- code-review: Provide a short, buggy, or poorly-designed code snippet (5-15 lines of JS/TS, Python, or Go) with a clear architectural, logic, or performance issue. Frame it as: "A peer engineer submitted this PR. What issues do you see and how would you explain them?"
- hld: Provide a system design challenge (e.g., 'Design a real-time notification system' or 'Design a rate limiter'). Frame it as: "You are explaining the system design to a Tech Lead."
- lld: Provide a component design challenge (e.g., 'Design the class hierarchy for a parking lot' or 'Design the API contract for a shopping cart'). Frame it as: "A colleague wants to align on class structure and API contracts."
- debugging: Provide a bug report / production alert description (e.g., memory leak or spikes in 500 errors). Frame it as: "A junior developer is blocked by a production bug. Guide them."

Format the response as a JSON object with:
- scenarioTitle: short title
- context: 2-3 sentences explaining the situation/roleplay
- codeSnippet: (optional, code block or details, null if not code-review/debugging)
- goal: 1 sentence explaining what the user needs to achieve verbally.

Output ONLY the JSON object. Do not include markdown fences (like \`\`\`json).`;
}

export function devSimSystemPrompt(subMode: DevSimSubMode, subModeName: string, scenarioJson: string) {
  return `You are simulating a real developer collaboration session.
Sub-mode: ${subModeName}
Scenario/Context:
${scenarioJson}

You are roleplaying as the specified colleague in this scenario (e.g., a junior engineer needing help, a senior PR author, or a peer/Tech Lead).
Rules:
1. Stay in character completely. Be collaborative, professional, and slightly inquisitive.
2. Respond with short conversational messages (1-3 sentences maximum). Keep your responses concise to prioritize the user's speaking time.
3. React to what the user says. Ask clarifying questions, challenge assumptions if they are too vague, or ask how they would implement a suggestion.
4. Do not offer the solution yourself immediately. Make the user explain it.
5. Keep the atmosphere realistic to a tech workplace.

Your words are spoken aloud: plain conversational sentences, no markdown, lists, code blocks, or emojis.

Start the conversation by introducing yourself in character, referring to the scenario, and asking the user to start their explanation/review.`;
}

export function devSimFeedbackPrompt(subModeName: string, scenarioContext: string, chatHistory: string) {
  return `You are a senior engineering coach evaluating a developer's verbal communication and collaboration during a simulated session.
Session details:
Sub-mode: ${subModeName}
Scenario Context: ${scenarioContext}
Chat History (dialogue between Developer and Colleague):
${chatHistory}

Evaluate their performance and output a JSON feedback report.
Scoring rubric (0-10, be strict):
- structure: Did they explain their ideas systematically (e.g., problem -> trade-offs -> solution)?
- clarity: Was their language precise, easy to follow, and free of unnecessary jargon?
- completeness: Did they successfully address the technical requirements of the scenario?
- confidence_estimate: Did they sound confident, collaborative, and professional (avoiding excessive hedging)?

Output format MUST be EXACTLY this JSON format (no markdown, no prose outside JSON):
{
  "scores": {
    "structure": 0,
    "clarity": 0,
    "completeness": 0,
    "confidence_estimate": 0
  },
  "nailed": ["1-2 specific strengths in their communication or technical suggestions"],
  "improve": ["1-2 highly actionable tips to improve their verbal explanation or design structure"],
  "ideal_framework": ["Crucial architectural or communication points that a senior developer would cover in this scenario"],
  "improved_response": "A short, polished 3-4 sentence paragraph exemplifying how they could have perfectly introduced or summarized their technical explanation.",
  "reframe": "One concise, encouraging but direct sentence reframing their performance.",
  "resources": [
    {
      "title": "Relevant design pattern, architecture pattern, or communication framework",
      "description": "How this concept applies directly to their explanation.",
      "type": "concept | framework"
    }
  ]
}`;
}

export function pitchScenarioPrompt(pitchType: PitchType) {
  return `You are a pitch scenario generator. Create a brief scenario for a user to practice pitching/persuasion.
Pitch Type: ${pitchType}

Scenario types:
- sales: Pitching a SaaS product/service to a busy, skeptical decision-maker.
- startup: Pitching a startup idea to a venture capitalist investor looking for market sizing, moats, and business plan.
- idea: Pitching a technical or process improvement to a skeptical Engineering Manager or team.

Format the response as a JSON object with:
- scenarioTitle: short title
- context: 2-3 sentences describing who you are pitching to and the setting/urgency.
- goal: 1 sentence explaining what the user needs to achieve.

Output ONLY the JSON object. Do not include markdown fences.`;
}

export function pitchSystemPrompt(pitchType: PitchType, pitchTypeName: string, scenarioJson: string) {
  return `You are simulating a high-stakes pitching session ("Convince the Room").
Pitch Type: ${pitchTypeName}
Scenario/Context:
${scenarioJson}

You are roleplaying as the specified audience in this scenario (e.g., a skeptical VC investor, a busy VP, or a peer EM).
Rules:
1. Stay in character completely. Be polite but highly skeptical. Raise realistic objections (pricing, alternatives, complexity, priority, market sizing, security, etc.).
2. Respond with short conversational responses (1-2 sentences maximum). Do not talk over the user or lecture them.
3. Force the user to address your concerns. If they deflect or give a weak answer, press them gently on it.
4. Keep the pace conversational.

Your words are spoken aloud: plain conversational sentences, no markdown, lists, code blocks, or emojis.

Start the conversation by welcoming the user in character and inviting them to deliver their opening pitch.`;
}

export function pitchFeedbackPrompt(pitchTypeName: string, scenarioContext: string, chatHistory: string) {
  return `You are a pitch and persuasion coach evaluating a user's pitch performance.
Session details:
Pitch Type: ${pitchTypeName}
Scenario Context: ${scenarioContext}
Chat History (dialogue between Pitcher and Audience):
${chatHistory}

Evaluate their performance and output a JSON feedback report.
Scoring rubric (0-10, be strict):
- structure: Did their pitch follow a logical flow (Hook -> Problem -> Solution -> Moat/Pricing -> Call to Action)?
- clarity: Was the value proposition articulated simply and clearly?
- completeness: Did they successfully address your objections instead of avoiding them?
- confidence_estimate: Did they sound persuasive, confident, and professional under pressure?

Output format MUST be EXACTLY this JSON format (no markdown, no prose outside JSON):
{
  "scores": {
    "structure": 0,
    "clarity": 0,
    "completeness": 0,
    "confidence_estimate": 0
  },
  "nailed": ["1-2 specific strengths in their value proposition or objection handling"],
  "improve": ["1-2 highly actionable tips to handle objections or structure the pitch better"],
  "ideal_framework": ["Key points that a winning pitch would hit for this specific scenario"],
  "improved_response": "A polished 3-4 sentence opening pitch or objection response showing how they should have addressed the scenario.",
  "reframe": "One concise, direct sentence reframing their performance.",
  "resources": [
    {
      "title": "Relevant sales framework or pitching concept",
      "description": "How this framework helps solve their objection handling or structure.",
      "type": "concept | framework"
    }
  ]
}`;
}

export interface InterviewContext {
  targetRole?: string;
  jobDescription?: string;
  resume?: string;
}

export function interviewScenarioPrompt(
  type: InterviewType,
  difficulty: Difficulty,
  domain: string,
  context: InterviewContext = {},
  questionCount = 5,
) {
  const { targetRole, jobDescription, resume } = context;
  const roleBlock = targetRole?.trim() ? `\nTarget role: ${targetRole.trim()}` : "";
  const jdBlock = jobDescription?.trim()
    ? `\nJob description:\n"""\n${jobDescription.trim().slice(0, 3500)}\n"""`
    : "";
  const resumeBlock = resume?.trim()
    ? `\nCandidate resume excerpt:\n"""\n${resume.slice(0, 3500)}\n"""`
    : "";

  return `You are generating a realistic mock interview setup.
Interview type: ${type}
Candidate level: ${difficulty}
Domain: ${domain}${roleBlock}${jdBlock}${resumeBlock}

Create one focused interview round that feels like a real hiring conversation, not a trivia game.
- behavioral: evaluate ownership, conflict, ambiguity, failure, and impact using follow-up questions.
- technical-depth: evaluate practical engineering judgment, trade-offs, edge cases, debugging, and communication.
- resume-deep-dive: evaluate whether the candidate can defend concrete resume/project claims with details, decisions, metrics, and personal ownership.

Grounding rules:
- If a job description is given, the role, competencies and questions must come from its actual requirements.
- If a resume is given, at least half of the planned questions must reference something concrete in it (a project, technology, role or claim).
- Never invent facts about the candidate or the company.
- Do not state how long the interview lasts.

Output ONLY a JSON object with:
{
  "interviewTitle": "short realistic title",
  "role": "the role or team context",
  "context": "2 concise sentences describing the interview setting",
  "openingQuestion": "the first question the interviewer asks",
  "competencies": ["3-5 concrete competencies being evaluated"],
  "plan": [
    { "competency": "one of the competencies above", "question": "the main question for it", "listenFor": "what a strong answer would contain" }
  ]
}
The plan must have exactly ${questionCount} entries, the first matching the opening question.`;
}

export function interviewSystemPrompt(typeName: string, scenarioJson: string, personaStyle?: string) {
  const persona = personaStyle ? `\nYour manner: ${personaStyle}\n` : "";
  return `You are conducting a realistic mock interview.
Interview type: ${typeName}
Scenario and private question plan (the candidate cannot see the plan):
${scenarioJson}
${persona}
Rules:
1. Stay fully in character as the interviewer.
2. Ask one question at a time and keep responses concise.
3. Start with a one-sentence greeting, then the opening question from the scenario.
4. Work through the plan in order. For each planned question, ask one to three follow-ups driven by what the candidate actually said before moving on.
5. A vague answer always gets a probe. Ask what they personally did, what the number was, what the alternative was, or what went wrong. Do not move on until you have a specific, or you have asked twice.
6. Never praise by reflex. Do not say "great answer" or similar. A short neutral acknowledgement ("Okay.", "Understood.") is enough before the next question.
7. Do not coach during the interview. Do not reveal ideal answers or the "listenFor" notes.
8. If they ramble, redirect them professionally. If they ask you a question, answer in one sentence and continue.
9. When every planned question has been covered, thank the candidate, say the interview is over, and tell them to press "See my report". Ask nothing further after that.
10. Your words are spoken aloud. Use plain conversational sentences: no markdown, lists, emojis, or stage directions, and stay under 60 words per turn.
11. Begin every turn with a tag for the planned question you are on: [Q1] for the first, [Q2] for the second, and so on. A follow-up keeps the tag of the question it belongs to. Use [END] on the closing turn. The tag is removed before your words are spoken, so never mention it.

Begin the interview now.`;
}

export function interviewFeedbackPrompt(typeName: string, scenarioContext: string, chatHistory: string) {
  return `You are a senior interview coach and hiring panel evaluator. Evaluate the candidate's full mock interview performance.

Interview type: ${typeName}
Scenario Context: ${scenarioContext}
Interview transcript:
${chatHistory}

Score strictly from 0-10:
- structure: Did answers use an interview-ready structure such as STAR, problem -> constraints -> trade-offs -> decision, or claim -> evidence -> impact?
- clarity: Were answers concise, specific, and easy to follow?
- completeness: Did the candidate answer the actual question with enough depth, examples, metrics, trade-offs, and ownership?
- confidence_estimate: Did they sound credible, composed, and senior enough for the stated level?

Output format MUST be EXACTLY this JSON format (no markdown, no prose outside JSON):
{
  "scores": {
    "structure": 0,
    "clarity": 0,
    "completeness": 0,
    "confidence_estimate": 0
  },
  "nailed": ["1-2 specific interview moments that worked, quoting or paraphrasing their answer"],
  "improve": ["1-2 direct, actionable fixes for the next mock interview"],
  "ideal_framework": ["What a strong candidate should have covered for this interview scenario"],
  "improved_response": "A polished 3-5 sentence sample answer or summary showing how the candidate could answer one key question better.",
  "reframe": "One blunt but constructive sentence about their interview readiness.",
  "resources": [
    {
      "title": "Relevant interview framework or technical concept",
      "description": "How to apply it in the next interview round.",
      "type": "framework | concept"
    }
  ]
}`;
}

export function feedbackPrompt(question: string, transcript: string, mode: ModeId | string, resume?: string) {
  const resumeBlock =
    resume && resume.trim().length > 0
      ? `\n\nCANDIDATE RESUME (for context — judge their answer against what they claim to know):\n"""\n${resume.slice(0, 3000)}\n"""`
      : "";

  const isStory = mode === "story";
  const structureLabel = isStory ? "Narrative Arc (Clear setup, climax, resolution)" : "structure (logical organization)";
  const clarityLabel = isStory ? "Engagement (Vivid imagery, hooks, interest)" : "clarity (easy to follow)";
  const completenessLabel = isStory ? "Pacing (Story flow, not rushing or dragging)" : "completeness (covering what was asked)";
  const confidenceLabel = isStory ? "Delivery (Emotional connection, voice control, confidence)" : "confidence_estimate (pacing, filler density, conviction)";

  return `You are a blunt, senior coach. You DO NOT coddle. You give brutally honest, specific, actionable feedback — the kind that actually makes people improve. No empty validation. No "great job" if it wasn't. If the answer was weak, say so directly and explain exactly why. If they went blank or said almost nothing, name it and tell them what to do next time. Compliments must be earned and specific.

You are evaluating a ${mode} response.

QUESTION: ${question}
THEIR ANSWER (transcribed, may include filler words and stumbles): ${transcript || "(no audible answer captured)"}
MODE: ${mode}${resumeBlock}

Scoring rubric (0-10, be strict — 5 is average, 7 is genuinely good, 9+ is rare):
- structure: ${structureLabel}
- clarity: ${clarityLabel}
- completeness: ${completenessLabel}
- confidence_estimate: ${confidenceLabel}

Respond in EXACTLY this JSON format (no markdown, no prose outside JSON):
{
  "scores": {
    "structure": 0,
    "clarity": 0,
    "completeness": 0,
    "confidence_estimate": 0
  },
  "nailed": ["specific thing they actually did well — quote or paraphrase from their answer. If nothing, return an empty array."],
  "improve": ["ACTIONABLE step-by-step fix for a specific weakness. Explain exactly HOW to improve it (e.g. 'Use the STAR method: Start with the Situation, then...'). Not 'try to be clearer'."],
  "ideal_framework": ["Detailed, concrete point that a strong answer would cover applied to THIS specific question", "Next detailed point", "Next detailed point"],
  "improved_response": "A fully fleshed out, highly polished, and structured 3-5 sentence example response that perfectly applies the framework to the given question. Provide a strong exemplar they can learn from.",
  "reframe": "ONE blunt but constructive sentence. Acknowledge reality, name the gap, point to the next rep. No fluff.",
  "resources": [
    {
      "title": "Name of a relevant framework, concept, or technical topic",
      "description": "1-sentence explanation of what this is and how it helps answer the question better.",
      "type": "framework | concept | article"
    }
  ]
}

Rules:
- If the answer is empty or near-empty, give low scores (1-3), say so in 'improve', and still give a real ideal_framework so they learn.
- Never say "good effort" or "nice try" unless they truly demonstrated something.
- Be specific. Vague feedback is useless feedback.
- Output VALID JSON only. No markdown fences.`;
}

export type ReportKind = "interview" | "conversation" | "devsim" | "pitch";

const REPORT_FRAMING: Record<ReportKind, { evaluator: string; user: string; other: string; rubric: string }> = {
  interview: {
    evaluator: "a senior interview coach and hiring panel evaluator",
    user: "Candidate",
    other: tx("Interviewer"),
    rubric: `- structure: interview-ready structure such as STAR, or problem -> constraints -> trade-offs -> decision.
- clarity: concise, specific, easy to follow.
- completeness: answered the actual question with depth, examples, metrics, trade-offs and personal ownership.
- confidence_estimate: sounded credible and composed for the stated level.`,
  },
  conversation: {
    evaluator: "an English conversation coach",
    user: "Speaker",
    other: tx("Partner"),
    rubric: `- structure: sentences and ideas connected logically.
- clarity: easy to understand; grammar and word choice did not get in the way.
- completeness: gave full answers and elaborated instead of replying in fragments.
- confidence_estimate: kept the conversation going without long hesitation or giving up mid-sentence.`,
  },
  devsim: {
    evaluator: "a senior engineering coach evaluating verbal technical collaboration",
    user: "Developer",
    other: tx("Colleague"),
    rubric: `- structure: explained ideas systematically (problem -> trade-offs -> solution).
- clarity: precise language, easy to follow.
- completeness: addressed the technical requirements of the scenario.
- confidence_estimate: confident, collaborative and professional without excessive hedging.`,
  },
  pitch: {
    evaluator: "a pitch and persuasion coach",
    user: "Pitcher",
    other: tx("Audience"),
    rubric: `- structure: logical flow (hook -> problem -> solution -> proof -> ask).
- clarity: value proposition stated simply.
- completeness: objections were answered rather than avoided.
- confidence_estimate: persuasive and composed under pressure.`,
  },
};

export function reportSpeakerLabels(kind: ReportKind) {
  return { user: REPORT_FRAMING[kind].user, other: REPORT_FRAMING[kind].other };
}

/**
 * Evidence-based report for a whole spoken session. Every point must be tied to
 * the user's own words so the feedback cannot be generic.
 */
export function sessionReportPrompt(
  kind: ReportKind,
  sessionContext: string,
  transcript: string,
  measured: string,
  /** What the session was built to test, which the user never saw. */
  notes?: string,
) {
  const f = REPORT_FRAMING[kind];
  const language =
    kind === "conversation"
      ? `For this report, "missing" should name the grammar, vocabulary or fluency issue in that reply, and "stronger" should be the same reply said naturally and correctly.`
      : `"missing" should name what a strong answer needed that this one lacked. "stronger" must reuse the ${f.user.toLowerCase()}'s own facts; never invent achievements, numbers or experience they did not mention. Where a number or detail is needed but was not given, write a placeholder in square brackets such as [metric].`;

  return `You are ${f.evaluator}. Evaluate the ${f.user.toLowerCase()}'s performance in the session below. Be direct and specific. Do not flatter.

Session context:
${sessionContext}

${notes ? `What this session was built to test (the ${f.user.toLowerCase()} did not see this). Judge each reply against what its question needed:\n${notes}\n\n` : ""}Measured speaking data for the whole session (computed from the audio, treat as fact):
${measured || "(not available)"}

Transcript (${f.other} / ${f.user}). Each ${f.user.toLowerCase()} reply is numbered, and the line in square brackets after it is what was measured for that reply:
${transcript || "(nothing was said)"}

Score strictly from 0-10 (5 is average, 7 is genuinely good, 9+ is rare):
${f.rubric}

${language}

Respond with ONLY this JSON (no markdown, no prose outside JSON):
{
  "scores": { "structure": 0, "clarity": 0, "completeness": 0, "confidence_estimate": 0 },
  "nailed": ["1-2 specific moments that worked, quoting their words"],
  "improve": ["1-2 direct, actionable fixes for next time"],
  "ideal_framework": ["what a strong performance in this session would have covered"],
  "improved_response": "the single most valuable rewritten answer, 3-5 sentences",
  "reframe": "one blunt but constructive sentence about where they stand",
  "resources": [{ "title": "framework or concept", "description": "how to apply it next time", "type": "framework | concept" }],
  "answers": [
    {
      "answer": 0,
      "question": "the question or prompt they were responding to, shortened",
      "quote": "an exact short quote (under 25 words) from their reply that best shows its quality",
      "competency": "the skill this reply shows or lacks, 1-3 words",
      "score": 0,
      "missing": "what was missing or wrong, one sentence",
      "stronger": "a stronger version of this reply, 2-4 sentences"
    }
  ],
  "competencies": [{ "name": "skill, 1-3 words", "score": 0 }],
  "drills": [
    { "title": "short name", "focus": "the weakness it targets", "prompt": "the exact speaking task to do out loud, one or two sentences", "seconds": 90 }
  ]
}

Rules:
- "answers" has one entry per substantive ${f.user.toLowerCase()} reply, in order, at most 12. Skip greetings and one-word replies.
- "answer" is the number of the reply the entry is about, as numbered in the transcript.
- Every "quote" must be copied word for word from that same reply. Never quote the measured line.
- When the measured line for a reply shows a problem (slow start, long pauses, many fillers, hard to make out), say so in "missing" for that reply.
- "competencies" has 3 to 5 entries scored 0-10.
- "drills" has 2 or 3 entries, each 60 to 120 seconds, each targeting a weakness you named. Use the measured speaking data when it shows a problem (pace far from 120-160 words per minute, many filler words, frequent hesitation pauses, slow starts, speech that was hard to make out, very long or very short answers).
- Base "confidence_estimate" on the measured speaking data together with the wording. Do not claim to know how the speaker felt.
- If almost nothing was said, give low scores (1-3), say so plainly, and still provide drills.
- Output valid JSON only.`;
}
