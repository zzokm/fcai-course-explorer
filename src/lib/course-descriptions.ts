import descriptions from "../../data/CourseDescriptions.json";
import topicGroups from "../../data/CourseTopicGroups.json";
import type { Course } from "./data";

const summaries: Record<string, string> = descriptions;
const groupBoundaries: Partial<Record<string, number[]>> = topicGroups;
const editedTopics: Partial<Record<string, string[]>> = {
  CS465: [
    "Genetic algorithms: populations, chromosome representations, fitness, crossover, mutation, and schema theory",
    "Fuzzy logic, operators, and rule-based systems",
    "Feedforward neural networks, backpropagation, bias and scaling, the delta rule, and performance",
    "Hybrid systems, feature selection, genetic training of neural networks, evolution of fuzzy rules, genetic programming, immune systems, and evolution strategies",
  ],
  IT433: [
    "Network attacks and defenses, operating system vulnerabilities, and web and email security",
    "Botnets, malware, social engineering, privacy, and digital rights management",
  ],
  IT471: [
    "Software infrastructure and sensor networks for collecting and sharing context",
    "Context-aware applications, computing in everyday objects, and user interfaces",
    "Privacy and security, application migration, spontaneous interaction, and social computing",
  ],
  IS444: [
    "Information security risk assessment, analysis, management, and compliance",
    "Developing and managing security programs and handling incidents",
  ],
  IS447: [
    "The project manager, organization, and team",
    "Activity and risk planning, scheduling, and resource allocation",
    "Monitoring, control, evaluation, and project closure",
  ],
  AI332: [
    "Inductive learning, concept learning, and categorization",
    "Occam’s razor, controlling model complexity, and reasoning about natural kinds",
  ],
  AI423: [
    "Clustering in metric spaces and covering methods",
    "k-center, k-means, and hierarchical clustering",
    "Graph clustering and planted partition models, and linear and nonlinear dimensionality reduction",
  ],
  AI444: [
    "Neuroscience, neural recording and stimulation, signal processing, and machine learning for brain–computer interfaces",
    "Invasive interfaces, neural prosthetics, Bayesian decoding, cognitive and voluntary control, and bidirectional interfaces",
    "Electrocorticography, nerve-based approaches, evoked potentials (SSVEP and P300), and sensory and motor restoration",
    "Security, cognitive monitoring, entertainment, robotic avatars, and image search",
  ],
  AI445: [
    "Quantum physics, information, and computation with qubits",
    "Periodicity, quantum Fourier transforms, phase estimation, quantum search, and oracles",
    "Models of quantum computation, quantum walks, adiabatic and neural computation, and quantum cognition",
  ],
  IT331: [
    "Layered communication protocols, the OSI model, and the TCP/IP suite",
    "Guided and unguided media, analog and digital transmission, encoding, and multiplexing",
    "Error detection and correction and data link protocols",
  ],
  IT416: [
    "Kinematics and dynamics of robot vehicles and arms using vector algebra, differential equations, and simulation",
    "Computational examples and problems. The catalog expects basic programming skills and familiarity with MATLAB",
  ],
  IT415: [
    "Image formation, camera geometry and calibration, and feature detection and matching",
    "Multiview geometry, stereo depth recovery, stabilization, and automatic image alignment",
    "Motion estimation, tracking, classification, and action recognition",
  ],
  IT322: [
    "LAN and MAN architectures, transmission, medium access control, and Ethernet",
    "Internet routing and transport protocols, network management, and measurement",
    "Data center, software defined, cloud, and content distribution networks",
  ],
  IT447: [
    "Signal processing foundations: z-transforms, Fourier transforms, digital filters, and sampling",
    "Speech production, sound units, acoustics, digital modeling, and time and frequency domain analysis, including linear prediction",
    "Speech recognition using feature extraction, template matching, and statistical modeling, and recognition system design",
  ],
  AI442: [
    "Why researchers use computational models to study cognition",
    "Parallel and serial processing and the flow of information in cognitive models",
  ],
  DS432: [
    "Systems thinking and system dynamics for business management and public policy",
    "Causal loop and stock and flow models for business growth, technology adoption, and marketing",
    "Role based simulation games, simulation software, and policy analysis cases",
  ],
  HU111: [
    "The purpose and structure of technical reports",
    "Report formatting, language, and writing",
  ],
  IT454: [
    "Text parsing, semantic understanding, text generation, dialogue management, and named entity recognition",
    "Word sense disambiguation, sentiment analysis, and machine translation",
    "Phonetics, speech synthesis and recognition, and handwriting recognition",
  ],
  IS322: [
    "Tokenization, text indexing and similarity, and Boolean and vector space retrieval models",
    "Retrieval performance evaluation, web search, text categorization and clustering, and recommender systems",
  ],
  IS448: [
    "Internet technologies, web tools, and software for small e-commerce applications",
    "Security, electronic payments, and web auctions",
    "Legal, ethical, international, and tax considerations",
  ],
  IS437: [
    "Information systems development concepts, tools, techniques, and lifecycle models",
    "Process and object-oriented methods, and iterative, spiral, and agile approaches to rapid development",
  ],
  IT462: [
    "Surface visibility, illumination and reflection models, and 3D rendering",
    "Parametric surfaces, shadows, 2D and 3D texture mapping, ray tracing, and volume rendering",
    "Antialiasing, fractals, 3D animation, and color spaces",
  ],
  IT444: [
    "Collecting and preprocessing multimedia data",
    "Mining images, video, audio, speech, and text",
  ],
  IT453: [
    "Decision trees, convolutional and recurrent neural networks, and long short-term memory networks",
    "Support vector machines, kernels, and approaches that combine classifiers",
    "Training and implementation concerns, including data size, overfitting, augmentation, and stopping criteria",
  ],
  IT427: [
    "Optical transmission and components, multiplexing with WDM, SONET, and SDH, and optical switching",
    "Passive and free-space optical networks, optical data centers and sensors, and network measurement and emerging technologies",
  ],
  DS321: [
    "Linear and integer programming models, graphical solutions, simplex methods, and integer programming algorithms",
    "Duality, sensitivity and post-optimal analysis, parametric programming, decomposition, and interior-point methods",
    "Interpreting solutions and applying solver software to cases such as traveling salesman, transportation, and assignment problems",
  ],
  IS423: [
    "Business process management and mining event logs to discover, check, and improve processes",
    "Discovery, conformance checking, enhancement, and performance analysis with tools such as ProM and Disco",
  ],
  HU113: [
    "Metacognition, vertical and lateral thinking, and Edward de Bono’s CoRT program",
    "Creative tools such as brainstorming, Tony Buzan’s mind maps, and Six Thinking Hats",
    "Communication strategies for different audiences, including memos, letters, summaries, reports, presentations, interviews, meetings, and negotiation",
    "Listening, interpersonal and intercultural communication, and team building",
  ],
  IT313: [
    "Architecture design trade-offs involving performance, cost, high-level languages, networking, and security",
    "Processor implementation, pipelining, CISC and RISC, vector microprogramming, memory hierarchy, I/O, and buses",
    "Special purpose architectures, parallel processing, and distributed systems",
  ],
  IS332: [
    "Development lifecycles, requirements engineering, and object-oriented analysis through use cases, domain classes, and behavior models",
    "Architecture, detailed design, user and system interfaces, design principles, and deployment",
    "Unified Process, Extreme Programming, and Scrum, alongside traditional data flow diagrams, process descriptions, and data dictionaries",
  ],
  IT446: [
    "3D geometric modeling, transformations, and free-form deformation",
    "Particle systems and physical simulation",
    "Human factors and virtual reality hardware, software, and applications",
  ],
  AI321: [
    "Probability tools, concentration inequalities, the PAC model, Rademacher complexity, growth functions, and VC dimension",
    "Perceptron, Winnow, kernel methods, boosting, and decision trees",
    "Density estimation and maximum entropy models",
  ],
  IT473: [
    "Physics of information processing, quantum logic, and examples of quantum algorithms",
    "Quantum error correction, communication, and cryptography",
  ],
  IS211: [
    "Database purpose, relational models and algebra, and SQL",
    "Entity–relationship models and mapping them to relations",
  ],
  IT428: [
    "Sensor nodes, applications, network architecture, and the protocol stack, including IEEE 802.15.4 and RPL",
    "Distributed detection and estimation, localization, and time synchronization",
    "TinyOS and wireless sensor network control",
  ],
  AI446: [
    "Business intelligence, data mining, visualization, and supervised and unsupervised learning",
    "Regression, clustering, decision trees, neural networks, and model assessment and deployment",
    "Business text analytics and architectures that use data mining and data warehousing",
  ],
  AI311: ["Language and definitions, informal fallacies, analogy, legal and moral reasoning, causality, probability, and statistical and hypothetical reasoning", "Categorical propositions and syllogisms, propositional and predicate logic, and natural deduction", "The Löwenheim–Skolem theorem, Tarski semantics, the Skolem–Herbrand–Gödel theorem, sequent calculus, and theorems of Gentzen, Church, and Gödel"],
  DS341: ["Linear regression and classification models, kernel machines, and neural networks", "Computational complexity and programming, overfitting, the bias–variance dilemma, regularization, and validation"],
  IS435: ["Human–computer interaction, interaction styles and psychology, and usability design methods and guidelines", "User-centered design, task analysis, interface quality, evaluation, and implementation", "Interactive systems, emerging technologies, and mobile design, limitations, and evaluation"],
  IT425: ["Cloud computing and reference models, physical compute and storage networks, and virtual networks and tunneling", "Cloud-network characteristics, deployment models, data-center virtualization and evolution, and routing"],
  AI414: ["Grammars, the Chomsky hierarchy, regular languages, and finite and probabilistic automata", "Context-free languages, pushdown automata, ambiguity, deterministic and chart parsing, and probabilistic grammars", "Semantic modeling and context-sensitive languages"],
  IS331: ["Information-system components, types, development lifecycles, methods, and quality", "Project-management concepts and technical aspects of practice"],
  DS322: ["Convex sets and functions, and optimality conditions for constrained and unconstrained problems", "Line and multidimensional search with and without derivatives; penalty and barrier methods and feasible directions", "Case studies and solver software"],
  IT472: ["Concurrent and parallel computing paradigms, parallel architectures, multicore systems, and cache coherence", "Parallel programming models, methodologies, algorithms, limitations, and performance"],
  IT423: ["Information and network security, hashes, classical encryption, symmetric and asymmetric cryptography, signatures, and authentication", "Email, network, firewall, and web security; introductory steganography and watermarking"],
  DS416: ["Strategic-management concepts and tools, business vision and mission, and the strategic decision process", "External and internal assessment, strategy analysis and choice, case studies, and software applications"],
  IT424: ["Antennas, radiation patterns, gain, propagation, line-of-sight transmission, impairments, and fading", "Satellite orbits and footprints, and capacity allocation using FDMA, TDMA, and CDMA", "Cellular architectures, frequency reuse, call forwarding, handoff, and power control", "Ad hoc and sensor networks, including routing, energy management, and data aggregation"],
  CS466: ["Knowledge discovery in large datasets, preprocessing, and transformation", "Classification, deviation detection, fuzzy rule prediction, and association rules", "Pattern evaluation, discovery in unstructured text, and evaluation of methods"],
  IT341: ["Signals and their applications, classifications, power, and energy; system properties and linear time-invariant systems", "Fourier series and transforms, sampling, and Laplace and z-transforms", "Transfer functions, state-space representation, and filter design and applications"],
  IS436: ["Mobile standards, layouts, activities, intents, lifecycles, state, and preferences", "Development tools, programming constraints, mobile application markets, and analysis of existing applications", "Mobile system design, local and remote databases, location services, data security, and enterprise integration"],
  IS321: ["File operations, storage devices and architecture, and access-time calculation", "Indexes and sequential processing, multilevel indexing, B-trees, B* trees, B+ trees, and indexed sequential access", "Hashing and advanced indexing"],
  IT443: ["Image sampling, quantization, resizing, and image-processing systems", "Point operations, spatial and frequency-domain filters, image transforms, noise reduction, and restoration", "Segmentation, classification accuracy, morphological operations, and applications"],
  AI312: ["Object-oriented and structured knowledge representation, ontologies, domain knowledge, and social context", "Logic programs, abductive and qualitative reasoning, and constraint satisfaction", "Representing and reasoning about actions, planning, abstraction, reformulation, and approximation"],
  AI447: ["AI and machine learning for cybersecurity, threat detection, botnets, intrusion, malware, phishing, and fraud", "Deep packet inspection, active authentication, and penetration-testing tools and techniques", "Big data and decision-making, AI in politics, and the future of AI in cybersecurity"],
  DS323: ["Dynamic programming, multistage decisions, recursive equations, state variables, and forward and backward recursion", "Markov chains and decision processes, random walks, Poisson processes, and birth and death processes", "Single-stage and multistage queues, queueing networks, case studies, and solver software"],
  IS442: ["Geographic information systems: concepts, principles, identification, and evaluation", "Geographic and non-geographic environments, and introductory and advanced GIS programming tools and devices"],
  IS434: ["The evolution of client–server computing and the design of distributed applications", "Service-orientation standards, XML and database APIs, XML databases and XQuery, directory services, application servers, and registries", "Enterprise security and configuration, and design of distributed systems with multiple tiers"],
  CS341: ["Computer and operating-system structures, components, services, interrupts, and virtual machines", "Processes, threads, process management, and CPU scheduling", "Memory and virtual memory, file systems, and disk scheduling"],
  CS463: ["Language models, text classification, information retrieval and extraction", "Morphology, lexicons, grammars, parsing, and semantic interpretation", "Machine translation, including statistical approaches"],
  DS251: ["Management history, decisions, planning, strategic plans, and planning tools", "Organizing and managing people, leadership, control, production, and quality", "Service management, risk, and economic analysis"],
  AI433: ["Cognitive robotics, sense–plan–act architecture, and deliberative, reactive, and hybrid systems", "Symbolic planning and PDDL, bioinspired controllers, behavior-based architectures, neural networks, and learning", "Human–robot interaction, including nonverbal interaction"],
  AI322: ["Data and models, generative and discriminative models, Bayesian decision theory, and performance evaluation", "Training parametric models using maximum-likelihood and maximum a posteriori estimation, and expectation-maximization with latent variables"],
  CS473: ["Parallel-computing design: synchronization, scheduling, job allocation and partitioning, and dependency analysis", "Mapping and evaluating parallel algorithms, shared-memory and message-passing models", "Bandwidth and latency limits, latency-hiding techniques, and power-aware computing and communication"],
  IS415: ["Cloud storage and databases, relational and NoSQL systems, the CAP theorem, database as a service, and virtualized servers", "Partitioning, concurrency, replication, scalable management, and dynamic provisioning", "MapReduce queries, HDFS, and data locality in the cloud"],
  IT314: ["Microcontroller components: processor core, memory, digital and analog I/O, interrupts, timers, and communication interfaces including SCI, SPI, and IIC", "Development, assembly-language programming, and debugging", "Hardware interfaces including switches, keypads, potentiometers, phototransistors, position and numeric displays, multiplexing, loads, and motors"],
  DS424: ["Vector optimization, utility theory, and goal programming", "Interactive and evolutionary methods for multiple objectives, supported by case studies and solver software"],
  DS425: ["Graph theory, network representations, and network transformations", "Shortest-path, maximum-flow, and minimum-cost-flow algorithms, generalized networks, and combinatorial network models", "Case studies and algorithm implementation across operations research, computing, and engineering"],
  DS414: ["Strategic games, rationality, dominance, and bargaining", "Cooperative and non-cooperative games, incomplete information, repeated games, and evolutionarily stable strategies", "Case studies and implementation of game-theoretic settings"],
  AI443: ["Biometric systems, performance evaluation, image processing, and edge detection", "Fingerprint, face, iris, hand-shape, and voice recognition, and multimodal systems", "Biometric security, identity science technology, and privacy"],
  AI424: ["Bandit problems, online learning, Markov decision processes, returns, and value functions", "Solution methods including dynamic programming, Monte Carlo learning, and temporal-difference learning"],
  AI331: ["Dualism, cognitive architectures, layers of mental activity, and common sense", "Behaviorism, mind–brain identity theory, machine functionalism, and classical AI"],
  AI313: ["Intelligent agents, search-based planning, complex tasks, and action under uncertainty", "Algorithmic, game-theoretic, and logical foundations; multiagent architectures and communication", "Cooperative problem solving, collaborative plans, multiagent learning, distributed decisions, and multi-robot applications"],
  DS342: ["Designing, building, verifying, and testing predictive models for data-driven decisions", "Pattern discovery and clustering, including partitioning, hierarchical, and density-based methods", "Data preparation, analysis, learning, modeling, and selection of predictive or descriptive models"],
  CS464: ["Semantic Web concepts, descriptive logic, and describing resources with RDF", "Ontology development, OWL and its API, rule interchange, and query languages", "Semantic portals and applying Semantic Web technologies to the social web"],
  IS416: ["Parallel database architectures, data placement, algorithms, and implementation", "Distributed database architecture and design, query processing, multidatabase systems, and peer-to-peer systems", "Distributed transaction management, concurrency control, deadlocks, and recovery"],
  IS445: ["The information-systems audit process and IT governance and management", "Information-systems acquisition, development, and implementation"],
  IT432: ["Communication concepts, optical circuit, packet and burst switching, and passive optical networks", "RFID, Internet of Things technologies, wireless communication, and 3G, 4G, and 5G", "Recent trends in communication technologies"],
  AI441: ["The history of robotics, actuators, locomotion, and manipulation", "Sensors and navigation using sensors and odometry", "Workspace decomposition, graph search, configuration spaces, and obstacles"],
  HU114: [
    "Psychology research methods and the neurobiological foundations of behavior, learning, memory, and personality",
    "Perception, development, motivation, emotion, and the effects of stress on well-being",
    "Abnormal behavior, pathology, therapy, and social psychology, including communication and attitudes",
    "Applying psychological principles to work, relationships, and the self",
  ],
  HU115: [
    "Sociological perspectives: structural functionalism, symbolic interactionism, and conflict theory. Types of society range from tribal and agrarian to industrial and post-industrial",
    "Culture, social networks and institutions, socialization, education, religion, and deviance",
    "Race and ethnicity, social class, gender identity, and the social construction of the family",
    "Community health, social processes and change, social problems, and social demography",
  ],
  MA111: [
    "Functions, limits, and continuity. Differentiation through the chain rule, differentials, implicit and parametric methods, higher derivatives, and Leibniz’s theorem",
    "Rolle’s theorem and the mean value theorem, Taylor and Maclaurin series, and indeterminate forms with L’Hôpital’s rule",
    "Maximum and minimum values, curve sketching, antiderivatives, and standard integration",
    "Analytic and solid geometry, including straight lines and conic sections",
  ],
  MA113: [
    "Integration techniques, definite and improper integrals, and the fundamental theorem of calculus. Applications include areas between curves, solids of revolution, arc length, and surfaces of revolution",
    "Partial differentiation, multiple integrals, and line and surface integrals",
    "First-order differential equations and second- and higher-order linear ordinary differential equations",
    "Sequences and infinite series, including convergence and divergence tests, alternating series, and power series",
  ],
  CS432: [
    "Regular languages and expressions, their properties and proofs, and deterministic and nondeterministic finite automata",
    "Converting regular expressions to finite automata, converting deterministic automata to nondeterministic automata, and converting finite automata to regular expressions",
    "Context-free grammars, pushdown automata, and parsing",
    "Turing machines and complexity theory",
  ],
  HU112: [
    "Ethical decision-making in computing and engineering, including legal, regulatory, and policy considerations",
    "Privacy, confidentiality, computer crime, software piracy, and professional codes and responsibilities",
    "The impact of computers on society",
  ],
  HU123: [
    "Marketing fundamentals: the marketing process, customer and competitor analysis, business research, forecasting, and lessons from practice",
    "Trend analysis across economic, social, political, environmental, and technological factors, along with technology assessment and presentation skills",
    "Sales, advertising, customer satisfaction, branding, product portfolios, pricing, international operations, and global trade",
    "Customer relationships, social responsibility, marketing ethics, and the role of business models and technology in implementing e-commerce",
  ],
  IT111: [
    "Electrical circuits and circuit analysis: Coulomb’s and Gauss’s laws, Kirchhoff’s laws, and the role of capacitors, resistors, and inductors",
    "Three-phase circuits and transformers, semiconductor devices, PN-junction diodes, and bipolar junction and field-effect transistors",
    "Filters, power supplies, rectification, amplifiers, integrated circuits, and VLSI",
  ],
  CS214: [
    "Built-in and abstract data types, including stacks, queues, linked lists, binary trees, binary search trees, balanced trees, simple graphs, and hash tables",
    "Asymptotic analysis of quadratic, subquadratic, and linear sorting algorithms, including quicksort, merge sort, heapsort, insertion sort, selection sort, and counting sort",
    "Searching algorithms and hashing",
  ],
  IT417: [
    "Embedded software development and debugging using assembly language, a high-level language, or both",
    "Digital interfaces: parallel and synchronous or asynchronous serial communication, general-purpose I/O, timers, and modules such as UART, SPI, I²C, and CAN",
    "Analog interfaces for sensors and actuators using analog-to-digital and digital-to-analog converters",
    "Mobile and wireless embedded system architectures, including short-range links (Bluetooth and IEEE 802.15.4) and longer-range connectivity using cellular or Ethernet",
  ],
  DS312: [
    "Computer-based decision support: problem-solving, decision-making, and systems driven by data, models, or knowledge",
    "Modeling languages, model selection, integration, and execution, from requirements analysis and system design through the development lifecycle",
    "Integrated decision support in practice through case studies, software tools, and integrated packages",
    "Futures studies and strategic foresight, including scenarios, environmental scanning, and the futures wheel",
  ],
  DS455: [
    "Estimating and comparing economic outcomes of alternatives and assessing project feasibility with mathematical methods",
    "Time value of money, interest rates, depreciation, replacement, economic life, present value, rate of return, payback period, and the supply and demand for financing",
    "Private and social costs, secondary and intangible benefits and costs, benefit–cost models, economic risk analysis, and optimization",
  ],
  HU121: [
    "Economic concepts and the central problem of allocating scarce resources",
    "Demand and utility, production and costs, and the firm’s pricing decisions",
    "Economics applied to education, science and technology, and automation and computerization",
  ],
  HU116: [
    "Comparative politics: political development, democratization, revolution, and political culture",
    "Comparing political and electoral systems, parties, interest groups, parliaments, governments, and public administration across countries",
    "Policy processes, political economy, and internationalization",
  ],
  HU117: [
    "The definition and historical development of human rights, including cultural relativism and universal standards",
    "Personal, political, civil, social, and economic rights, and the role of international organizations",
    "Business, global economic restructuring, human-rights monitoring, and violations",
  ],
  HU124: [
    "Forms and levels of thinking, the skills and criteria of critical thinking, and common errors in reasoning",
    "Evaluating arguments, detecting logical fallacies, and applying critical and logical thinking to problems and decisions",
    "Critical reading and evaluating news, opinions, propaganda, and other mass-media messages",
  ],
  HU225: [
    "Entrepreneurship, entrepreneurial ideas and their sources, and the characteristics and qualifications of entrepreneurs",
    "Choosing a business area, preparing a feasibility study and business plan, and managing a project",
    "Organizations that support and incubate entrepreneurial projects",
  ],
  MA112: [
    "Functions, relations, sets, and elementary proof techniques",
    "Boolean algebra, propositional and digital logic, and elementary number theory",
    "Fundamentals of counting and the discrete mathematics used in computer science",
  ],
  MA214: [
    "Matrix properties and operations, systems of linear equations, eigenvalues, similarity, and the Cayley–Hamilton theorem",
    "Real and complex Fourier series, half-range and quarter-range expansions, and the Fourier integral transform",
    "Laplace and inverse Laplace transforms, including their properties and applications",
  ],
  ST222: [
    "Sampling distributions and the central limit theorem",
    "Point and interval estimation for population means and variances, including maximum-likelihood and method-of-moments estimation",
    "Hypothesis tests for one and two populations, chi-square tests, and introductory correlation and regression",
  ],
  CS111: [
    "Computer and information-system fundamentals, computer types, hardware and software, and data representation and number systems",
    "Networking and Internet fundamentals",
    "Problem solving and algorithm development, including flowcharts, algorithm representation, and stepwise refinement",
  ],
  CS112: [
    "Structured problem solving with decisions, repetition, top-down design, and stepwise refinement",
    "Procedures and functions, arrays and strings, pointers, and recursion",
  ],
  CS213: [
    "Object-oriented programming and design through abstraction, classes, encapsulation, inheritance, and polymorphism",
    "Algorithm analysis and introductory searching and sorting techniques",
  ],
  CS251: [
    "The software crisis, software process models, and agile development",
    "Requirements engineering and use cases, design principles and UML, tools and methods, and introductory design patterns",
    "Introductory and unit testing, and version control",
  ],
  DS211: [
    "Defining decision problems, formulating models, and planning analysis, solution, and implementation",
    "Linear and integer programming, networks, project management, and simulation, including solutions with relevant software",
    "Decision-support systems, computer modeling languages, applications, and integrated software packages",
  ],
  IT212: [
    "Logic states, number systems, Boolean algebra, logic gates, and truth tables",
    "Combinational logic: minimization, multiplexers and demultiplexers, encoders and decoders, arithmetic circuits, comparators, programmable logic arrays, memories, medium-scale integration, logic families, and tri-state devices",
    "Sequential logic: flip-flops, monostable multivibrators, latches, registers, and counters",
  ],
  IT221: [
    "Computer networking, Internet fundamentals, and the Internet Protocol",
    "Socket programming, TCP and UDP, FTP and SMTP, peer-to-peer applications, and DNS",
  ],
  CS321: [
    "Algorithm analysis and computational complexity",
    "Design techniques: divide and conquer, backtracking, greedy methods, and dynamic programming, with examples including searching, sorting, matrix multiplication, shortest paths, and optimal search trees",
    "NP-hard and NP-complete problems",
  ],
  CS316: [
    "Dynamic optimality and the memory hierarchy, hashing, dynamic graphs, and searching large text collections",
    "Indexing unstructured data with B-trees, B+ trees, and B* trees",
  ],
  CS322: [
    "Programming-language paradigms and implementation, including declarative and functional programming",
    "Syntax and semantics: BNF notation, parse trees, denotational and operational semantics, names, binding, lifetime, and scope",
    "Data types and type checking, expressions and assignment, subprograms and parameter passing, lambda expressions, and concurrency",
  ],
  CS331: [
    "Computer organization, processor, memory, and peripheral design, levels of abstraction, and the hardware–software interface",
    "Instruction-set architecture, processor datapaths and control, pipelining, and performance-oriented design",
    "Parallel-computing paradigms, architectures, programming, and power- and energy-aware computing",
    "Tools and simulation for computer design and performance evaluation",
  ],
  CS342: [
    "Operating systems for mobile devices, multicore and parallel systems, and distributed systems",
    "Operating-system support for Internet-scale computing and cloud systems",
  ],
  CS361: [
    "Knowledge representation through predicate calculus, structured representations, and networks",
    "State-space search, including simple and heuristic search",
    "Reasoning with uncertain or incomplete knowledge and constraint-satisfaction problems",
  ],
  CS371: [
    "The need for parallel processing, limits of uniprocessors, parallel architectures, and design methods",
    "Communication networks and programming models for parallel computers, performance evaluation, and parallelizing techniques and algorithms",
    "Resource management in parallel and distributed systems",
  ],
  IT351: [
    "Information theory, entropy, Shannon’s theorem, and data-compression approaches, including dictionary methods",
    "Huffman, arithmetic, quantization, predictive, and transform coding, including the discrete cosine transform",
    "Color-image and JPEG compression, video and MPEG compression, and motion estimation and compensation",
  ],
  IT361: [
    "Graphics systems and raster algorithms for drawing lines, circles, and ellipses, filling areas and polygons, and clipping",
    "Two-dimensional transformations, including translation, rotation, scaling, and composite transformations",
    "Three-dimensional object representation, projections, modeling and transformations, and viewing with a camera model",
  ],
  CS423: [
    "Compiler foundations, lexical analysis, and regular expressions",
    "Context-free grammars, top-down, predictive, LR, and shift-reduce parsing, and semantic analysis",
    "Intermediate-code and machine-code generation, and code optimization",
  ],
  CS462: [
    "Regression and classification with linear, polynomial, and logistic regression, regularization, and machine-learning system design",
    "Naive Bayes, support-vector machines, and decision trees",
    "Unsupervised learning, recommender systems, application examples, and a project",
  ],
  CS472: [
    "Distributed-systems foundations and the history, characteristics, and advantages of cloud computing",
    "Cloud service and deployment models, including IaaS, PaaS, and SaaS, plus virtualization, migration, and resource management",
  ],
  CS434: [
    "MapReduce, clustering high-dimensional data, predictive analytics, and dimensionality reduction",
    "Machine-learning analysis of large graphs, including social networks, and technologies for extracting properties from large datasets",
  ],
  CS435: [
    "Bioinformatics foundations: genomes, proteins, biological databases, and motifs",
    "DNA replication, motif finding, pairwise and multiple sequence alignment, and genome assembly",
    "Microarray gene-expression databases and analysis, and genome compression",
  ],
  CS436: [
    "Mobile devices, systems, and operating systems",
    "Mobile application development using sensors and device controllers, and integration with embedded and Internet-of-Things systems",
    "A mobile-development project",
  ],
  CS453: [
    "Software quality, quality culture, error prevention, inspections, and reviews",
    "Testing for verification and validation, and the distinction between process and product assurance",
    "Quality standards, assurance practices, problem analysis, and reporting",
  ],
  CS454: [
    "Security implications of software design, programming languages, operating systems, databases, and platforms",
    "Software vulnerabilities such as buffer overflows and race conditions, software auditing, and proving software properties",
    "Open-source and closed-source development and their security considerations",
  ],
  CS455: [
    "Human factors and psychology in human–computer interaction, usability principles, and interaction design",
    "Interface elements and interaction techniques, including command languages, menus, windows, icons, errors, and response time",
    "User models, interface evaluation, prototyping and iterative refinement, and natural-language and voice interfaces",
  ],
  CS456: [
    "Design patterns, frameworks, architectures, middleware, and component-based design for distributed systems",
    "Design metrics, measurement, software quality attributes, and internal quality and complexity",
    "Design evaluation and evolution, reengineering, and reverse engineering",
  ],
  CS457: [
    "Novel software-engineering topics selected as technology and the field develop",
  ],
  IT352: [
    "Feature extraction using geometric, statistical, transform-based, and texture-based approaches",
    "Feature selection and reduction techniques",
    "Linear discriminant analysis and Bayesian, neural-network, and hidden Markov model classifiers",
    "Similarity measures and introductory clustering methods",
  ],
  IT463: [
    "Three-dimensional modeling and rendering",
    "Keyframing and interpolation, hierarchical animation, camera and light animation, and special effects",
    "Digital animation techniques, recording, and production planning",
  ],
  IS443: [
    "Information-systems quality assurance concepts, standards, techniques, guides, and frameworks",
    "Software architecture and development practices, including TOGAF 9.1",
    "Information-systems governance and management, quality attributes, metrics and KPIs, ITIL, and CMMI",
  ],
  IT445: [
    "Image pyramids, subband coding, the Haar transform, multiresolution theory, wavelet transforms and packets, and their applications in image processing",
    "Image formation and color systems, including pseudo-color and full-color image processing",
    "Methods for representing and describing objects and regions, thresholding, image aliasing, and fuzzy image processing",
    "Integral images, real-time image classification, and watermarking methods",
  ],
  DS313: [
    "Evolutionary and fuzzy computation applied to real-world optimization problems",
    "Heuristic methods: ant algorithms, genetic algorithms, tabu search, and simulated annealing",
    "Comparing method advantages and limitations, selecting an approach for a problem, and implementing computational-intelligence techniques",
  ],
  DS343: [
    "Bayesian data analysis, inference, and networks",
    "Formulating and testing hypotheses, and reasoning and making decisions under uncertainty",
  ],
  DS433: [
    "Agent-based modeling and complex adaptive systems, including agents, their internal structures and interactions, simulation environments, and model validation",
    "System behavior including feedback loops, externalities, nonlinearity, chaos, self-organization, emergent properties, resilience, and robustness",
    "Schemata and cellular automata, with case studies and agent-based modeling applications and implementations",
  ],
  IT342: [
    "Discrete-time signals and linear time-invariant systems, including constant-coefficient difference equations",
    "Discrete-time Fourier transforms and theorems, z-transform properties and region of convergence, and the inverse z-transform",
    "Discrete Fourier series and transforms, sampling continuous-time signals, and reconstructing a band-limited signal from samples",
    "Block diagrams and signal-flow graphs; IIR and FIR structures; IIR design from continuous-time filters; FIR windowing and optimum approximation",
  ],
  IS438: [
    "How organizations use information technology to improve quality and productivity, and management frameworks for IT",
    "Cases on IT innovation and organizational challenges in large corporations, small businesses, and international contexts",
    "Advances in management information systems and adapting IT to different cultural settings",
  ],
  DS331: [
    "Simulation as an experimental modeling tool for problem solving and decision support, including stochastic discrete-event models",
    "Designing simulation studies using event-based, activity-based, and process-based models; input analysis; time-advance mechanisms; and model verification and validation",
    "Output analysis and statistical methods for simulation experiments, random-number generation and sampling, and simulation software",
    "Implementing simulation models in mathematical, industrial, and business applications",
  ],
  DS352: [
    "Operations and supply-chain decisions involving product and service design, quality, process and capacity, and facility location and layout",
    "Scheduling and inventory management, with case studies and operations-management software",
  ],
  DS415: [
    "Decision-making under certainty, risk, and uncertainty using decision tables, decision trees, and sequential analysis",
    "Opportunity loss, one-time decisions, expected value of information, and conditional probability",
    "Risk management, uncertainty measurement, probability assessment, risk attitudes, decision comparisons and rankings, case studies, and software",
  ],
  DS344: [
    "Data cleaning, parsing, and extraction, and the use of analytics tools with data from different sources",
    "Predictive methods including multiple and logistic regression, ARIMA, decision trees, and neural networks",
    "Time-series forecasting from goal setting and visualization through modeling, evaluation, deployment, and interpretation",
  ],
  DS453: [
    "Crisis-management principles and identifying, preventing, and controlling crisis situations",
    "Identifying risks that may trigger a crisis and developing, assessing, and evaluating contingency plans",
    "Case studies, applications, and crisis-management software",
  ],
  DS454: [
    "The service sector’s role in the international economy and the management of service organizations",
    "Decision-making, service-system design and management, service marketing and quality, service portfolios, and capacity management",
  ],
  DS456: [
    "Project-management principles and techniques for defining projects, planning scope, and scheduling work",
    "Managing resource constraints and project risks, and using integrated planning, scheduling, and control systems",
    "Case studies and project-management software",
  ],
  IS414: [
    "Big data fundamentals: characteristics, sources, applications, data science, and the analytics lifecycle",
    "Infrastructure and tools: virtualization, cloud computing, the Hadoop ecosystem (including Hive, Pig, and Spark), MapReduce, and R for querying and analyzing large datasets",
    "Data models and applications: relational versus NoSQL databases, graph databases for big data and social networks, machine learning for big data analytics, and recommender systems",
  ],
  IS446: [
    "The role of enterprise resource planning (ERP) and the challenges of managing information systems in an organization",
    "How ERP uses relational databases to connect accounting, sales, procurement, and inventory management",
    "Benefits and challenges of ERP solutions, and how to analyze operational data",
  ],
  ST121: [
    "Statistical foundations: types of data and statistics, populations and samples, and levels of measurement",
    "Describing and exploring data through frequency tables, visual displays, and numerical measures",
    "Probability rules, conditional probability, the law of total probability, and Bayes’ rule; random variables and their distributions",
    "Discrete distributions: binomial, Poisson, negative binomial, geometric, and hypergeometric. Continuous distributions: normal and exponential",
  ],
  IS231: [
    "Internet fundamentals and front-end development with HTML, CSS, and JavaScript",
    "Back-end platforms (J2EE and PHP), content management systems (Drupal and Joomla), and frameworks (Laravel and Symfony)",
  ],
  IT426: [
    "Internet structure and core protocols, including TCP and IP",
    "Application-layer protocols (DHCP, DNS, HTTP, SMTP, POP, and IMAP) and the basics of socket and thread programming",
  ],
  IS313: [
    "Data warehouse architecture, characteristics, tools, and their role in decision support",
    "Warehouse design and querying: dimensional models, data cubes, star and snowflake schemas, and MDX",
    "Applications in sales, inventory, education, health, and transportation",
  ],
  IS333: [
    "Model–view–controller (MVC) architecture and J2EE development, including sessions, security, and data connectivity",
    "Front-end development: advanced JavaScript, AJAX, jQuery, and AngularJS",
    "Java frameworks: Spring, Hibernate, and JavaServer Faces (JSF)",
  ],
  IS312: [
    "Database system architectures, transaction management, concurrency control, recovery, and security",
    "Query processing and optimization, advanced SQL, stored procedures, and triggers",
  ],
  IS341: [
    "Business process management and the process lifecycle, including modeling with BPMN and Petri nets",
    "Model correctness, simulation, process instantiation semantics, and mapping BPMN models to BPEL",
  ],
  IS422: [
    "Data exploration and preprocessing, including summary statistics, visual displays, and measures of similarity and dissimilarity",
    "Finding and evaluating frequent patterns, associations, and correlations, alongside clustering, classification, and prediction",
  ],
  CS352: [
    "Software architecture, including service-oriented styles and advanced design patterns",
    "Software quality assurance through reviews and testing, plus refactoring, configuration management, evolution, and maintenance",
  ],
};

