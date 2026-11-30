// General Information lessons: the 1987 Philippine Constitution, public accountability (RA 6713),
// taxation and the national economy. See numerical.js for the block format.
// Article/section references are to the 1987 Constitution unless stated otherwise.

export default [
  {
    id: 'constitution-basics',
    title: 'The 1987 Constitution: Basics & Principles',
    icon: 'ScrollText',
    minutes: 8,
    summary: 'The Preamble, the kind of state we are, the inherent powers, and how the Constitution is amended.',
    practice: ['constitution'],
    parts: [
      {
        h: 'The big picture',
        b: [
          `The **1987 Constitution** is the supreme law of the Philippines. It was ratified in a plebiscite on February 2, 1987 and has **18 Articles**.
• The introductory part is the **Preamble**. It states who made the Constitution ("We, the sovereign Filipino people") and its goals.
• The Philippines is a **democratic and republican State**. Sovereignty resides in the people, and all government authority comes from them. (Art. II, Sec. 1)`,
          { table: [['Remember', 'Where'], ['The Filipino **family** is the foundation of the nation', 'Art. XV, Sec. 1'], ['The national language is **Filipino**', 'Art. XIV, Sec. 6'], ['Civilian authority is supreme over the military', 'Art. II, Sec. 3'], ['Separation of Church and State is inviolable', 'Art. II, Sec. 6'], ['Public office is a public trust', 'Art. XI, Sec. 1']] },
          { trap: `• "Democratic" and "republican" are BOTH correct. If the choices include "both a and b", that's the answer.
• The national language is **Filipino**, not "Pilipino" and not "Tagalog".` },
          { check: { q: 'What do you call the introductory part of the Constitution?', c: ['Preface', 'Preamble', 'Bill of Rights', 'Amendments'], a: 1, why: 'The Preamble opens the Constitution: "We, the sovereign Filipino people…"' } },
          { check: { q: 'What does the State recognize as the foundation of the nation?', c: ['the barangay', 'the family', 'the community', 'the municipality'], a: 1, why: 'Art. XV, Sec. 1: "The State recognizes the Filipino family as the foundation of the nation."' } },
        ],
      },
      {
        h: 'The three inherent powers of the State',
        b: [
          `Every State has these powers even if no law grants them:`,
          { table: [['Power', 'What it does', 'Example'], ['**Police power**', 'Regulates liberty and property to promote public welfare', 'Curfews, traffic rules, zoning'], ['**Eminent domain**', 'Takes private property for public use, with **just compensation**', 'Acquiring land to build a road'], ['**Taxation**', 'Raises revenue to support the government', 'Income tax, VAT']] },
          { tip: `**Eminent domain** always has two conditions: **public use** and **just compensation** (Art. III, Sec. 9). If a question mentions "payment" or "compensation" for taking property, it's eminent domain.` },
          { check: { q: 'What is the power of the State to take private property for public use upon payment of just compensation?', c: ['Police power', 'Right of confiscation', 'Eminent domain', 'Sequestration'], a: 2, why: 'Taking property + just compensation = eminent domain.' } },
        ],
      },
      {
        h: 'Changing the Constitution (Art. XVII)',
        b: [
          `An **amendment** changes specific parts; a **revision** changes the document broadly. Both must be **proposed** and then **ratified**.`,
          { table: [['Who may propose', 'How'], ['Congress (as a constituent assembly)', 'Vote of **three-fourths** of all its Members'], ['A Constitutional Convention', 'Called by Congress'], ['The people (people\'s initiative)', 'Petition of at least **12%** of all registered voters, with at least **3%** in every legislative district (amendments only)']] },
          `Any amendment or revision becomes valid only when **ratified by a majority of votes in a plebiscite**.`,
          { trap: `The choice says Congress **OR** a Constitutional Convention, not "and". Either one can propose. The Judiciary can never propose amendments.` },
          { check: { q: 'Who may propose an amendment to, or revision of, the Constitution?', c: ['Congress and the Judiciary', 'Congress or a Constitutional Convention', 'The President alone', 'The Supreme Court or a Constitutional Convention'], a: 1, why: 'Art. XVII: Congress (by ¾ vote) or a Constitutional Convention may propose. The people may also propose amendments by initiative.' } },
        ],
      },
    ],
  },

  {
    id: 'bill-of-rights',
    title: 'Bill of Rights, Citizenship & Suffrage',
    icon: 'ShieldCheck',
    minutes: 9,
    summary: 'Your rights under Article III, who is a Filipino citizen, and who may vote.',
    practice: ['constitution'],
    parts: [
      {
        h: 'Key rights in Article III',
        b: [
          { table: [['Section', 'Right'], ['1', 'No one shall be deprived of life, liberty or property without **due process**; **equal protection** of the laws'], ['2', 'Against unreasonable searches and seizures. A warrant is issued only on **probable cause personally determined by a judge**'], ['3', 'Privacy of communication and correspondence'], ['4', 'Freedom of speech, expression, the press, and peaceful assembly'], ['5', 'Freedom of religion'], ['9', 'Private property shall not be taken for public use without **just compensation**'], ['12', 'A person under investigation has the right to remain silent and to have competent, independent counsel'], ['20', '**No imprisonment for debt** or non-payment of a poll tax'], ['21', 'No **double jeopardy** (tried twice for the same offense)'], ['22', 'No **ex post facto** law or bill of attainder']] },
          { tip: `Warrants of arrest and search warrants come only from a **judge**. Not the President, not a senator, not the police.` },
          { check: { q: 'Who may issue a warrant of arrest or a search warrant?', c: ['the President', 'a senator', 'a judge', 'the Chief of Police'], a: 2, why: 'Art. III, Sec. 2: probable cause must be personally determined by the judge.' } },
          { check: { q: 'Juan cannot pay his personal loan. Under the Bill of Rights, he…', c: ['may be jailed until he pays', 'cannot be imprisoned for the debt', 'loses his right to vote', 'may be deported'], a: 1, why: 'Art. III, Sec. 20: no person shall be imprisoned for debt. (The creditor can still sue to collect.)' } },
        ],
      },
      {
        h: 'Citizenship (Art. IV)',
        b: [
          `**Citizens of the Philippines** are:
1. Those who were citizens when the 1987 Constitution was adopted
2. Those whose **father or mother** is a Filipino citizen
3. Those born before January 17, 1973 of Filipino mothers, who elect Philippine citizenship upon reaching the age of majority
4. Those **naturalized** in accordance with law`,
          `**Natural-born** citizens are citizens from birth without having to do anything to acquire or perfect their citizenship. Many top positions (President, senators, justices) require natural-born citizenship.`,
          { trap: `A foreigner becomes a Filipino through **naturalization**. "Extradition" is something else: surrendering a person to another country to face trial.` },
          { check: { q: 'A foreigner may acquire Filipino citizenship through…', c: ['extradition', 'naturalization', 'a visa application', 'marriage alone'], a: 1, why: 'Art. IV, Sec. 1(4): citizens include those naturalized in accordance with law.' } },
        ],
      },
      {
        h: 'Suffrage (Art. V)',
        b: [
          `**Suffrage** is the right to vote. It may be exercised by Filipino citizens who are:
• at least **18 years old**
• residents of the Philippines for at least **1 year**, and of the place where they will vote for at least **6 months**, immediately before the election
No literacy, property or other substantive requirement may be imposed.`,
          { table: [['Term', 'Meaning'], ['Suffrage', 'The right to vote'], ['Plebiscite', 'A vote of the people to approve or reject a constitutional change or a change in local boundaries'], ['Referendum', 'A vote of the people to approve or reject a law'], ['Initiative', 'The people directly proposing laws or amendments']] },
          { check: { q: 'The right to vote is also known as…', c: ['plebiscite', 'suffrage', 'naturalization', 'democracy'], a: 1, why: 'Suffrage = the right to vote (Art. V). A plebiscite is one kind of vote, not the right itself.' } },
        ],
      },
    ],
  },

  {
    id: 'three-branches',
    title: 'The Three Branches of Government',
    icon: 'Landmark',
    minutes: 12,
    summary: 'Congress, the President and the Judiciary: qualifications, terms and powers in one place.',
    practice: ['constitution'],
    parts: [
      {
        h: 'Legislative: Congress (Art. VI)',
        b: [
          `Legislative power is vested in **Congress**, which has two houses: the **Senate** and the **House of Representatives**.`,
          { table: [['', 'Senate', 'House of Representatives'], ['Members', '**24** senators, elected at large (nationwide)', 'Not more than 250 (unless a law sets more), elected by **legislative district** and by **party list**'], ['Minimum age', '**35** on election day', '**25** on election day'], ['Residency', 'Philippines, at least 2 years', 'Their district, at least 1 year'], ['Term', '**6 years**, max 2 consecutive terms', '**3 years**, max 3 consecutive terms'], ['Also required', 'Natural-born, able to read and write, registered voter', 'Natural-born, able to read and write, registered voter']] },
          `Bills that must **originate exclusively in the House**: appropriation, revenue or tariff bills, bills increasing the public debt, bills of local application, and private bills. (Art. VI, Sec. 24)`,
          { tip: `Memory hook for ages: **25 → House, 35 → Senate, 40 → President / Justices.**` },
          { check: { q: 'What is the minimum age of a Senator?', c: ['25', '30', '35', '40'], a: 2, why: 'Art. VI, Sec. 3: at least 35 years old on the day of the election.' } },
          { check: { q: 'Which of these bills does NOT have to originate in the House of Representatives?', c: ['Appropriation bills', 'Revenue or tariff bills', 'Private bills', 'A bill granting amnesty'], a: 3, why: 'Only appropriation, revenue/tariff, public-debt, local-application and private bills must start in the House.' } },
        ],
      },
      {
        h: 'Executive: the President (Art. VII)',
        b: [
          { table: [['', 'President', 'Vice-President'], ['Citizenship', 'Natural-born', 'Natural-born'], ['Minimum age', '**40** on election day', '**40** on election day'], ['Residency', 'Philippines, at least **10 years** immediately before the election', 'Same'], ['Term', '**6 years**, NO re-election', '6 years, max 2 consecutive terms'], ['Also required', 'Registered voter, able to read and write', 'Same']] },
          `**Succession** if the President dies, is permanently disabled, removed or resigns:
President → **Vice-President** → **Senate President** → **Speaker of the House**`,
          { trap: `The Chief Justice is NOT in the line of succession.
Living abroad for the last 5 years breaks the **10-year residency** rule, so that person can't run for President.` },
          { check: { q: 'Which of the following would disqualify a person from running for President?', c: ['Being 60 years old on election day', 'Having lived abroad for the five years before the election', 'Being a registered voter', 'Having been a senator'], a: 1, why: 'Art. VII, Sec. 2 requires residence in the Philippines for at least 10 years immediately before the election.' } },
          { check: { q: 'If both the President and Vice-President can no longer serve, who acts as President?', c: ['The Chief Justice', 'The Senate President', 'The Speaker of the House', 'The Executive Secretary'], a: 1, why: 'Art. VII, Sec. 8: the Senate President, then the Speaker of the House.' } },
        ],
      },
      {
        h: 'Judicial: the Supreme Court (Art. VIII)',
        b: [
          `Judicial power is vested in **one Supreme Court** and the lower courts created by law.`,
          { table: [['Item', 'Rule'], ['Composition', 'A **Chief Justice** and **14 Associate Justices** (15 in all)'], ['Qualifications', 'Natural-born, at least **40** years old, and for **15 years or more** a judge of a lower court or engaged in the practice of law'], ['Appointment', 'By the President, from a list of at least 3 nominees prepared by the **Judicial and Bar Council**'], ['Term', 'Until age **70** or incapacity']] },
          { check: { q: 'The Supreme Court is composed of…', c: ['a Chief Justice and 12 Associate Justices', 'a Chief Justice and 14 Associate Justices', 'two Chief Justices and 14 Associate Justices', 'a Chief Justice and any number of Associate Justices'], a: 1, why: 'Art. VIII, Sec. 4(1): a Chief Justice and fourteen Associate Justices.' } },
        ],
      },
    ],
  },

  {
    id: 'accountability',
    title: 'Constitutional Commissions & Public Accountability',
    icon: 'Gavel',
    minutes: 10,
    summary: 'CSC, COMELEC and COA; impeachment; local officials; and RA 6713, the Code of Conduct for public employees.',
    practice: ['constitution', 'peacehr'],
    parts: [
      {
        h: 'The three Constitutional Commissions (Art. IX)',
        b: [
          { table: [['Commission', 'Role', 'Members'], ['**Civil Service Commission (CSC)**', 'Central personnel agency of the government; runs the civil service exams', 'Chairman + 2 Commissioners'], ['**Commission on Elections (COMELEC)**', 'Enforces and administers election laws', 'Chairman + 6 Commissioners'], ['**Commission on Audit (COA)**', 'Examines and audits government funds and property', 'Chairman + 2 Commissioners']] },
          `Members serve **7-year terms without reappointment**, so no President can stack a commission.`,
          { trap: `The **Commission on Human Rights** is created by the Constitution (Art. XIII), but it is NOT one of the three "Constitutional Commissions" under Article IX. Only **CSC, COMELEC and COA** are.` },
          { check: { q: 'Which of the following is a Constitutional Commission?', c: ['Commission on Human Rights', 'Civil Service Commission', 'Presidential Commission on Good Government', 'Commission on Natural Resources'], a: 1, why: 'Art. IX names only three: the Civil Service Commission, COMELEC and COA.' } },
        ],
      },
      {
        h: 'Impeachment (Art. XI)',
        b: [
          `Impeachment is the process of removing high officials.
• The **House of Representatives** has the **exclusive power to initiate** all cases of impeachment.
• The **Senate** has the **sole power to try and decide** them. Conviction needs **two-thirds** of all senators.`,
          { table: [['Impeachable officers', 'Grounds'], ['President', 'Culpable violation of the Constitution'], ['Vice-President', 'Treason'], ['Members of the Supreme Court', 'Bribery'], ['Members of the Constitutional Commissions', 'Graft and corruption'], ['The Ombudsman', 'Other high crimes, or betrayal of public trust']] },
          { tip: `Memory hook: the House **accuses**, the Senate **judges**. Senators and congressmen are NOT impeachable. They can be expelled by their own chamber instead.` },
          { check: { q: 'Who has the exclusive power to initiate all cases of impeachment?', c: ['The Senate', 'The Supreme Court', 'The House of Representatives', 'The Ombudsman'], a: 2, why: 'Art. XI, Sec. 3(1). The Senate tries and decides the case.' } },
          { check: { q: 'Which of the following can NOT be removed by impeachment?', c: ['A Justice of the Supreme Court', 'A Senator', 'The Ombudsman', 'A COMELEC Commissioner'], a: 1, why: 'Only the President, Vice-President, Supreme Court Justices, Constitutional Commission members and the Ombudsman are impeachable.' } },
        ],
      },
      {
        h: 'Local officials & RA 6713',
        b: [
          `**Elective local officials** (except barangay officials) serve **3-year terms**, with a maximum of **3 consecutive terms**. (Art. X, Sec. 8) The term of barangay officials is set by law.`,
          `**RA 6713, the Code of Conduct and Ethical Standards for Public Officials and Employees**, lists **8 norms of conduct**:`,
          { table: [['Norm', 'In short'], ['Commitment to public interest', 'Public interest over personal interest'], ['Professionalism', 'Perform duties with excellence and integrity'], ['Justness and sincerity', 'No discrimination; no favors to relatives'], ['Political neutrality', 'Serve everyone regardless of party'], ['Responsiveness to the public', 'Courteous, prompt service'], ['Nationalism and patriotism', 'Promote Filipino products and culture'], ['Commitment to democracy', 'Uphold civilian supremacy'], ['Simple living', 'Live modestly; no extravagant display']] },
          { tip: `RA 6713 also requires officials and employees to act on letters and requests within **15 working days** from receipt, and to file a **SALN** (Statement of Assets, Liabilities and Net Worth).` },
          { check: { q: 'What is the term of office of elective local officials (other than barangay officials)?', c: ['3 years', '4 years', '6 years', 'indefinite'], a: 0, why: 'Art. X, Sec. 8: three years, for no more than three consecutive terms.' } },
        ],
      },
    ],
  },

  {
    id: 'taxation-economy',
    title: 'Taxation & the National Economy',
    icon: 'Receipt',
    minutes: 9,
    summary: 'What a tax is, the common types, filing deadlines, and the constitutional rules on land and natural resources.',
    practice: ['constitution'],
    parts: [
      {
        h: 'Taxes',
        b: [
          `A **tax** is an **enforced contribution** imposed by the State to raise revenue for public needs. It is not voluntary, and it is generally payable in **money**. Taxes are called the "lifeblood" of the government.`,
          { table: [['Tax', 'What it is on'], ['**Income tax**', 'Compensation (salaries), business and other income'], ['**Value-added tax (VAT)**', 'Sale of goods and services (12%)'], ['**Excise tax**', 'Specific goods such as alcohol, tobacco, fuel and sugary drinks'], ['**Estate tax**', 'The **right to transmit property at death**, based on the value of the estate'], ['**Donor\'s tax**', 'Gifts (donations) made during one\'s lifetime'], ['**Real property tax**', 'Land and buildings; collected by local governments'], ['**Withholding tax**', 'Not a separate tax but a way of collecting: the employer deducts it from pay']] },
          `The annual income tax return is due on or before **April 15** of the following year.`,
          { trap: `**Estate tax** = property passed on at **death**. **Donor's tax** = property given away while **alive**.
"Head of the family" (an unmarried person with dependents) was a status under the old tax code. The TRAIN Law (RA 10963, effective 2018) replaced personal exemptions with a flat ₱250,000 tax-free threshold, but older reviewers still ask about it.` },
          { check: { q: 'Which statement about taxes is true?', c: ['It is a voluntary payment', 'It is an enforced contribution', 'It is based on one\'s desire to pay', 'It is payable only in kind'], a: 1, why: 'A tax is an enforced contribution demanded by the State. Paying is not optional.' } },
          { check: { q: 'What tax is imposed on the right to transmit property at death?', c: ['Donor\'s tax', 'Excise tax', 'Estate tax', 'Withholding tax'], a: 2, why: 'Transfer at death = estate tax. Transfer while alive = donor\'s tax.' } },
        ],
      },
      {
        h: 'National economy and patrimony (Art. XII)',
        b: [
          `Under the **Regalian doctrine**, all lands of the public domain, waters, minerals, forests and other natural resources are **owned by the State**.`,
          { table: [['Rule', 'Detail'], ['Lands of the public domain', 'Classified as **agricultural**, forest or timber, mineral lands, and national parks'], ['Which may be sold (alienated)?', 'Only **agricultural** lands'], ['Exploring and using natural resources', 'By Filipino citizens, or corporations at least **60% Filipino-owned** (so foreign equity is at most **40%**)'], ['Public utilities (franchise)', 'Also generally limited to 60% Filipino ownership']] },
          { tip: `The 60/40 rule appears in many places in Article XII. If a question asks for the maximum **foreign** share, the answer is **40%**.` },
          { check: { q: 'Which lands of the public domain may be alienated (sold or transferred to private owners)?', c: ['Forest lands', 'Mineral lands', 'National parks', 'Agricultural lands'], a: 3, why: 'Art. XII, Sec. 3: only agricultural lands of the public domain may be alienated.' } },
          { check: { q: 'What is the maximum foreign equity in a corporation that explores and develops natural resources?', c: ['30%', '40%', '50%', '60%'], a: 1, why: 'The corporation must be at least 60% Filipino-owned, leaving at most 40% for foreigners.' } },
        ],
      },
      {
        h: 'Social justice laws',
        b: [
          `The Constitution directs the State to make essential goods, health and other social services available to all people at affordable cost. Some laws that carry this out:`,
          { table: [['Law', 'Purpose'], ['Generics Act of 1988 (RA 6675)', 'Promotes the use of **generic** medicines so drugs are more affordable'], ['Comprehensive Agrarian Reform Law (RA 6657)', 'Distributes agricultural land to farmers'], ['Ecological Solid Waste Management Act (RA 9003)', 'Waste segregation and recycling'], ['Clean Air Act (RA 8749)', 'Air pollution control']] },
          { check: { q: 'Which law carries out the mandate to make medicines available at affordable cost?', c: ['Generics Act', 'Land Reform Program', 'Resettlement Act', 'Clean Air Act'], a: 0, why: 'The Generics Act of 1988 (RA 6675) promotes cheaper generic drugs.' } },
        ],
      },
    ],
  },
]
