export const meetings = [
  { id:1, title:'Q3 Strategy Review', client:'Acme Corp', time:'10:00 AM', date:'Today', duration:'60 min', attendees:['Sarah K.','James T.','You'], platform:'Google Meet', status:'upcoming' },
  { id:2, title:'Product Roadmap', client:'Nexus Solutions', time:'2:00 PM', date:'Today', duration:'45 min', attendees:['Priya M.','You'], platform:'Zoom', status:'upcoming' },
  { id:3, title:'Client Onboarding', client:'BlueSky Inc', time:'11:00 AM', date:'Tomorrow', duration:'90 min', attendees:['Rahul D.','Amy L.','You'], platform:'Teams', status:'upcoming' },
  { id:4, title:'Sales Pipeline Review', client:'Internal', time:'9:00 AM', date:'Dec 20', duration:'30 min', attendees:['Team'], platform:'Google Meet', status:'upcoming' },
  { id:5, title:'Contract Negotiation', client:'Orion Ltd', time:'3:30 PM', date:'Dec 21', duration:'60 min', attendees:['Lena B.','You'], platform:'Zoom', status:'upcoming' },
];

export const clients = [
  { id:1, name:'Acme Corp', contact:'Sarah Kim', email:'sarah@acme.com', industry:'Technology', score:88, risk:'Low', revenue:'$48,000', lastContact:'2 days ago', trend:[70,75,80,82,85,88], engagement:[60,72,68,80,85,90], status:'Active', meetings:12, contracts:3 },
  { id:2, name:'Nexus Solutions', contact:'Priya Mehta', email:'priya@nexus.io', industry:'Finance', score:72, risk:'Medium', revenue:'$32,000', lastContact:'5 days ago', trend:[80,78,75,72,70,72], engagement:[85,80,75,70,68,72], status:'Active', meetings:8, contracts:2 },
  { id:3, name:'BlueSky Inc', contact:'Rahul Dev', email:'rahul@bluesky.com', industry:'Healthcare', score:91, risk:'Low', revenue:'$65,000', lastContact:'Today', trend:[85,87,88,89,90,91], engagement:[88,90,92,91,93,95], status:'Active', meetings:15, contracts:4 },
  { id:4, name:'Orion Ltd', contact:'Lena Bauer', email:'lena@orion.de', industry:'Manufacturing', score:38, risk:'High', revenue:'$18,000', lastContact:'12 days ago', trend:[65,60,55,48,42,38], engagement:[50,45,40,35,30,28], status:'At Risk', meetings:4, contracts:1 },
  { id:5, name:'Zenith Digital', contact:'Marcus White', email:'marcus@zenith.co', industry:'Media', score:55, risk:'Medium', revenue:'$27,000', lastContact:'8 days ago', trend:[70,68,65,60,57,55], engagement:[65,62,60,58,55,52], status:'Watch', meetings:6, contracts:2 },
  { id:6, name:'Vertex Systems', contact:'Anika Patel', email:'anika@vertex.io', industry:'SaaS', score:96, risk:'Low', revenue:'$82,000', lastContact:'Yesterday', trend:[88,90,92,93,95,96], engagement:[90,92,94,95,96,98], status:'Active', meetings:20, contracts:5 },
];

