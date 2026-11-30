/* data.js — deterministic fictional dataset (Jan 1 2025 – Nov 30 2026). All names, institutions and numbers are fictional. */
(function () {
  const ME = { n: 'Demo Student', e: 'demo.student@demo-mail.example' };
  let seed = 20250101;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dt = (y, m, d, h = 9, mi = 0) => `${y}-${pad(m)}-${pad(d)}T${pad(h)}:${pad(mi)}:00`;
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const long = d => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const P = {
    lb: { n: 'LearnBridge Institute', e: 'learn@learnbridge-institute.example' },
    att: { n: 'LearnBridge Attendance', e: 'attendance@learnbridge-institute.example' },
    pri: { n: 'Priya Menon', e: 'priya.menon@learnbridge-institute.example' },
    roh: { n: 'Rohan Das', e: 'rohan.das@learnbridge-institute.example' },
    test: { n: 'LearnBridge Assessments', e: 'assessments@learnbridge-institute.example' },
    code: { n: 'CodeSprint Marathon', e: 'marathon@learnbridge-institute.example' },
    prog: { n: 'LearnBridge Progress Desk', e: 'progress@learnbridge-institute.example' },
    adm: { n: 'EVIT Admissions', e: 'admissions@northstar-institute.example' },
    maya: { n: 'Maya Rao', e: 'maya.rao@demo-mail.example' },
    dad: { n: 'Suresh Demo', e: 'suresh.demo@demo-mail.example' },
    kab: { n: 'Kabir Shah', e: 'kabir.shah@demo-mail.example' },
    shr: { n: 'Shreya Kulkarni', e: 'shreya@orbitlabs.example' }
  };
  const SIG = p => `\n\nWarm regards,\n${p.n}\n${p === P.adm ? 'Eastern Valley Institute of Technology, Guwahati (fictional)' : 'LearnBridge Institute · Pune (fictional)'}`;
  const E = []; let n = 0;
  function add(from, subject, body, date, o = {}) {
    const id = 'm' + (++n), mine = from === ME;
    E.push({ id, tid: o.tid || id, from, to: o.to || [ME], cc: [], subject, body, date, labels: o.labels || [], cat: o.cat || 'primary',
      folder: o.folder || (mine ? 'sent' : 'inbox'), unread: false, starred: !!o.starred, important: !!o.imp, mine, attach: o.attach || [], ...(o.x || {}) });
    return id;
  }
  function thr(subject, list, o = {}) {
    let tid = null, prev = null;
    list.forEach(([f, t, d]) => {
      const q = prev ? `\n\nOn ${new Date(prev[2]).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}, ${prev[0].n} wrote:\n` + prev[1].split('\n').filter(Boolean).slice(0, 3).map(l => '> ' + l).join('\n') : '';
      const id = add(f, (prev ? 'Re: ' : '') + subject, t + q, d, { ...o, tid, to: f === ME ? [prev[0]] : [ME] });
      if (!tid) tid = id; prev = [f, t, d];
    });
  }

  const TOPICS = ['Problem discovery & user interviews', 'Market sizing basics', 'Writing a PRD', 'Prioritisation frameworks (RICE)', 'Metrics & North Star', 'SQL for product analytics', 'Intro to LLMs for PMs', 'Prompt engineering patterns', 'Evaluating LLM outputs', 'RAG product design', 'Agentic workflows', 'Tool use & function calling', 'AI safety & guardrails', 'Pricing & packaging', 'Experimentation & A/B tests', 'Roadmapping', 'Stakeholder communication', 'Go-to-market for AI products', 'Unit economics', 'Retention & cohort analysis', 'Build vs buy for AI features', 'Responsible AI review', 'Capstone scoping', 'Capstone prototyping', 'Demo day preparation', 'Capstone presentations'];
  const NOTES = ['Strong user empathy in your write-ups.', 'Tighten the problem statement before jumping to solutions.', 'Your metrics section was the best in the cohort this week.', 'Add more evidence from interviews to back your claims.', 'Great use of trade-off tables — keep it up.', 'Try quantifying impact with a simple model next time.'];
  const T0 = new Date(2025, 1, 3);
  const ASG = Array.from({ length: 26 }, () => ri(68, 97));

  /* ---------- Attendance records (weekdays Feb 3 – Jul 31, 2025) ---------- */
  const ATT = [];
  for (let d = new Date(T0); d <= new Date(2025, 6, 31); d = addD(d, 1)) {
    if (d.getDay() % 6) {
      const r = rnd(), s = r < .84 ? 'P' : r < .92 ? 'L' : r < .97 ? 'A' : 'E', w = Math.floor(Math.round((d - T0) / 864e5) / 7);
      ATT.push({ date: ymd(d), status: s, in: s === 'P' ? `09:0${ri(0, 5)}` : s === 'L' ? `09:${ri(18, 44)}` : '', topic: TOPICS[Math.min(w, 25)], week: w + 1, len: pick([90, 105, 120]) });
    }
  }

  /* ---------- Course: enrolment ---------- */
  add(P.lb, 'Your application has been accepted — Product Management with Generative & Agentic AI', `Hi Demo,\n\nCongratulations! Your application to the six-month programme "Product Management with Generative & Agentic AI" (cohort Feb–Jul 2025) has been accepted.\n\nNext steps:\n1. Pay the enrolment fee by January 15\n2. Complete your learner profile\n3. Join the orientation call on January 31${SIG(P.lb)}`, dt(2025, 1, 6, 10, 12), { labels: ['course'], imp: 1 });
  add(P.lb, 'Payment received — receipt for enrolment fee', `Hello Demo,\n\nThank you. We have received your enrolment fee. Your receipt is attached for your records.${SIG(P.lb)}`, dt(2025, 1, 13, 15, 40), { labels: ['course'], cat: 'updates', attach: [{ name: 'Receipt-LB-1042.html', doc: 'receipt', arg: 'LearnBridge Institute|₹ 48,000' }] });
  add(P.lb, 'Enrollment confirmed ✔ Welcome to the cohort', `Hi Demo,\n\nYou are officially enrolled. Programme dates: February 1 – July 31, 2025. Live sessions run on weekdays at 9:00 AM IST.\n\nYour enrollment confirmation is attached.${SIG(P.lb)}`, dt(2025, 1, 20, 11, 5), { labels: ['course'], imp: 1, attach: [{ name: 'Enrollment-Confirmation.html', doc: 'enrollment' }] });
  add(P.lb, 'Orientation call tomorrow — agenda and joining link', `Hello everyone,\n\nOrientation is tomorrow at 6:30 PM IST. We will cover the syllabus, how attendance works (check-in closes at 9:15 AM daily), the test series calendar and how to reach your mentor.\n\nPlease keep your learner ID handy.${SIG(P.lb)}`, dt(2025, 1, 30, 17, 2), { labels: ['course'] });

  /* ---------- Weekly assignments & progress ---------- */
  const TASKS = [t => `Task: write a one-page brief on "${t}" using a real product you use daily. Include two screenshots and one open question.`, t => `Task: record a 4-minute walkthrough explaining "${t}" to a non-technical stakeholder.`, t => `Task: complete the template in the portal for "${t}" and add a risks section with at least three items.`, t => `Task: pair up with a peer, critique each other's draft on "${t}", then submit a revised version.`];
  for (let w = 0; w < 26; w++) {
    const mon = addD(T0, w * 7), fri = addD(mon, 4), rec = ATT.filter(a => a.week === w + 1), pc = rec.filter(a => a.status === 'P' || a.status === 'L').length, sc = ASG[w];
    add(P.roh, `Week ${w + 1} assignment: ${TOPICS[w]}`, `Hi team,\n\nThis week we're covering ${TOPICS[w]}. Your assignment is due ${long(fri)} at 6:00 PM IST.\n\n${pick(TASKS)(TOPICS[w])}\n\nSubmit through the learner portal. Late submissions lose 10% per day.${SIG(P.roh)}`, `${ymd(mon)}T10:${pad(ri(0, 30))}:00`, { labels: ['course'] });
    add(P.prog, `Week ${w + 1} progress report — ${sc >= 88 ? 'Excellent work' : sc >= 78 ? 'On track' : 'Needs attention'}`, `Hi Demo,\n\nWeek ${w + 1}: ${TOPICS[w]}\n• Attendance: ${pc}/${rec.length} sessions\n• Assignment score: ${sc}/100\n• Mentor note: ${pick(NOTES)}\n• Next week's focus: ${TOPICS[w + 1] || 'Final showcase'}\n\nFull report attached.${SIG(P.prog)}`, `${ymd(fri)}T19:${pad(ri(0, 59))}:00`, { labels: ['course', 'assessments'], cat: 'updates', attach: [{ name: `Weekly-Report-Week${w + 1}.html`, doc: 'weekly', arg: w + 1 }] });
  }

  /* ---------- Daily attendance emails (computed from the same records) ---------- */
  let att = 0, den = 0;
  ATT.forEach(a => {
    if (a.status !== 'E') { den++; if (a.status !== 'A') att++; }
    const pct = den ? (att / den * 100).toFixed(1) : '100.0';
    const fd = new Date(a.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const tail = pick(['Keep the streak going!', "Tomorrow's session starts at 9:00 AM IST.", 'Recordings are available in the learner portal within two hours.', 'Please keep your camera on during case discussions.', "Remember to submit this week's assignment before Friday 6 PM."]);
    let s, b;
    if (a.status === 'P') { s = pick([`Attendance marked: Present — ${fd}`, `You were present today · ${a.topic}`, `Daily attendance recorded (${fd})`]); b = `Hello Demo,\n\nYour attendance for today's live session "${a.topic}" has been recorded. Check-in: ${a.in} IST. Session length: ${a.len} minutes.\n\nCumulative attendance: ${pct}%.\n${tail}`; }
    else if (a.status === 'L') { s = `Late check-in recorded — ${fd}`; b = `Hello Demo,\n\nYou joined "${a.topic}" at ${a.in} IST, after the 09:15 cut-off. This is counted as present (late).\n\nCumulative attendance: ${pct}%. Three late arrivals in a month trigger a mentor check-in.`; }
    else if (a.status === 'A') { s = `Absence recorded: ${fd} — action needed`; b = `Hello Demo,\n\nYou were not marked present for "${a.topic}". If this is an error, file an attendance correction within 5 working days.\n\n[[btn:Request correction|#forms/attendance]]\n\nCumulative attendance: ${pct}%.`; }
    else { s = `Excused absence approved — ${fd}`; b = `Hello Demo,\n\nYour leave request for ${fd} has been approved. This day is excluded from your attendance percentage.\n\nCumulative attendance: ${pct}%.`; }
    add(P.att, s, b + SIG(P.att), `${a.date}T18:${pad(ri(0, 59))}:00`, { labels: ['attendance', 'course'], cat: 'updates' });
  });

  /* ---------- Test series ---------- */
  const TN = [['Product Fundamentals Quiz', 2, 28], ['Metrics & SQL Test', 3, 21], ['PRD Writing Test', 4, 11], ['LLM Concepts Test', 5, 2], ['Prompting & Evals Test', 5, 23], ['Agentic Systems Test', 6, 13], ['GTM & Pricing Test', 7, 4], ['Capstone Readiness Test', 7, 25]];
  const TESTS = TN.map(([name, m, d], i) => { const score = ri(66, 95); return { id: 't' + (i + 1), name, date: dt(2025, m, d, 14, 0), score, max: 100, rank: Math.max(1, Math.round((100 - score) * 1.4) + ri(0, 4)), of: 142 }; });
  TESTS.forEach(t => {
    const d = new Date(t.date);
    add(P.test, `Test scheduled: ${t.name} on ${long(d)}`, `Hello Demo,\n\nYour next assessment, "${t.name}", is scheduled for ${long(d)} at 2:00 PM IST (90 minutes, ${pick(['40 MCQs', '25 MCQs + 2 short cases', '3 case questions'])}).\n\nRegister using the test registration form if you have not done so.\n\n[[btn:Register for test|#forms/test]]${SIG(P.test)}`, `${ymd(addD(d, -3))}T11:${pad(ri(0, 59))}:00`, { labels: ['assessments', 'course'], cat: 'updates' });
    add(P.test, `Result published: ${t.name} — ${t.score}/${t.max}`, `Hi Demo,\n\nYou scored ${t.score}/${t.max} in "${t.name}" and ranked ${t.rank} of ${t.of}. Question-wise analysis is in the attached report.\n\n${t.score >= 85 ? 'Outstanding performance!' : t.score >= 75 ? 'Solid result — review the cases you missed.' : 'Please book a mentor slot to review the weaker areas.'}${SIG(P.test)}`, `${ymd(addD(d, 2))}T16:${pad(ri(0, 59))}:00`, { labels: ['assessments', 'course'], cat: 'updates', imp: t.score >= 90, attach: [{ name: `Result-${t.id.toUpperCase()}.html`, doc: 'assess' }] });
  });

  /* ---------- Case studies, workshops, coding, mentor feedback ---------- */
  ['Onboarding drop-off at a fintech app', 'Pricing an AI writing assistant', 'Search relevance at a marketplace', 'Churn in a streaming product', 'Designing an AI support agent', 'Growth loop for a fitness app', 'Trust & safety for generative features', 'Monetising an agentic travel planner'].forEach((c, i) => {
    const d = addD(T0, 9 + i * 21);
    add(P.roh, `Case study ${i + 1}: ${c}`, `Hi all,\n\nOur next product case is "${c}". Read the brief (8 pages) and come ready to defend one recommendation in the live session on ${long(addD(d, 2))}.\n\nGuiding questions:\n• Who is the user and what is the job-to-be-done?\n• Which single metric would you move first?\n• What would you deliberately not build?${SIG(P.roh)}`, `${ymd(d)}T12:${pad(ri(0, 59))}:00`, { labels: ['course'] });
  });
  ['Prompt Lab', 'Building a RAG prototype', 'Agents with tools — live build', 'Evals clinic', 'AI product teardown', 'Guardrails & red-teaming'].forEach((w, i) => add(P.lb, `AI Workshop: ${w} — save your seat`, `Hello learners,\n\nJoin our hands-on workshop "${w}" on ${long(addD(T0, 20 + i * 24))}, 4:00–6:00 PM IST. Guest facilitator: ${pick(['Anaya Iyer', 'Dev Malhotra', 'Isha Banerjee'])} (fictional). Laptops required.\n\n${pick(['Seats are limited to 60.', 'A recording will be shared.', 'Bring one real product idea.'])}${SIG(P.lb)}`, `${ymd(addD(T0, 14 + i * 24))}T13:${pad(ri(0, 59))}:00`, { labels: ['course'], cat: 'updates' }));
  for (let i = 0; i < 6; i++) add(P.roh, `Python for PMs — coding session ${i + 1}: ${['variables & lists', 'pandas basics', 'SQL with Python', 'APIs & JSON', 'calling an LLM API', 'building a mini agent'][i]}`, `Hi team,\n\nToday's coding session notebook is attached below in the portal. Run it end-to-end before class and note any errors.\n\n${pick(['Bring your questions on the exercise at the end.', 'We will live-debug the most common error.', 'Optional challenge at the bottom for extra credit.'])}${SIG(P.roh)}`, `${ymd(addD(T0, 5 + i * 28))}T08:${pad(ri(0, 59))}:00`, { labels: ['course'] });
  [['Capstone idea feedback', 'Thanks for sharing your capstone idea. The problem is real but broad. Could you narrow it to one user segment and one measurable outcome?', 'Understood. I will focus on first-time freelancers and aim to reduce invoice-chasing time. Is that narrow enough?', 'Much better. Draft a one-page PRD by Friday and I will review it.', 18],
   ['Feedback on your PRD draft', 'Your PRD has a clear problem statement. The success metrics need baselines, and the non-goals section is missing.', 'Thank you, I have added baselines from a small survey and a non-goals section. Attached to the portal.', 'Good revisions. Next step: define your evaluation plan for the LLM feature.', 14],
   ['Mock interview debrief', 'Great energy in the mock interview. Work on structuring estimation answers and pause before answering.', 'Thanks! I will practise with a timer. Could we do one more session next week?', 'Yes, I have booked Thursday 5 PM for you.', 9]].forEach(([s, a, b, c, off], i) => {
    const base = addD(T0, 40 + i * 45 + off);
    thr(s, [[P.pri, `Hi Demo,\n\n${a}${SIG(P.pri)}`, `${ymd(base)}T11:20:00`], [ME, `Hi Priya,\n\n${b}\n\nThanks,\nDemo`, `${ymd(base)}T14:05:00`], [P.pri, `${c}${SIG(P.pri)}`, `${ymd(addD(base, 1))}T10:10:00`]], { labels: ['course'], imp: 1 });
  });
  [['Midpoint review', 3, 31], ['Capstone review', 6, 20]].forEach(([s, m, d]) => add(P.pri, `Mentor feedback: ${s}`, `Hi Demo,\n\nSummary of our ${s.toLowerCase()}:\n• Strengths: ${pick(NOTES)}\n• Growth area: ${pick(NOTES)}\n• Action: pick one improvement and show it in next week's submission.${SIG(P.pri)}`, dt(2025, m, d, 17, 30), { labels: ['course'] }));
  add(P.lb, 'Congratulations — you have completed the programme!', `Hi Demo,\n\nYou have completed "Product Management with Generative & Agentic AI" (February 1 – July 31, 2025). Your final attendance summary is attached.\n\nThank you for being part of this cohort.${SIG(P.lb)}`, dt(2025, 7, 31, 17, 0), { labels: ['course'], imp: 1, starred: 1, attach: [{ name: 'Attendance-Summary.html', doc: 'attsum' }] });
  add(P.test, 'Your consolidated assessment results are ready', `Hello Demo,\n\nYour consolidated results across all eight tests are attached. Rankings are final.${SIG(P.test)}`, dt(2025, 8, 2, 10, 15), { labels: ['assessments', 'course'], cat: 'updates', attach: [{ name: 'Assessment-Results.html', doc: 'assess' }] });
  add(P.lb, 'Tell us how we did — 2-minute feedback survey', `Hi Demo,\n\nWe'd love your feedback on the programme. It takes two minutes and helps the next cohort.${SIG(P.lb)}`, dt(2025, 8, 12, 9, 0), { labels: ['course'], cat: 'updates' });

  /* ---------- Coding marathon ---------- */
  [['CodeSprint Marathon 2025: registration is open', 3, 3, 'Registrations are open for our 6-week CodeSprint Marathon. Three tracks, weekly rounds, certificate for all finishers.\n\n[[btn:Register now|#forms/marathon]]'], ['You are registered for CodeSprint!', 3, 5, 'Your registration is confirmed. Round 1 opens March 15 at 10:00 AM IST.'], ['Reminder: Round 1 opens tomorrow', 3, 14, 'Round 1 has five problems — two easy, two medium, one hard. Scoring rewards correctness first, speed second.'], ['Round 1 problem set is live', 3, 15, 'The problem set is live. You have 3 hours. Use only the languages listed in the rules page.'], ['Round 1 results & leaderboard', 3, 20, 'You solved 4 of 5 problems and rank 31 of 212 participants. Top 60 advance to Round 2. Participation summary attached.'], ['Round 2 invitation', 4, 2, 'You have qualified for Round 2. Expect graph and SQL problems; a practice set is available in the portal.'], ['Marathon tips: how finalists debug fast', 4, 9, 'Read the constraints first, write a brute force baseline, then optimise. Seven more tips inside.'], ['Round 2 results', 4, 20, 'Round 2 is complete. You rank 18 of 60 and have qualified for the Final.'], ['Final round: logistics & rules', 4, 27, 'The Final takes place on May 3, 10 AM–2 PM IST. Keep a stable connection and a second device ready.'], ['Thank you for participating — certificate attached', 5, 4, 'The Final is over. You placed 9th of 20 finalists. Your participation record is attached. Congratulations!']].forEach(([s, m, d, b], i) => add(P.code, s, `Hi Demo,\n\n${b}${SIG(P.code)}`, dt(2025, m, d, 10 + (i % 5), ri(0, 59)), { labels: ['codingmarathon'], cat: 'updates', attach: [4, 9].includes(i) ? [{ name: 'CodeSprint-Participation.html', doc: 'marathon' }] : [] }));

  /* ---------- Admissions (fictional EVIT, Guwahati) ---------- */
  const REF = 'EVIT-2025-48213', UNI = 'Eastern Valley Institute of Technology, Guwahati';
  const A = (s, b, d, o = {}) => add(P.adm, s, b + SIG(P.adm), d, { labels: ['admissions'], imp: 1, ...o });
  A('Application received — ' + REF, `Dear Demo Student,\n\nWe have received your application for further studies. Reference number: ${REF}. You will hear from us after the preliminary review.`, dt(2025, 9, 8, 10, 30));
  A('You have been shortlisted — choose your university', `Dear Demo Student,\n\nYou have been shortlisted at multiple partner institutes. Please submit your university selection.\n\n[[btn:Open selection form|#forms/university]]`, dt(2025, 10, 14, 9, 40));
  A('University selection received — ' + UNI, `Dear Demo Student,\n\nWe have recorded your university selection: ${UNI}.\nApplication reference: ${REF}.\n\nNo further action is needed at this stage.`, dt(2025, 10, 20, 16, 6), { x: { needs: 'university' }, attach: [{ name: 'University-Selection.html', doc: 'univ' }] });
  A('Action required: confirm your joining date by 11:59 PM today', `Dear Demo Student,\n\nPlease confirm your joining date for ${UNI}.\nApplication reference: ${REF}\n\nOptions:\n• December 12, 2025\n• December 18, 2025\n• January 3, 2026\n\nResponse deadline: November 25, 2025, 11:59 PM. Responses after the deadline cannot be accepted.\n\n[[btn:Open joining-date form|#forms/joining]]`, dt(2025, 11, 25, 9, 0), { starred: 1 });
  A('Joining date confirmation received — January 3, 2026', `Dear Demo Student,\n\nThank you. We have received your response.\n\nSelected joining date: January 3, 2026\nUniversity: ${UNI}\nReference: ${REF}\nReceived: November 25, 2025, 11:35 AM\n\nYour confirmation is attached.`, dt(2025, 11, 25, 11, 36), { x: { needs: 'joining' }, starred: 1, attach: [{ name: 'Joining-Date-Confirmation.html', doc: 'joining' }] });
  A('Enrollment processing has begun', `Dear Demo Student,\n\nYour enrollment processing has started. Next you will receive instructions for document verification. Estimated completion: 10 working days.`, dt(2025, 11, 26, 10, 0), { x: { needs: 'joining' }, attach: [{ name: 'Application-Processing-Status.html', doc: 'appproc' }] });
  A('Document verification: what to submit', `Dear Demo Student,\n\nPlease submit the following (fictional) documents:\n1. Identity proof\n2. Class 12 marksheet\n3. Course completion letter\n4. Passport-size photograph\n\n[[btn:Open document verification form|#forms/docs]]`, dt(2025, 12, 2, 11, 15));
  A('Documents received and verified', `Dear Demo Student,\n\nAll four documents have been received and marked as verified in our system.`, dt(2025, 12, 9, 15, 45));
  A('Enrollment instructions for January 3 batch', `Dear Demo Student,\n\nEnrollment steps: activate your campus account, review the fee schedule, and complete the hostel preference form. Your enrollment checklist is attached.`, dt(2025, 12, 15, 10, 20), { attach: [{ name: 'Enrollment-Checklist.html', doc: 'checklist' }] });
  A('Joining preparation checklist & campus arrival guide', `Dear Demo Student,\n\nYou are almost there! Arrival desk opens at 8:30 AM on January 3. Carry printed copies of your documents and your reference number.`, dt(2025, 12, 22, 9, 30));
  [['Welcome to campus — January 3 orientation', 2026, 1, 3], ['Orientation week schedule', 2026, 1, 5], ['Semester 1 timetable published', 2026, 2, 10], ['Mid-semester assessment notice', 2026, 4, 20], ['Semester 1 results published', 2026, 6, 15], ['Semester 2 registration opens', 2026, 7, 20], ['Fee instalment reminder', 2026, 9, 14], ['End-semester examination schedule', 2026, 11, 12]].forEach(([s, y, m, d]) => A(s, `Dear Demo Student,\n\n${pick(['Please review the details on the student portal.', 'This is an informational notice for your batch.', 'Kindly acknowledge by replying to this email if you have questions.'])} Reference: ${REF}.`, dt(y, m, d, ri(9, 16), ri(0, 59)), { imp: 0 }));

  /* ---------- Promotions, social, receipts, spam, announcements ---------- */
  const BR = [['BrightKart', 'deals@brightkart.example', 'headphones'], ['StreamNest', 'hello@streamnest.example', 'annual plan'], ['FitPulse', 'offers@fitpulse.example', 'running shoes'], ['Bookwise', 'news@bookwise.example', 'bestsellers'], ['TravelNest', 'promo@travelnest.example', 'weekend getaways'], ['CloudDock', 'team@clouddock.example', 'storage upgrade']];
  for (let i = 0; i < 18; i++) {
    const [bn, be, it] = BR[i % 6], f = { n: bn, e: be };
    add(f, pick([`${ri(10, 60)}% off ${it} — this weekend only`, `Your cart misses you 🛒`, `New arrivals: ${it}`, `Last chance: ${it} sale ends tonight`]), `Hi Demo,\n\n${pick(['Treat yourself this season.', 'We picked these just for you.', 'Don\'t miss our biggest sale of the quarter.'])} Shop ${it} now and get free delivery above ₹${ri(5, 20) * 100}.\n\n${pick(['Offer valid till midnight.', 'Use code SAVE' + ri(10, 99) + ' at checkout.', 'T&Cs apply.'])}\n\n— The ${bn} team\nUnsubscribe anytime.`, `${ymd(addD(new Date(2025, 0, 15), i * 37 + ri(0, 5)))}T${pad(ri(7, 21))}:${pad(ri(0, 59))}:00`, { cat: 'promotions' });
  }
  for (let i = 0; i < 10; i++) {
    const nm = pick(['Aditi', 'Rahul', 'Meera', 'Vikram', 'Sana']);
    add({ n: 'Connectly', e: 'notify@connectly.example' }, pick([`${nm} commented on your post`, `You have ${ri(2, 6)} new connection requests`, `${nm} endorsed you for SQL`, 'Your weekly network digest', `${nm} and 3 others viewed your profile`]), `Hi Demo,\n\n${pick(['See what you missed on Connectly.', 'Your network is growing.', 'Tap to reply and keep the conversation going.'])}\n\n— Connectly (fictional)`, `${ymd(addD(new Date(2025, 0, 22), i * 61 + ri(0, 9)))}T${pad(ri(8, 22))}:${pad(ri(0, 59))}:00`, { cat: 'social' });
  }
  [['CloudDock', '₹ 199', 3, 12], ['QuickRide', '₹ 342', 5, 8], ['Bookwise', '₹ 1,150', 6, 24], ['StreamNest', '₹ 499', 9, 3], ['CloudDock', '₹ 199', 3, 12], ['QuickRide', '₹ 276', 11, 19], ['FitPulse', '₹ 3,299', 2, 7], ['Bookwise', '₹ 640', 8, 15]].forEach(([v, amt, m, d], i) => add({ n: v + ' Billing', e: `billing@${v.toLowerCase()}.example` }, `Your receipt from ${v} — ${amt}`, `Hi Demo,\n\nThanks for your payment of ${amt}. Your receipt is attached.\n\nOrder ref: ${v.slice(0, 2).toUpperCase()}-${ri(10000, 99999)}`, dt(i < 5 ? 2025 : 2026, m, d, ri(8, 20), ri(0, 59)), { cat: 'updates', attach: [{ name: `Receipt-${v}-${i + 1}.html`, doc: 'receipt', arg: `${v}|${amt}` }] }));
  ['You have won ₹50,00,000!!! Claim now', 'URGENT: verify your account within 24 hours', 'Cheap meds, no prescription', 'Free gift card waiting for you', 'Work from home and earn $$$ daily', 'Your parcel is on hold — pay customs fee', 'Exclusive crypto doubling offer', 'Final notice: lottery winner', 'Hot singles near you', 'Increase your followers instantly'].forEach((s, i) => add({ n: pick(['Prize Desk', 'Account Security', 'Lucky Draw', 'Easy Cash']), e: `win${i}@spam-sender.example` }, s, 'Dear friend,\n\nCongratulations!! Click the link below immediately to claim your reward. This offer expires soon.\n\n[link removed]', `${ymd(addD(new Date(2025, 1, 9), i * 66 + ri(0, 9)))}T${pad(ri(0, 23))}:${pad(ri(0, 59))}:00`, { folder: 'spam', cat: 'promotions' }));
  [['Holiday notice: sessions off on Friday', 3, 13], ['Scheduled maintenance of the learner portal', 4, 5], ['Community meetup: PMs in AI, Pune', 5, 17], ['New: recorded sessions library', 2, 14], ['Updated code of conduct', 6, 2], ['Alumni network is now open', 8, 20]].forEach(([s, m, d]) => add(P.lb, s, `Dear learners,\n\n${pick(['Please read the notice carefully.', 'This applies to all current cohorts.', 'Details are available on the portal.'])} Contact the help desk for questions.${SIG(P.lb)}`, dt(2025, m, d, ri(9, 17), ri(0, 59)), { labels: ['course'], cat: 'updates' }));

  /* ---------- Personal & work ---------- */
  thr('Happy New Year! 🎉', [[P.maya, "Happy New Year, Demo! Mom wants to know if you're coming home before the programme starts. Also — did you finally decide on the course?", dt(2025, 1, 1, 8, 40)], [ME, 'Happy New Year! Yes, I enrolled — it starts Feb 1. I will come home the weekend of Jan 18.', dt(2025, 1, 1, 10, 5)], [P.maya, 'Perfect. I will tell Mom. Bring the board games!', dt(2025, 1, 2, 9, 12)]], { labels: ['personal'], starred: 1 });
  thr('Pune trip in April', [[P.dad, 'We are planning to visit Pune on April 19. Could you book a table somewhere near your place? Mom would like something vegetarian.', dt(2025, 4, 3, 19, 20)], [ME, 'Sure! There is a good place near FC Road. I will book for 1 PM on the 19th.', dt(2025, 4, 3, 21, 5)], [P.dad, 'Great. We will take the morning train.', dt(2025, 4, 4, 7, 45)]], { labels: ['personal'] });
  add(P.kab, 'Photos from Alibaug 📸', 'Hey! Finally sorting the photos from the trip. Sharing the album link and the best 12 shots. The sunset ones came out amazing.\n\n— Kabir', dt(2025, 8, 18, 22, 10), { labels: ['personal'], attach: [{ name: 'Alibaug-Trip-Album.html', doc: 'generic', arg: 'Alibaug Trip Album' }] });
  thr('Dinner this weekend?', [[P.maya, 'Are you free on Saturday evening? A few of us are trying the new ramen place. Let me know by Thursday!', dt(2025, 9, 11, 12, 30)], [ME, 'Saturday works. Can we do 8 PM? I have a study session until 6.', dt(2025, 9, 11, 13, 2)]], { labels: ['personal'] });
  thr('Reunion plans — Dec 20?', [[P.kab, 'Batch reunion is on! Proposing December 20 at the old canteen. Can you confirm?', dt(2026, 11, 24, 18, 5)], [P.kab, 'Also, should we invite the juniors? Let me know what you think.', dt(2026, 11, 28, 9, 40)]], { labels: ['personal'] });
  thr('Dashboard review — Orbit Labs', [[P.shr, 'Hi Demo, thanks for the first draft of the retention dashboard. Could you add a cohort heatmap and split by acquisition channel?', dt(2025, 3, 4, 11, 0)], [ME, 'Absolutely. I will add both and share an updated version by Thursday.', dt(2025, 3, 4, 12, 15)], [P.shr, 'Great, thank you. Also please document the metric definitions.', dt(2025, 3, 5, 9, 30)]], { labels: ['work'] });
  add(P.shr, 'Invoice #ORB-117 received', 'Hi Demo,\n\nWe received your invoice #ORB-117 and it has been forwarded to accounts. Payment is processed within 15 days.\n\nThanks, Shreya', dt(2025, 6, 9, 15, 20), { labels: ['work'] });
  thr('Intern project kickoff: churn analysis', [[P.shr, 'Welcome aboard! The kickoff for the churn analysis is Monday 10 AM. Please read the data dictionary beforehand.', dt(2025, 10, 3, 16, 45)], [ME, 'Thanks Shreya, I have reviewed the dictionary and prepared three hypotheses.', dt(2025, 10, 4, 10, 10)]], { labels: ['work'] });
  add(P.shr, 'Sprint planning notes — Feb', 'Notes from today: (1) finish churn model validation, (2) ship cohort dashboard v2, (3) document SQL views. Owners are listed in the planning doc.', dt(2026, 2, 9, 17, 0), { labels: ['work'] });
  add(P.shr, 'Quarterly metrics review — slides', 'Sharing slides for the quarterly review. Please add your retention insights to slide 7 before Friday.', dt(2026, 8, 26, 10, 30), { labels: ['work'], cat: 'primary' });
  thr('Data request: retention cohorts', [[P.shr, 'Could you pull weekly retention by cohort for the last 12 months? Need it for the board pack.', dt(2026, 11, 26, 11, 15)], [P.shr, 'Adding: please exclude test accounts. Thanks!', dt(2026, 11, 27, 9, 5)]], { labels: ['work'] });
  add(P.maya, 'Happy birthday in advance!', 'Hey, just a reminder — Mom\'s birthday is next Sunday. Shall we chip in for the gift together?', dt(2025, 1, 1, 0, 30), { labels: ['personal'] });

  E.sort((a, b) => new Date(a.date) - new Date(b.date));
  E.forEach(m => { if (/Congratulations/.test(m.subject) && m.from === P.lb) m.starred = true; });
  E.filter(m => m.folder === 'inbox' && !m.mine).slice(-14).forEach(m => { m.unread = true; });
  E.filter(m => m.folder === 'inbox' && !m.mine).slice(0, -14).forEach(m => { if (rnd() < 0.03) m.unread = true; });
  E.filter(m => m.folder === 'spam').forEach(m => { m.unread = true; });

  window.DATA = {
    ME, P, emails: E, att: ATT, tests: TESTS, asg: ASG, ref: REF, TOPICS,
    UNIS: [UNI, 'Lakeshore Technical University, Pune', 'Harborview Institute of Science, Chennai', 'Cedar Ridge University, Bengaluru'],
    JOIN: ['2025-12-12', '2025-12-18', '2026-01-03'],
    deadline: '2025-11-25T23:59:00', sim: '2026-11-30T12:00:00',
    forms: [
      { form: 'university', date: dt(2025, 10, 20, 16, 5), seeded: true, data: { university: UNI, ref: REF, confirm: true } },
      { form: 'joining', date: dt(2025, 11, 25, 11, 35), seeded: true, data: { university: UNI, ref: REF, choice: '2026-01-03', confirm: true } }
    ]
  };
})();
