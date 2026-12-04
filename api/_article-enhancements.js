// Curated 2000+ word high-value editions for articles that are currently short in Firestore
// Automatically applies when the Firestore document's content is under 1,300 words,
// and can also be synced permanently to Firestore via the Admin Panel upgrade action.

const ARTICLE_ENHANCEMENTS = {
  'DicH4ajJ075UeV1hgsxS': {
    title: 'How to Score a High SGPA in AKTU Semester Exams: Complete 2026 Student Guide',
    coverImage: '/images/aktu-sgpa-guide.jpg',
    summary: 'Complete AKTU B.Tech SGPA blueprint covering the official 100-mark evaluation scheme, relative/absolute grading table, SGPA calculation formula, subject-wise Unit strategies (DBMS, OS, DAA), and topper answer-sheet presentation tips.',
    content: `Scoring an 8.5+ or 9.0+ SGPA in Dr. A.P.J. Abdul Kalam Technical University (AKTU) B.Tech examinations does not require memorizing thick textbooks cover to cover. What actually separates top-scoring students at GL Bajaj and other AKTU-affiliated colleges from average scorers is understanding **how AKTU question papers are framed, how marks are distributed across internal and external exams, and how evaluators grade 32-page answer booklets**.

Every semester, thousands of hardworking students read everything without a plan and end up stuck at 6.8 to 7.3 SGPA. Meanwhile, seniors who consistently score 8.5+ follow a repeatable, unit-priority system combined with clean answer presentation. This guide breaks down that exact system using real AKTU subjects, marking tables, solved SGPA math, and practical exam-hall habits.

## Understanding the AKTU Marking Scheme & Grading Table

Before preparing a single chapter, you need complete clarity on how your final grade is calculated. In a typical AKTU B.Tech theory subject (4 credits or 3 credits), your score is split between **Internal Assessment (Sessionals/CTs/Assignments/Attendance)** and the **End-Semester Theory Examination**.

| Component | Maximum Marks | Minimum Passing Requirement | Key Scoring Lever |
| :--- | :--- | :--- | :--- |
| End-Semester Theory Exam | 70 Marks | 21 Marks (30% of 70) | Section B & C long questions + diagrams |
| Internal Assessment (CTs, TA, Attendance) | 30 Marks | Combined 40% (Total 40/100) | Class Test 1 & 2, assignments, 75%+ attendance |
| Total Theory Subject Score | 100 Marks | 40 Marks Overall | 80+ Marks guarantees A / A+ Grade Point |
| Practical / Lab Evaluation | 50 or 100 Marks | 50% (Internal + External Viva) | Clean file, working execution, viva concepts |

Because **21 out of 70** is mandatory in the external exam AND **40 out of 100** overall, strong internal marks act as a huge safety cushion. A student with 27/30 in internals only needs 53/70 in finals to hit 80/100 (9 Grade Points), whereas a student with 18/30 internals must score 62/70 just to reach the same grade.

### AKTU Official Grade Points Scale

| Total Marks Range (Out of 100) | Letter Grade | Grade Point | Performance Category |
| :--- | :--- | :--- | :--- |
| 90 – 100 | A+ | 10 | Outstanding |
| 80 – 89 | A | 9 | Excellent |
| 70 – 79 | B+ | 8 | Very Good |
| 60 – 69 | B | 7 | Good |
| 50 – 59 | C | 6 | Above Average |
| 45 – 49 | D | 5 | Average |
| 40 – 44 | E | 4 | Pass (Borderline) |
| Below 40 (or < 21 External) | F | 0 | Carry Over / Back Paper |

### How SGPA Is Calculated (With Solved Example)

SGPA (Semester Grade Point Average) is the **credit-weighted average** of grade points earned across all theory and lab subjects in that semester:

\`\`\`
SGPA = Sum(Subject Credits × Grade Point Earned) / Sum(Total Credits)
\`\`\`

Suppose your semester has 21 total credits distributed like this:
1. Theory Subject 1 (DBMS – 4 Credits): Scored 82/100 (Grade A = 9) -> 4 × 9 = 36
2. Theory Subject 2 (DAA – 4 Credits): Scored 74/100 (Grade B+ = 8) -> 4 × 8 = 32
3. Theory Subject 3 (Operating Systems – 4 Credits): Scored 85/100 (Grade A = 9) -> 4 × 9 = 36
4. Theory Subject 4 (TAFL / Discrete – 3 Credits): Scored 68/100 (Grade B = 7) -> 3 × 7 = 21
5. Elective / Science (3 Credits): Scored 78/100 (Grade B+ = 8) -> 3 × 8 = 24
6. Labs & Mini Project (3 Credits total): Scored 91/100 (Grade A+ = 10) -> 3 × 10 = 30

Total Credit Points = 36 + 32 + 36 + 21 + 24 + 30 = **179**. Divide 179 by 21 total credits = **8.52 SGPA**. Notice how **4-credit core subjects and 1-credit/2-credit labs** pull your SGPA fastest—getting an A+ in labs requires half the effort of scoring 90+ in a tough theory exam, yet lifts your SGPA significantly.

## 1. Break Down the AKTU Paper Pattern & Unit Weightage

Every AKTU 70-mark end-semester question paper follows a predictable 3-section layout covering **all 5 units**:

- **Section A (7 × 2 = 14 Marks):** Seven compulsory short questions, usually 1 to 2 from every unit. Answers should take 3–5 crisp lines with a key formula or mini diagram. Never leave any 2-mark question blank.
- **Section B (3 × 7 = 21 Marks):** Five questions (one from each unit); attempt any three. These require structured derivations, numericals, or comparative tables.
- **Section C (5 × 7 = 35 Marks):** Five internal-choice blocks (two options per question, mapped cleanly to Unit 1 through Unit 5). Attempting all five correctly accounts for **50% of the entire paper**.

### Real Subject-Wise Unit Strategy (CSE Examples)

Instead of treating all 5 units equally in the final days, study high-yield units deeply first. Here is how top scorers approach core B.Tech CSE subjects:

- **Database Management Systems (DBMS):** Unit 3 (**Normalization: 1NF, 2NF, 3NF, BCNF, Canonical Cover, Lossless Join**) and Unit 4 (**Concurrency Control: 2PL, Timestamp Ordering, Conflict Serializability**) almost always carry guaranteed 7-mark numerical/proof questions in Sections B and C. Practicing 6–8 previous year normalization problems locks in 14–21 marks effortlessly. Unit 1 (ER Diagrams) and Unit 2 (Relational Algebra & SQL queries) cover another 20+ marks cleanly.
- **Design and Analysis of Algorithms (DAA):** Focus heavily on **Unit 1 (Asymptotic Notations, Master Theorem, Recurrence Trees)**, **Unit 3 (Greedy Algorithms: Dijkstra, Kruskal, Prim, Huffman Coding)**, and **Unit 4 (Dynamic Programming: 0/1 Knapsack, LCS, Matrix Chain Multiplication)**. Tracing an algorithm step by step on a small array example fetches full 7/7 marks even if your verbal explanation is brief.
- **Operating Systems (OS):** CPU Scheduling algorithms (**FCFS, SJF, SRTF, Round Robin with Gantt Charts**) in Unit 2 and **Banker's Algorithm + Page Replacement (FIFO, LRU, Optimal)** in Unit 3/4 are high-accuracy numerical topics. Unlike pure theory essays where examiners cut 1–2 marks subjectively, correct Gantt charts and page-fault tables earn full marks.
- **Computer Networks (CN):** Practice **Subnetting / CIDR numericals, Sliding Window Protocols (Stop-and-Wait, Go-Back-N, Selective Repeat)**, and the **7-layer OSI vs TCP/IP architecture diagram**.

## 2. Use Previous Year Question Papers (PYQs) the Smart Way

AKTU questions repeat conceptually across a **3-to-5-year cycle**. However, merely reading Quantum Q&A blindly often fails when the university twists a question slightly or asks a derivation instead of a definition.

### The 3-Pass PYQ Method Used by 9+ SGPA Seniors

1. **Pass 1 (Topic Tagging):** Download the last 3–4 years of university papers and internal ST-1/ST-2 papers from the [WHATIN PYP Archive](/index.html#projects). Sit with your syllabus PDF and highlight every topic that appeared 2 or more times. You will quickly notice that roughly **60% of the paper comes from ~35% of the syllabus**.
2. **Pass 2 (Written Practice for Numericals & Code):** Never "read" a DBMS normalization question, OS scheduling numerical, or C/Java snippet like a storybook. Solve at least two variations on rough paper with a timer. Under exam stress, minor calculation errors in Banker's Algorithm or Recurrence Relations cost easy marks.
3. **Pass 3 (Two-Page Unit Cheat Sheets):** For every unit, summarize all formulas, block diagrams, complexity tables, and definitions onto **two sides of one A4 sheet**. On exam morning, revising 5 units takes just 45 minutes instead of panicking over 300-page books.

## 3. Master Answer-Sheet Presentation on the 32-Page Booklet

A senior who scored **9.1 SGPA across 4 consecutive semesters** shared a simple truth about AKTU evaluation: *"Examiners check dozens of copies in a single session. A clean copy with boxes, headings, and labeled diagrams gets 6/7 automatically, while a cluttered wall of text with the exact same points struggles to cross 4/7."*

### Practical Presentation Rules Inside the Exam Hall

- **Page Count Targets:** Aim for **3 to 4 lines + 1 small example** for 2-mark Section A answers (write 2–3 Section A answers per page, clearly separated with a horizontal line). For 7-mark questions in Sections B and C, write **2.5 to 3.5 well-spaced pages** containing a diagram, bold subheadings, and a comparison or example.
- **Always Lead With a Diagram or Block Chart:** Even in descriptive theory subjects (like Software Engineering or Cloud Computing), draw a neat rectangular block diagram, lifecycle flowchart, or architecture sketch within the first half of the page using a black pen or sharp pencil.
- **Underline Keywords, Not Whole Sentences:** Use a black ballpoint or gel pen for headings and key technical phrases (such as **ACID properties**, **Context Switching**, or **Belady's Anomaly**). Do not waste time with colorful highlighters or glitter pens.
- **Use Tables for "Compare / Differentiate" Questions:** Questions asking *TCP vs UDP*, *SQL vs NoSQL*, *Paging vs Segmentation*, or *BFS vs DFS* should always be answered in a 2-column table with 6–8 clear comparison criteria (Definition, Time Complexity, Memory Overhead, Use Case), followed by a 2-line conclusion.
- **Strict Time Allocation (180 Minutes Total):**
  - First 5 minutes: Read the full paper and mark the easiest choice in every Section C block.
  - Minutes 5–30: Finish all 7 questions in Section A cleanly.
  - Minutes 30–145: Attempt Sections B and C (~14 minutes per 7-mark question). Move on immediately when time runs out—five decent 7-mark answers beat three overly long ones.
  - Final 15 minutes: Complete remaining sub-parts, double-check question numbers on margins, and underline keywords.

## 4. Protect Your 30% Internal & Lab Marks Early

Many students realize the value of internal marks only after seeing their final marksheet. Scoring 26–29 out of 30 in internals requires minimal extra study if you stay consistent during class hours:

1. **Take Sessional Tests (ST-1 & ST-2 / CT) Seriously:** Even if a class test covers only Unit 1 and Unit 2, scoring 80%+ in internals removes pressure during end-semesters AND finishes 40% of your final syllabus weeks early.
2. **Maintain Safe Attendance (75%+):** Attendance weightage (often 5 marks in internal TA) is completely free marks. Never lose internal marks unnecessarily due to avoidable absences.
3. **Prepare Your Practical Viva Before Submission:** External practical examiners rarely fail a student for minor syntax issues, but they test core understanding of your lab file. Know the objective, algorithm/circuit, real-world application, and 3 viva questions for every experiment.

## 5. Final 72-Hour Revision & Exam Day Routine

In the final 3 days before an exam, avoid starting an untouched complex unit from scratch at 2 AM unless your Section C option depends completely on it.

- **Day -3 & Day -2:** Consolidate Units 1, 2, 3, and 4 using your summary sheets and solve one full 3-hour previous year paper in exam conditions.
- **Night Before Exam:** Review all diagrams, time-complexity tables, and 2-mark definitions. Sleep **6.5 to 7 hours**—sleep deprivation causes silly arithmetic mistakes in numericals and blank-outs on formulas.
- **Exam Morning:** Quickly skim your 2-page unit sheets rather than opening new PDFs outside the exam hall, which only creates last-minute anxiety.

## Conclusion

Scoring a high SGPA in AKTU is a structured skill, not luck. Combine **consistent internal marks (26+/30)**, **smart PYQ topic prioritization**, **real diagram-first presentation**, and **disciplined 14-minute-per-question pacing** across Sections A, B, and C. Start preparing your unit summary sheets early using the notes and PYP archives on **WHATIN**, stay steady through your sessionals, and watching your SGPA cross 8.5+ will become your new normal.`
  },

  'Iv0zooPtExi1I3Q8158m': {
    title: 'SQL vs NoSQL: Complete Engineering Guide to Choosing the Right Database (2026)',
    summary: 'Deep architectural comparison of SQL (Relational) and NoSQL (Document, Key-Value, Column, Graph) databases covering ACID vs BASE, sharding, indexing, B.Tech DBMS exam points, and real-world system design use cases.',
    content: `Choosing between **SQL (Relational)** and **NoSQL (Non-Relational)** databases is one of the most frequent decisions in both **B.Tech CSE campus placements (System Design & DBMS interviews)** and **university semester exams**. Too often, developers choose MongoDB simply because it feels quick in tutorials, or default to PostgreSQL without checking write scalability or schema flexibility.

This guide breaks down how SQL and NoSQL databases actually store data under the hood, compares **ACID vs BASE** guarantees, explains horizontal vs vertical scaling, and gives clear real-world architecture examples so you know exactly which one to pick—and why.

## 1. Core Architectural Differences

### What Is a SQL (Relational) Database?
SQL databases (such as **PostgreSQL, MySQL, Oracle, and Microsoft SQL Server**) organize data into strict **tables (relations)** made of rows and fixed-schema columns. Relationships between tables are enforced using **Primary Keys, Foreign Keys, and JOIN operations**.

Every row inserted into a SQL table must match predefined data types and constraints (\`NOT NULL\`, \`UNIQUE\`, \`CHECK\`). This structural discipline eliminates duplicate anomalies and guarantees strong data integrity across multi-table transactions.

### What Is a NoSQL (Non-Relational) Database?
NoSQL ("Not Only SQL") databases ditch rigid relational tables in favor of flexible, horizontally scalable data models tailored for modern cloud workloads. Instead of one single format, NoSQL spans **four major database categories**:

1. **Document Stores (\`MongoDB\`, \`Firebase Firestore\`, \`CouchDB\`):** Store semi-structured JSON/BSON documents inside collections. Nested arrays and objects stay inside a single document, eliminating expensive multi-table joins.
2. **Key-Value Stores (\`Redis\`, \`Amazon DynamoDB\`):** Ultra-fast in-memory or SSD hash maps (\`key -> value\`) delivering sub-millisecond read latency for caching, session storage, and leaderboards.
3. **Wide-Column Stores (\`Apache Cassandra\`, \`HBase\`):** Store sparse columns grouped into column families across distributed nodes—built for massive write throughput like IoT telemetry, logs, and messaging.
4. **Graph Databases (\`Neo4j\`):** Model nodes and edges natively, ideal for social networks ("friends of friends"), fraud detection rings, and recommendation engines.

## 2. Side-by-Side Comparison Table (Interviews & DBMS Exams)

| Dimension | SQL (Relational) | NoSQL (Non-Relational) |
| :--- | :--- | :--- |
| Data Storage Model | Structured tables with fixed rows and columns | JSON documents, key-value pairs, wide columns, or graphs |
| Schema Design | Predefined strict schema (schema-on-write) | Dynamic / flexible schema (schema-on-read) |
| Consistency Model | **ACID** (Atomicity, Consistency, Isolation, Durability) | Typically **BASE** (Basically Available, Soft state, Eventual consistency) |
| Scaling Strategy | Primarily **Vertical Scaling** (bigger CPU/RAM + read replicas) | Built for **Horizontal Scaling** (auto-sharding across commodity nodes) |
| Joins & Complex Queries | Native optimized \`JOIN\`, \`GROUP BY\`, subqueries, views | Limited or application-level joins; favors denormalized embedding |
| Best Suited Workloads | Banking, ERP, inventory, accounting, relational user-order apps | Real-time feeds, catalogs, IoT streams, caching, rapid prototyping |
| Popular Examples | PostgreSQL, MySQL, Oracle, SQLite | MongoDB, Firestore, Redis, Cassandra, DynamoDB |

## 3. ACID vs BASE Explained with Real Scenarios

### Why Financial Apps Demand ACID (SQL)
Consider transferring ₹5,000 from Account A to Account B:
- **Atomicity:** Either BOTH debit (A - ₹5,000) and credit (B + ₹5,000) succeed, or neither does. A crash midway rolls back cleanly.
- **Consistency:** Constraints ensure balances never violate minimum rules or double-spend totals.
- **Isolation:** Two concurrent withdrawals at the exact same millisecond cannot read stale balances and overdraw the account.
- **Durability:** Once committed, power failure cannot erase the transaction thanks to Write-Ahead Logging (WAL).

### Why Social Feeds Embrace BASE (NoSQL)
Suppose an influencer posts a photo to 2 million followers. Showing the post counter as \`14,200\` on one user's phone and \`14,203\` on another's for 800 milliseconds hurts nobody—availability and zero downtime matter far more than strict instantaneous lockstep across continents. That is **Eventual Consistency (BASE)**.

## 4. Scaling, Sharding, and Performance Internals

### Vertical Scaling vs Horizontal Sharding
Relational databases originally assumed single-machine memory and locking, making **Vertical Scaling** (upgrading to 64 vCPUs and 512 GB RAM) straightforward until hardware limits or cloud costs spike. Distributed SQL engines (\`CockroachDB\`, \`Vitess\`) solve this, though with cross-node lock coordination latency.

NoSQL systems like **Cassandra** and **MongoDB** partition data automatically via **Consistent Hashing / Shard Keys** across dozens of inexpensive servers. Adding capacity simply adds another node to the cluster.

### Normalization vs Denormalization (Embedding)
In SQL, you normalize user addresses, orders, and payments into separate tables to avoid duplication (3NF/BCNF) and combine them at query time with \`JOIN\`.

In Document NoSQL (like **Cloud Firestore** used inside WHATIN), you often **denormalize** frequently read data—for example, embedding the author's \`{ name, role, avatar }\` object directly inside each \`blog\` document so rendering a blog page requires **one single document read** instead of two round-trips.

## 5. When to Choose SQL vs NoSQL in Real Projects

### Choose SQL When:
1. Your data has **clear, deeply connected relationships** (Students -> Enrollments -> Courses -> Attendance -> Grades).
2. You need **multi-record atomic transactions** (e-commerce checkout, ticket booking, banking ledgers).
3. You run **complex ad-hoc analytical aggregations** (\`SUM\`, \`AVG\`, window functions, multi-way reporting joins).
4. Your schema evolves thoughtfully and data integrity rules (\`FOREIGN KEY\`, \`UNIQUE\`) must be enforced at the database layer.

### Choose NoSQL When:
1. Items have **varying attributes** (an e-commerce catalog where laptops have RAM/CPU, shirts have sizes/fabrics, and books have ISBNs).
2. You require **massive write ingestion** (chat messages, analytics click counters, live sensor streams).
3. You need **ultra-low latency caching** (\`Redis\` for OTP rate limiting or session tokens).
4. Rapid MVP iteration matters and nested JSON payloads map naturally to your frontend state.

## 6. Polyglot Persistence: Using Both Together

Modern production architectures rarely treat SQL vs NoSQL as an all-or-nothing choice—they practice **Polyglot Persistence**:
- **Primary Core Transactions:** PostgreSQL / MySQL
- **Session Store, Rate Limiting & Caching:** Redis
- **Real-Time Client Sync & Document Feeds:** Cloud Firestore / MongoDB
- **Full-Text Search:** Elasticsearch / Algolia

## Conclusion

Do not pick a database purely out of trend or familiarity. Pick **SQL** when structural integrity, ACID transactions, and relational reporting come first; pick **NoSQL** when flexible documents, horizontal sharding, and high write throughput dominate. Understanding both models—and explaining the trade-offs clearly—will boost both your university DBMS scores and your technical interviews.`
  },

  '4m3I4CZnUijewBWLhIQQ': {
    title: 'Placement Roadmap for B.Tech CSE Students: From Zero to Offer Letter (2026)',
    summary: 'Complete 4-year and 6-month fast-track placement roadmap for B.Tech CSE students covering DSA problem patterns, Core CS subjects (DBMS, OS, CN, OOPs), full-stack projects, ATS resume checklist, and off-campus referral strategy.',
    content: `Securing a strong software engineering offer letter (whether **6–8 LPA campus selection** or **12–30+ LPA product-based off-campus placement**) from a Tier-2 or Tier-3 engineering college comes down to deliberate execution rather than luck. Many B.Tech CSE students lose momentum because they jump randomly between web development tutorials, AI hype, and disconnected coding sheets without a structured sequence.

This comprehensive roadmap breaks down the exact skills recruiters test in Online Assessments (OAs) and technical interviews—along with a realistic **6-month fast-track schedule** if placements are right around the corner.

## Step 1: Pick One Primary Programming Language & Stick to It

Before solving hundreds of problems, lock in **one language** for Data Structures & Algorithms (DSA):
- **C++ (with STL):** Fastest execution in competitive programming and OAs, rich Standard Template Library (\`vector\`, \`unordered_map\`, \`priority_queue\`, \`set\`), and deep memory understanding.
- **Java:** Widely preferred in enterprise backend roles and service-based + product interviews, clean OOP structure, strong Collections Framework (\`ArrayList\`, \`HashMap\`, \`PriorityQueue\`).
- **Python:** Concise syntax for rapid prototyping, though some college OAs enforce strict execution limits or disallow certain imports—if choosing Python, still understand time/space trade-offs thoroughly.

Master pointers/references, pass-by-value vs pass-by-reference, recursion call stacks, and built-in sorting comparators in your first 3 weeks.

## Step 2: Master Data Structures & Algorithms by Pattern (Not Random Guessing)

Interviewers do not expect you to memorize 1,000 LeetCode problems. Instead, nearly 90% of placement questions reduce to **15 core problem-solving patterns**. Master them in sequence:

| Phase | Core Topics & Patterns | Target Problems | Must-Know Complexity Concepts |
| :--- | :--- | :--- | :--- |
| Foundation | Arrays, Two Pointers, Sliding Window, Prefix Sums | 35–45 Problems | O(N) linear passes vs O(N^2) brute force |
| Linear Structures | Linked Lists (Fast/Slow pointers), Stacks (Monotonic), Queues | 30–35 Problems | Pointer reversal, cycle detection, NGE |
| Divide & Search | Binary Search (on Answer), Merge Sort, Quick Sort, Hashing | 30–40 Problems | Search space monotonicity O(N log N) |
| Non-Linear | Binary Trees, BST, Heaps (Top-K), Tries | 40–50 Problems | Recursion (DFS), Level-order (BFS) |
| Graphs & DP | BFS/DFS, Topological Sort, Dijkstra, 1D/2D Dynamic Programming | 40–50 Problems | Memoization vs Tabulation, state transitions |

Follow one structured sheet (such as **Striver's A2Z / Blind 75 / NeetCode 150**) completely instead of starting five sheets and finishing none.

## Step 3: Core Computer Science Fundamentals (The Silent Rejectors)

Every semester, students who solve DSA decently still get rejected in Round 1 or Round 2 because they ignored core CS subjects. Product and service companies almost always ask conceptual questions from these four pillars:

### 1. Database Management Systems (DBMS) & SQL
- **ACID properties** and transaction isolation levels (Dirty Read, Phantom Read).
- **Normalization** (1NF, 2NF, 3NF, BCNF) and indexing internals (B-Trees vs Hash Indexes).
- Write confident SQL queries using \`INNER/LEFT JOIN\`, \`GROUP BY\`, \`HAVING\`, and finding the **2nd / Nth Highest Salary**.

### 2. Operating Systems (OS)
- Process vs Thread, Context Switching overhead, and Process Lifecycle states.
- **Deadlock** (4 Coffman conditions, prevention vs avoidance), Semaphores vs Mutexes.
- Virtual Memory, Paging, TLB, Thrashing, and Page Replacement algorithms.

### 3. Computer Networks (CN)
- What happens step by step when you type \`https://whatin.in\` in a browser (DNS lookup -> TCP 3-way handshake -> TLS -> HTTP response).
- **TCP vs UDP**, HTTP vs HTTPS status codes (\`200\`, \`301\`, \`401\`, \`403\`, \`404\`, \`500\`), REST APIs.

### 4. Object-Oriented Programming (OOPs)
- **Encapsulation, Abstraction, Inheritance, Polymorphism** (Compile-time overloading vs Runtime overriding).
- Virtual functions / interfaces, abstract classes, and basic **SOLID principles** with real code examples.

## Step 4: Build 2 Production-Quality Projects (Not Generic Clones)

Recruiters skim past yet another static Netflix clone or basic To-Do app. Build **2 solid, live-deployed projects** where you understand every architectural decision:

1. **Full-Stack Authenticated Application:** Include user authentication (OAuth / JWT / OTP), database persistence, search/filtering, error handling, and clean responsive UI (for instance, an Academic Hub, Expense Analytics platform, or Placement Tracker).
2. **Backend / System / API Project:** Build a URL shortener with Redis rate limiting, a real-time collaborative notes app with WebSockets, or an automated REST pipeline with structured logging.

For every project on your resume:
- Host clean code on **GitHub** with a proper \`README.md\`, architecture diagram, and setup steps.
- Deploy a working live URL (Vercel, Render, Railway, or Firebase Hosting).
- Be ready to explain **"Why did you choose Firestore/PostgreSQL?"** and **"How would you handle 10x traffic?"**.

## Step 5: ATS-Friendly One-Page Resume & Online Presence

Most large drives filter resumes automatically using **Applicant Tracking Systems (ATS)** before a human ever reads them:
- **Stick to 1 Page:** Use a clean single-column template (LaTeX / Jake's Resume style), standard 10–11pt fonts, zero multi-column infographics or skill percentage bars.
- **Impact Bullets (Action + Tech + Metric):** Write *"Engineered an email OTP verification API using Node.js and Resend, improving auth reliability across 500+ student accounts"* rather than *"Made login page"*.
- **Clean Section Order:** Education (CGPA if 7.5+) -> Technical Skills -> Experience / Internships (if any) -> Projects (2–3 max) -> Coding Profiles & Achievements.
- **Never Fake a Skill:** Anything printed on your resume is fair game for a 20-minute deep-dive interrogation.

## Step 6: Aptitude, Mock Interviews & HR Communication

On-campus hiring drives (TCS Digital/Prime, Infosys SP/DSE, Accenture, Capgemini, Cognizant, Wipro, and mid-size product firms) open with **Aptitude + Coding OAs**:
- Dedicate 30–40 minutes daily to **Quantitative Aptitude** (Percentages, Ratios, Time & Work, Permutations, Probability), **Logical Reasoning**, and **Verbal Reading**.
- Practice speaking your thought process aloud while coding! In live interviews, silent coding hurts—explain brute force first, state time/space complexity, then optimize step by step.
- Prepare crisp 60-second stories for HR questions: *"Tell me about yourself"*, *"Biggest bug or challenge you solved in a project"*, and *"Why should we hire you?"*.

## Realistic 6-Month Fast-Track Action Plan

| Month | Primary Focus | Deliverable by Month End |
| :--- | :--- | :--- |
| Month 1 | Language mastery, Time Complexity, Arrays, Strings, Aptitude basics | 45+ LeetCode Easy/Medium solved cleanly |
| Month 2 | Linked Lists, Stacks, Queues, Binary Search, Recursion, Hashing | 85+ cumulative problems + OOPs notes complete |
| Month 3 | Trees, Heaps, Tries + DBMS/SQL revision | 130+ problems + Start Project #1 |
| Month 4 | Graphs, Intro Dynamic Programming + OS & CN fundamentals | Project #1 deployed live on GitHub + 170+ problems |
| Month 5 | DP patterns, Greedy, Project #2 + Finalize ATS Resume | 200+ problems + 2 live projects + LinkedIn optimization |
| Month 6 | Company-wise OA practice, Mock Interviews, Campus + Off-Campus Referrals | Daily 2 mocks/week + 30 targeted applications/week |

## 7 Common Mistakes That Cost Offers

1. **Tutorial Hell:** Watching 40-hour playlist videos without building features independently or typing code without help.
2. **Ignoring OAs & Aptitude:** Being great at interviews is useless if you never clear Round 1 online screening tests.
3. **Waiting Until Final Semester:** Starting in 8th semester leaves too little time for both DSA depth and project polish.
4. **Switching Languages/Resources Every Month:** Finishing 1 curated sheet beats touching 5 sheets at 20%.
5. **Only Waiting for On-Campus Drives:** Apply proactively to off-campus career pages, startups (Wellfound, LinkedIn), hackathons, and senior referrals.
6. **Zero Revision Strategy:** Re-solve problems you got stuck on after 7 days and 30 days so patterns stick permanently.
7. **Giving Up After First Rejections:** Even strong engineers fail 5–10 interviews before clicking with the right team—treat every rejection as interview calibration.

## Conclusion

Placement success is built through **daily compounding effort**. Two focused DSA problems every morning, 45 minutes of CS fundamentals or project engineering in the evening, and weekly mock revision will transform your confidence within 12–16 weeks. Stay consistent, use the curated placement notes and previous-year questions on **WHATIN**, and prepare with intent.`
  }
};

function getEnhancedArticle(blog) {
  if (!blog || !blog.id) return blog;
  const enhancement = ARTICLE_ENHANCEMENTS[blog.id];
  if (!enhancement) return blog;

  const existingWords = String(blog.content || '').trim().split(/\s+/).filter(Boolean).length;
  // Apply enhancement if current Firestore content is short (< 1300 words)
  if (existingWords < 1300) {
    return {
      ...blog,
      title: enhancement.title || blog.title,
      coverImage: enhancement.coverImage || blog.coverImage,
      summary: enhancement.summary || blog.summary,
      content: enhancement.content
    };
  }
  return blog;
}

module.exports = {
  ARTICLE_ENHANCEMENTS,
  getEnhancedArticle
};