export const deals = [
  { id:1, title:'Enterprise License', company:'Acme Corp', value:'$48,000', stage:'Won', owner:'You', date:'Dec 10', email:'sarah@acme.com' },
  { id:2, title:'SaaS Platform', company:'TechNova', value:'$24,000', stage:'Proposal', owner:'James T.', date:'Dec 15', email:'j.t@technova.com' },
  { id:3, title:'Consulting Retainer', company:'BlueSky Inc', value:'$65,000', stage:'Qualified', owner:'You', date:'Dec 8', email:'rahul@bluesky.com' },
  { id:4, title:'Data Analytics Suite', company:'Finedge', value:'$36,000', stage:'Lead', owner:'Priya M.', date:'Dec 18', email:'info@finedge.com' },
  { id:5, title:'AI Integration', company:'Orion Ltd', value:'$18,000', stage:'Lost', owner:'You', date:'Nov 30', email:'lena@orion.de' },
  { id:6, title:'Security Audit', company:'SecureNet', value:'$12,000', stage:'Proposal', owner:'James T.', date:'Dec 12', email:'admin@securenet.com' },
  { id:7, title:'Cloud Migration', company:'Vertex Systems', value:'$82,000', stage:'Won', owner:'You', date:'Dec 5', email:'anika@vertex.io' },
  { id:8, title:'Dev Outsourcing', company:'BuildCraft', value:'$29,000', stage:'Qualified', owner:'Priya M.', date:'Dec 16', email:'ops@buildcraft.co' },
];

export const contracts = [
  { id:1, name:'Service Agreement v2.pdf', client:'Acme Corp', date:'Dec 18', risk:68, riskLevel:'High', size:'2.4 MB', clauses:['Unlimited liability in Clause 8.3 — no cap on damages','IP ownership ambiguity in Clause 12.1 — pre-existing tools included','Payment terms 90 days — standard is 30-45 days'], suggestions:['Cap liability at 12-month fee value','Carve out pre-existing IP explicitly','Negotiate to 45-day payment terms'] },
  { id:2, name:'Retainer Contract — Orion.pdf', client:'Orion Ltd', date:'Dec 15', risk:52, riskLevel:'Medium', size:'1.8 MB', clauses:['Auto-renewal with 90-day notice in Clause 5.2','Exclusivity clause limits other engagements'], suggestions:['Set calendar reminder 100 days before renewal','Remove or limit exclusivity scope'] },
  { id:3, name:'NDA — BlueSky Inc.pdf', client:'BlueSky Inc', date:'Dec 10', risk:24, riskLevel:'Low', size:'0.9 MB', clauses:['Standard mutual NDA — well balanced','Minor: jurisdiction specified as Delaware'], suggestions:['Add mutual clause on breach remedies'] },
  { id:4, name:'MSA — Vertex Systems.pdf', client:'Vertex Systems', date:'Dec 5', risk:18, riskLevel:'Low', size:'3.1 MB', clauses:['Clean MSA with standard liability caps','Clear IP ownership language'], suggestions:['Consider adding a force majeure clause'] },
  { id:5, name:'SOW — Nexus v3.pdf', client:'Nexus Solutions', date:'Nov 28', risk:81, riskLevel:'High', size:'2.7 MB', clauses:['Unlimited revisions clause in Clause 4','Client can terminate without cause — 3 days notice','No payment protection on early termination'], suggestions:['Cap revisions at 3 rounds','Extend termination notice to 30 days','Add kill fee of 50% on early termination'] },
];

export const emails = [
  { id:1, from:'Sarah Kim', email:'sarah@acme.com', subject:'Re: Q3 Strategy Deliverables', preview:'Hi, wanted to follow up on the action items from yesterday\'s meeting. Can we confirm...', time:'10:23 AM', read:false, avatar:'SK', label:'client' },
  { id:2, from:'Rahul Dev', email:'rahul@bluesky.com', subject:'Onboarding Materials Ready', preview:'The documents are ready for review. Please find attached the onboarding checklist and...', time:'9:41 AM', read:false, avatar:'RD', label:'client' },
  { id:3, from:'Stripe', email:'noreply@stripe.com', subject:'Payment received — $4,200', preview:'Your payment of $4,200.00 has been successfully processed. Receipt ID: ch_3OE...', time:'8:15 AM', read:true, avatar:'ST', label:'billing' },
  { id:4, from:'Marcus White', email:'marcus@zenith.co', subject:'Urgent: Contract Review Needed', preview:'We need to finalize the contract terms before end of week. Some clauses need clarification...', time:'Yesterday', read:true, avatar:'MW', label:'urgent' },
  { id:5, from:'Priya Mehta', email:'priya@nexus.io', subject:'Meeting Rescheduled to 2pm', preview:'Just a heads up — the roadmap session has been moved to 2pm. Can you confirm availability?', time:'Yesterday', read:true, avatar:'PM', label:'internal' },
  { id:6, from:'Lena Bauer', email:'lena@orion.de', subject:'Payment Delay Notice', preview:'We are experiencing some delays with our accounts payable team. The invoice will be settled...', time:'Dec 16', read:true, avatar:'LB', label:'billing' },
  { id:7, from:'Anika Patel', email:'anika@vertex.io', subject:'Project Milestone Approved ✓', preview:'Great news! The board has approved the project milestone and we can proceed to Phase 2...', time:'Dec 15', read:true, avatar:'AP', label:'client' },
];