export function summarizeCourse(course: Course) {
  return summaries[course.code] || course.description || "No description provided for this course.";
}

export function organizeTopics(source: string, code?: string) {
  const finish = (topic: string) => {
    const clean = topic.trim().replace(/\s+/g, " ").replace(/[.;]+$/, "");
    return clean ? `${clean}.` : clean;
  };
  if (/^This course aims at introducing students to (?:novel|interesting) topics/i.test(source.trim()) || /^Topics which are not included in the curriculum/i.test(source.trim())) return [];
  if (code && /^TR30[1-5]$/.test(code)) return [];
  if (code && editedTopics[code]) return editedTopics[code].map(finish);
  if (code && /^(AI|CS|DS|IS|IT)498$/.test(code)) {
    return [
      "First semester: students form groups, select a project proposed by the department, and analyze the underlying problem",
      "Second semester: groups design and implement the project",
    ].map(finish);
  }

  const cleaned = source
    .replace(/\s+/g, " ")
    .replace(/\bState apace\b/gi, "State space")
    .replace(/\bColumb's law\b/gi, "Coulomb's law")
    .replace(/\bRolle's theorem\b/gi, "Rolle’s theorem")
    .replace(/\bLeibentiz theorem\b/gi, "Leibniz’s theorem")
    .replace(/\bParities\b/g, "Parties")
    .replace(/\bEdward do Bono\b/g, "Edward de Bono")
    .replace(/\bMind mapping\b/g, "mind mapping")
    .replace(/\bwhich are not included in the curriculum and seems to be needed\b/g, "that are needed but are outside the curriculum")
    .replace(/\bThis course aims at introducing students to\b/gi, "The course introduces")
    .replace(/\s+\.\.\./g, "…")
    .replace(/\.{4,}/g, "…")
    .replace(/\s+([,.;:])/g, "$1")
    .trim();

  const topics = cleaned
    .split(/\s+-\s+|\s*[–—;]\s*|(?<!\be\.g\.)(?<!\bi\.e\.)(?<!\betc\.)(?<=[.!?])\s+(?=[A-Z])/i)
    .map((topic) => topic.trim().replace(/[.;]+$/, ""))
    .filter(Boolean);
  const boundaries = new Set(code ? groupBoundaries[code] : undefined);
  const outline: string[] = [];
  let group = "";
  let depth = 0;
  for (const [index, topic] of topics.entries()) {
    if (group && depth === 0 && (boundaries.size === 0 || boundaries.has(index))) {
      outline.push(group);
      group = "";
    }
    if (!group) {
      group = topic.replace(/^[a-z](?=[a-z])/u, (first) => first.toUpperCase());
    } else {
      const previous = topics[index - 1];
      const isComplex = /[,:]/.test(previous) || /[,:]/.test(topic);
      group += (depth === 0 && isComplex && /^[A-Z]/.test(topic) ? "; " : ", ") + topic;
    }
    depth = Math.max(0, depth + (topic.match(/\(/g)?.length ?? 0) - (topic.match(/\)/g)?.length ?? 0));
  }
  if (group) outline.push(group);
  return outline.map(finish);
}