export const tasks = [
  { id:1, title:'Send Q3 proposal to Acme Corp', due:'Today', priority:'High', done:false, client:'Acme Corp' },
  { id:2, title:'Review NDA — BlueSky Inc', due:'Today', priority:'High', done:false, client:'BlueSky Inc' },
  { id:3, title:'Follow up with Orion Ltd re: payment', due:'Today', priority:'Medium', done:true, client:'Orion Ltd' },
  { id:4, title:'Prepare onboarding deck for Nexus', due:'Tomorrow', priority:'Medium', done:false, client:'Nexus Solutions' },
  { id:5, title:'Update CRM with call notes', due:'Tomorrow', priority:'Low', done:false, client:'Internal' },
  { id:6, title:'Send invoice — Vertex Systems', due:'Dec 20', priority:'High', done:false, client:'Vertex Systems' },
];

export const analyticsData = {
  tasksCompleted: [
    { week:'Nov W1', count:12 }, { week:'Nov W2', count:18 }, { week:'Nov W3', count:15 },
    { week:'Nov W4', count:22 }, { week:'Dec W1', count:28 }, { week:'Dec W2', count:24 },
    { week:'Dec W3', count:31 },
  ],
  clientRisk: [
    { month:'Jul', high:3, medium:4, low:8 }, { month:'Aug', high:2, medium:5, low:9 },
    { month:'Sep', high:4, medium:3, low:7 }, { month:'Oct', high:3, medium:4, low:8 },
    { month:'Nov', high:2, medium:3, low:10 }, { month:'Dec', high:1, medium:2, low:9 },
  ],
  pipeline: [
    { month:'Jul', value:120000 }, { month:'Aug', value:145000 }, { month:'Sep', value:132000 },
    { month:'Oct', value:168000 }, { month:'Nov', value:190000 }, { month:'Dec', value:215000 },
  ],
};

export const activityFeed = [
  { id:1, type:'meeting', icon:'📅', text:'Meeting processed — Q3 Strategy Review', sub:'7 tasks extracted, email sent to Acme Corp', time:'2 min ago', color:'indigo' },
  { id:2, type:'alert', icon:'⚠️', text:'Orion Ltd health score dropped to 38/100', sub:'Invoice 12 days overdue. Recommend contact.', time:'14 min ago', color:'red' },
  { id:3, type:'contract', icon:'📄', text:'Contract risk flagged — Service Agreement v2', sub:'3 high-risk clauses detected', time:'1 hr ago', color:'amber' },
  { id:4, type:'deal', icon:'💰', text:'Deal closed — Vertex Systems $82,000', sub:'CRM updated, invoice generated', time:'3 hrs ago', color:'green' },
  { id:5, type:'email', icon:'✉️', text:'Email received from Marcus White (Zenith)', sub:'"Urgent: Contract Review Needed"', time:'Yesterday', color:'blue' },
  { id:6, type:'task', icon:'✅', text:'5 tasks completed — Sprint Planning session', sub:'All delivered to Jira', time:'Yesterday', color:'emerald' },
];
