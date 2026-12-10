/* ============================================================
   CRAM MODE - content data
   Built from the class materials in this session:
   Oracle II (DBMS), Oracle III (MySQL), Oracle IV (PHP),
   EAPP (Outlining / Critical Writing / Concept Paper),
   PE (Camping / Outdoor Recreational Skills).
   ============================================================ */

window.REVIEW_DATA = {
  schedule: [
    { start: "06:00", end: "07:15", subjectId: "oracle2" },
    { start: "07:15", end: "08:15", subjectId: "eapp" },
    { start: "08:15", end: "09:15", subjectId: "pe" },
    { start: "09:15", end: "09:30", break: true },
    { start: "09:30", end: "10:45", subjectId: "oracle3" },
    { start: "10:45", end: "12:00", subjectId: "oracle4" }
  ],

  subjects: [
    /* ==========================================================
       ORACLE II - DATABASE MANAGEMENT SYSTEMS
       ========================================================== */
    {
      id: "oracle2",
      name: "Oracle II",
      subtitle: "Database Management Systems",
      tag: "DBMS",
      mark: "II",
      color: "#E8552F",
      time: "6:00 - 7:15",
      notes: [
        {
          title: "Database vs DBMS",
          kicker: "The basics",
          bullets: [
            "A database is a structured collection of related facts and figures.",
            "A DBMS is the software that interacts with users and applications to manage that data.",
            "An RDBMS (like MariaDB) stores data in tables that are linked by relationships and keys."
          ]
        },
        {
          title: "What a modern DBMS gives you",
          kicker: "Characteristics",
          bullets: [
            "Reduced redundancy (less duplicate data) and normalization.",
            "Data-application independence: the way data is stored can change without breaking applications.",
            "Entity representation: real-world objects (Book, Author) become entities with attributes.",
            "Relation-based tables: data lives in tables linked by relationships.",
            "ACID properties: transactions are Atomic, Consistent, Isolated and Durable.",
            "Isolation of data and application, multiple views, multiuser and concurrent access, security, and a declarative query language (SQL)."
          ]
        },
        {
          title: "Three hats, one database",
          kicker: "Roles",
          bullets: [
            "Administrator: grants permissions, upgrades the DBMS, handles licenses and backups, enforces security (profiles, password policies), monitors resources and storage.",
            "Designer: drafts entity-relationship diagrams, defines entities and attributes, normalizes tables, writes constraints, and sets up views for different departments.",
            "End user: runs queries and reports, uses prebuilt dashboards, and consumes the data day to day."
          ]
        },
        {
          title: "DBMS vs RDBMS",
          kicker: "LAS 8",
          bullets: [
            "Storage: the handout says a DBMS stores data as a file, while an RDBMS stores data in the form of tables.",
            "Structure: a DBMS may store data in navigational or hierarchical form; an RDBMS is tabular, with column headers and rows of corresponding values.",
            "Users: the handout describes a DBMS as single-user, while an RDBMS supports multiple users.",
            "ACID: an RDBMS is consistent and well structured and obeys ACID; a DBMS may not follow the ACID model, which can create inconsistencies.",
            "Normalization and redundancy: an RDBMS can be normalized, and keys and indexes prevent redundancy; a DBMS does not support normalization and redundancy is common.",
            "Relationships and access: RDBMS tables relate through foreign keys and are queried with SQL; a DBMS has no relationships and data elements must be accessed individually.",
            "Security: the handout says a DBMS has no security, while an RDBMS has multiple security levels, with log files at OS, command and object level.",
            "Examples: a file system, XML and the Windows Registry are DBMS examples; MySQL, Oracle and SQL Server are RDBMS examples."
          ]
        },
        {
          title: "DBMS architecture",
          kicker: "From the DBMS handout",
          bullets: [
            "The design of a DBMS depends on its architecture, which can be centralized, decentralized or hierarchical, and single-tier or multi-tier.",
            "An n-tier architecture divides the system into related but independent modules that can each be modified, altered or replaced.",
            "1-tier: the user sits directly on the DBMS and changes apply directly to it. It has no handy tools for end users, and designers and programmers often prefer it.",
            "2-tier: an application is required to access the DBMS. The application tier is entirely independent of the database in operation, design and programming.",
            "3-tier: separates tiers based on the complexity of users and how they use the data. It is the most widely used architecture."
          ]
        },
        {
          title: "The ER model",
          kicker: "Conceptual design",
          bullets: [
            "The ER model defines the conceptual view of a database. It works around real-world entities and their associations, and is a good option for designing at view level.",
            "An entity is a real-world object, animate or inanimate, that is easily identifiable. In a school database: students, teachers, classes, courses.",
            "Entities have attributes or properties that give them their identity.",
            "An entity set is a collection of similar types of entities (all students, all teachers). Entity sets need not be disjoint."
          ]
        },
        {
          title: "Keys",
          kicker: "Identity",
          bullets: [
            "A key is an attribute or collection of attributes that uniquely identifies an entity among an entity set.",
            "Super key: a set of one or more attributes that collectively identify an entity.",
            "Candidate key: a minimal super key. An entity set may have more than one.",
            "Primary key: the candidate key chosen by the database designer to uniquely identify the entity set."
          ]
        },
        {
          title: "Attributes",
          kicker: "ER diagram symbols",
          bullets: [
            "Attributes are properties of entities, drawn as ellipses connected to their entity rectangle.",
            "Composite attributes are split into a tree of ellipses.",
            "Multivalued attributes use a double ellipse.",
            "Derived attributes use a dashed ellipse."
          ]
        },
        {
          title: "Relationships & cardinality",
          kicker: "ER diagram symbols",
          bullets: [
            "Relationships are diamond-shaped boxes with the name inside. Participating entities are connected to them by lines.",
            "A relationship where two entities participate is a binary relationship.",
            "Cardinality is the number of instances of an entity from a relation that can be associated with the relation: 1:1, 1:N, N:1, M:N.",
            "Total participation (each entity is involved) is drawn with double lines; partial participation uses single lines.",
            "Cardinality in plain words: 1:1 one student has one student ID; 1:N one teacher handles many classes; N:1 many employees belong to one department; M:N many students join many courses.",
            "Read an ER diagram outside-in: rectangles are entities, ellipses are attributes, diamonds are relationships, and the lines from a diamond tell you which entities participate."
          ]
        }
      ],
      terms: [
        { term: "Database", def: "A structured collection of related facts and figures." },
        { term: "DBMS", def: "Software that interacts with users and applications to manage data." },
        { term: "RDBMS", def: "A database system that stores data in relation-based tables linked by keys." },
        { term: "ACID", def: "Atomicity, Consistency, Isolation, Durability: guarantees for transactions." },
        { term: "Redundancy", def: "Duplicated data; a modern DBMS reduces it through normalization." },
        { term: "Data-application independence", def: "Storage can change without affecting how applications use the data." },
        { term: "Entity representation", def: "Modeling real-world objects as entities with attributes." },
        { term: "Administrator", def: "Manages permissions, security, backups, upgrades and storage." },
        { term: "Designer", def: "Shapes the schema: ERDs, normalization, constraints and views." },
        { term: "End user", def: "Uses queries, reports and dashboards built on the database." },
        { term: "Normalization", def: "Organizing data to reduce redundancy; per LAS 8, an RDBMS can be normalized while a DBMS does not support it." },
        { term: "Entity", def: "A real-world object, animate or inanimate, that is easily identifiable." },
        { term: "Entity set", def: "A collection of similar types of entities." },
        { term: "Attribute", def: "A property of an entity, drawn as an ellipse in an ER diagram." },
        { term: "Relationship", def: "An association among entities, drawn as a diamond in an ER diagram." },
        { term: "Cardinality", def: "How many instances of an entity can be associated through a relationship (1:1, 1:N, N:1, M:N)." },
        { term: "Super key", def: "A set of attributes that collectively identify an entity in an entity set." },
        { term: "Candidate key", def: "A minimal super key; an entity set may have more than one." },
        { term: "Primary key", def: "The candidate key chosen by the designer to uniquely identify the entity set." }
      ],
      questions: [
        {
          id: "dbms-1", topic: "DBMS Basics",
          q: "What best describes a database?",
          options: ["Software that enforces data rules", "Collection of programs for data analysis", "Structured collection of related facts and figures", "Query language for data retrieval"],
          answer: 2,
          explain: "A database is the organized collection of related data itself. The software that manages it is the DBMS, and the query language is SQL."
        },
        {
          id: "dbms-2", topic: "DBMS Basics",
          q: "Which of the following defines a Database Management System (DBMS)?",
          options: ["A protocol for sharing files across networks", "Software that interacts with users and applications to manage data", "A hardware component for storing backups", "A programming language for building user interfaces"],
          answer: 1,
          explain: "A DBMS sits between the data and its users or applications, handling storage, retrieval, security and concurrency."
        },
        {
          id: "dbms-3", topic: "Characteristics",
          q: "Which characteristic of a modern DBMS ensures that the same data does not need to be stored multiple times?",
          options: ["Data-application independence", "Reduced redundancy", "Declarative query language", "Entity representation"],
          answer: 1,
          explain: "Reduced redundancy means duplicate copies of the same fact are minimized, usually through normalization."
        },
        {
          id: "dbms-4", topic: "Characteristics",
          q: "Data-application independence in a DBMS means:",
          options: ["Users write applications without using SQL", "The way data is stored can change without affecting applications", "Data can only be accessed by approved applications", "Applications must define how data is stored"],
          answer: 1,
          explain: "Independence separates the logical use of data from its physical storage, so storage changes do not break apps."
        },
        {
          id: "dbms-5", topic: "Characteristics",
          q: "A library wants to represent books and authors in its system. Which DBMS feature allows \"Book\" and \"Author\" to be modeled as real-world objects with attributes?",
          options: ["Normalization", "Entity representation", "Declarative query language", "Data integrity constraints"],
          answer: 1,
          explain: "Entity representation models real-world objects as entities with attributes, such as Book(title, isbn) and Author(name)."
        },
        {
          id: "dbms-6", topic: "Characteristics",
          q: "Which DBMS characteristic involves modeling real-world objects in the database design?",
          options: ["Query Language", "Real-world Entity", "Multiuser and Concurrent Access", "Security"],
          answer: 1,
          explain: "Real-world entities are the objects (students, orders, books) that the database models as tables or entities."
        },
        {
          id: "dbms-7", topic: "Characteristics",
          q: "What feature of a DBMS allows data to be stored in tables linked by relationships?",
          options: ["Relation-based Tables", "Isolation of Data and Application", "ACID Properties", "Multiple Views"],
          answer: 0,
          explain: "Relation-based tables organize data in rows and columns, linked through keys and relationships."
        },
        {
          id: "dbms-8", topic: "Characteristics",
          q: "Which set of properties in a DBMS ensures that transactions are Atomic, Consistent, Isolated, and Durable?",
          options: ["Consistency", "ACID Properties", "Query Language", "Multiuser and Concurrent Access"],
          answer: 1,
          explain: "ACID is exactly that set: Atomicity, Consistency, Isolation, Durability."
        },
        {
          id: "dbms-9", topic: "Characteristics",
          q: "Which characteristic enforces the separation between how data is stored and how applications access it?",
          options: ["Isolation of Data and Application", "Less Redundancy", "Multiple Views", "Relation-based Tables"],
          answer: 0,
          explain: "Isolation of data and application keeps the storage layer separate from the programs that use the data."
        },
        {
          id: "dbms-10", topic: "Characteristics",
          q: "Which feature of a DBMS minimizes duplicate data through normalization and rule enforcement?",
          options: ["Query Language", "Less Redundancy", "Security", "Real-world Entity"],
          answer: 1,
          explain: "Less redundancy is the result: normalization removes repeated facts and constraints keep them consistent."
        },
        {
          id: "dbms-11", topic: "Roles",
          q: "A new data analyst joins the team and needs permission to run SELECT queries on sales tables without being able to modify data. Who grants these permissions?",
          options: ["Administrator", "Designer", "End User"],
          answer: 0,
          explain: "Granting and limiting access is an administrator job (user accounts, privileges, security)."
        },
        {
          id: "dbms-12", topic: "Roles",
          q: "The IT department schedules and performs a DBMS software upgrade, ensuring system licenses are valid and backups are complete. Who handles this task?",
          options: ["Administrator", "Designer", "End User"],
          answer: 0,
          explain: "Upgrades, licensing, backups and maintenance of the DBMS belong to the administrator."
        },
        {
          id: "dbms-13", topic: "Roles",
          q: "At the start of the project, someone drafts the entity-relationship diagram, defines entities, their attributes, and how they relate. Who is responsible?",
          options: ["Administrator", "Designer", "End User"],
          answer: 1,
          explain: "The designer shapes the schema: entities, attributes, relationships and constraints."
        },
        {
          id: "dbms-14", topic: "Roles",
          q: "A marketing manager logs in daily to view customer demographics and generate summary charts from prebuilt queries. Who is this?",
          options: ["Administrator", "Designer", "End User"],
          answer: 2,
          explain: "Using reports and dashboards built on the database is the end user role."
        },
        {
          id: "dbms-15", topic: "Roles",
          q: "During database planning, one person identifies which tables need normalization and drafts constraints to eliminate redundancy. Who does this?",
          options: ["Administrator", "Designer", "End User"],
          answer: 1,
          explain: "Normalization and constraint design are schema work, which belongs to the designer."
        },
        {
          id: "dbms-16", topic: "Roles",
          q: "To maintain security, one role creates and enforces user profiles, password policies, and access limitations. Who performs these duties?",
          options: ["Administrator", "Designer", "End User"],
          answer: 0,
          explain: "Security policy enforcement (profiles, passwords, access) is administrator territory."
        },
        {
          id: "dbms-17", topic: "Roles",
          q: "A business analyst uses SQL worksheets to run ad hoc reports on product performance for the executive team. Who represents this role?",
          options: ["Administrator", "Designer", "End User"],
          answer: 2,
          explain: "Running ad hoc queries and reports for business decisions is end user work."
        },
        {
          id: "dbms-18", topic: "Roles",
          q: "Before development begins, someone defines multiple database views tailored for the accounting and HR departments. Who sets up these views?",
          options: ["Administrator", "Designer", "End User"],
          answer: 1,
          explain: "Designing views and how different groups see the data is part of database design."
        },
        {
          id: "dbms-19", topic: "Roles",
          q: "When disk space runs low, one individual monitors database resource usage and reconfigures storage parameters. Who is tasked with this?",
          options: ["Administrator", "Designer", "End User"],
          answer: 0,
          explain: "Monitoring resources, storage and configuration is ongoing administration."
        },
        {
          id: "dbms-20", topic: "Roles",
          q: "A department head logs in to review monthly revenue figures using dashboards built on top of the DBMS. Who is this user type?",
          options: ["Administrator", "Designer", "End User"],
          answer: 2,
          explain: "Consuming dashboards and reports makes this an end user."
        },
        {
          id: "dbms-21", topic: "DBMS vs RDBMS",
          q: "According to LAS 8, how does a DBMS store data?",
          options: ["As a file", "As a table", "As a graph only", "As an encrypted archive"],
          answer: 0,
          explain: "The handout says a DBMS stores data as a file. Examples it gives are a file system, XML and the Windows Registry."
        },
        {
          id: "dbms-22", topic: "DBMS vs RDBMS",
          q: "How does the handout describe the structure of an RDBMS?",
          options: ["Navigational or hierarchical", "Tabular: headers are column names and rows hold corresponding values", "A single flat file with no headers", "Only key-value pairs"],
          answer: 1,
          explain: "An RDBMS uses a tabular structure: the headers are the column names and each row contains the corresponding values."
        },
        {
          id: "dbms-23", topic: "DBMS vs RDBMS",
          q: "Which data structures does the handout attribute to a DBMS?",
          options: ["Tabular and relational", "Navigational or hierarchical", "JSON and XML only", "Columnar and graph only"],
          answer: 1,
          explain: "It says a DBMS stores data in either navigational or hierarchical form, unlike the tabular RDBMS."
        },
        {
          id: "dbms-24", topic: "DBMS vs RDBMS",
          q: "According to LAS 8, which one supports multiple users?",
          options: ["DBMS only", "RDBMS", "Neither", "Both equally"],
          answer: 1,
          explain: "The handout describes a DBMS as supporting a single user only, while an RDBMS supports multiple users."
        },
        {
          id: "dbms-25", topic: "DBMS vs RDBMS",
          q: "Which statement about ACID matches the handout?",
          options: ["A DBMS always obeys ACID", "An RDBMS is consistent, well structured, and obeys ACID", "ACID only applies to flat files", "Neither system can follow ACID"],
          answer: 1,
          explain: "It says relational databases are harder to construct but consistent and well structured, obeying ACID (Atomicity, Consistency, Isolation, Durability). A plain DBMS may not follow ACID and can develop inconsistencies."
        },
        {
          id: "dbms-26", topic: "DBMS vs RDBMS",
          q: "Which model does the handout say can be normalized?",
          options: ["RDBMS", "DBMS", "Both", "Neither"],
          answer: 0,
          explain: "The handout says an RDBMS can be normalized, while a DBMS does not support normalization."
        },
        {
          id: "dbms-27", topic: "DBMS vs RDBMS",
          q: "Per the handout, what keeps an RDBMS from having redundant data?",
          options: ["Keys and indexes", "Manual deletion of duplicates", "Storing data as a file", "Having no relationships"],
          answer: 0,
          explain: "Keys and indexes do not allow data redundancy in an RDBMS, whereas redundancy is common in the DBMS model."
        },
        {
          id: "dbms-28", topic: "DBMS vs RDBMS",
          q: "In an RDBMS, how are tables related to each other according to the handout?",
          options: ["With foreign keys", "With shared file paths", "They are not related", "With spreadsheets"],
          answer: 0,
          explain: "Tables are related with the help of foreign keys. The handout says a DBMS has no relationship between data."
        },
        {
          id: "dbms-29", topic: "DBMS vs RDBMS",
          q: "Which system has multiple levels of security, with log files created at OS, command, and object level?",
          options: ["RDBMS", "DBMS", "Both", "Neither"],
          answer: 0,
          explain: "The handout says an RDBMS has multiple levels of security, while stating that a DBMS has no security."
        },
        {
          id: "dbms-30", topic: "DBMS vs RDBMS",
          q: "How is data accessed in an RDBMS according to LAS 8?",
          options: ["Elements must be accessed individually", "Easily via SQL queries, with multiple elements accessed at once", "Only by reading a flat file", "Through a hierarchical tree only"],
          answer: 1,
          explain: "Data is easily accessed using SQL, and multiple data elements can be accessed at the same time. In a DBMS, elements need to be accessed individually."
        },
        {
          id: "dbms-31", topic: "Architecture",
          q: "In a 1-tier DBMS architecture, what best describes the setup?",
          options: ["The user sits directly on the DBMS and uses it", "A separate application tier accesses the database", "The system is split into three independent modules", "Clients access it over the network through a web server"],
          answer: 0,
          explain: "In 1-tier, the DBMS is the only entity and the user sits directly on it, so changes apply directly to the DBMS. It offers no handy tools for end users, and designers and programmers often prefer it."
        },
        {
          id: "dbms-32", topic: "Architecture",
          q: "Which architecture must have an application through which the DBMS can be accessed?",
          options: ["1-tier", "2-tier", "3-tier", "Hierarchical only"],
          answer: 1,
          explain: "In 2-tier, programmers access the DBMS by means of an application, and that application tier is entirely independent of the database in operation, design and programming."
        },
        {
          id: "dbms-33", topic: "Architecture",
          q: "Which architecture is described as the most widely used to design a DBMS?",
          options: ["1-tier", "2-tier", "3-tier", "Single-tier"],
          answer: 2,
          explain: "3-tier separates tiers based on the complexity of the users and how they use the data, and it is the most widely used architecture."
        },
        {
          id: "dbms-34", topic: "Architecture",
          q: "What does an n-tier architecture do?",
          options: ["Uses a single module for everything", "Divides the system into related but independent modules that can each be modified or replaced", "Requires users to sit directly on the DBMS", "Eliminates the application tier"],
          answer: 1,
          explain: "In n-tier, the whole system is divided into n related but independent modules, each of which can be independently modified, altered, changed or replaced."
        },
        {
          id: "dbms-35", topic: "ER Model",
          q: "What does the ER model define?",
          options: ["The physical storage of the database", "The conceptual view of a database", "The security model", "The network topology"],
          answer: 1,
          explain: "The ER model defines the conceptual view, working around real-world entities and the associations among them. At view level it is a good option for designing databases."
        },
        {
          id: "dbms-36", topic: "ER Model",
          q: "What is an entity in the ER model?",
          options: ["A table row only", "A real-world object, animate or inanimate, that is easily identifiable", "A type of database server", "A query language"],
          answer: 1,
          explain: "In a school database, students, teachers, classes and courses are all entities, and each has attributes that give it identity."
        },
        {
          id: "dbms-37", topic: "ER Model",
          q: "What is an entity set?",
          options: ["A collection of similar types of entities", "A single unique entity", "A group of unrelated databases", "A set of attributes with no entity"],
          answer: 0,
          explain: "An entity set collects similar entities, such as all students of a school. Entity sets need not be disjoint."
        },
        {
          id: "dbms-38", topic: "Keys",
          q: "A super key is:",
          options: ["The smallest possible attribute", "A set of attributes that collectively identify an entity in an entity set", "A foreign key from another table", "Any attribute that can be null"],
          answer: 1,
          explain: "A super key is one or more attributes that together identify an entity."
        },
        {
          id: "dbms-39", topic: "Keys",
          q: "A candidate key is:",
          options: ["Any super key", "A minimal super key", "Another name for the primary key", "A key that allows duplicates"],
          answer: 1,
          explain: "A candidate key is a minimal super key, and an entity set may have more than one candidate key."
        },
        {
          id: "dbms-40", topic: "Keys",
          q: "What is a primary key?",
          options: ["All candidate keys combined", "One of the candidate keys chosen by the designer to uniquely identify the entity set", "A key that allows duplicates", "A key shared by every table"],
          answer: 1,
          explain: "The designer picks one candidate key as the primary key for the entity set."
        },
        {
          id: "dbms-41", topic: "Keys",
          q: "Can an entity set have more than one candidate key?",
          options: ["No, never", "Yes", "Only if it has no primary key", "Only in hierarchical databases"],
          answer: 1,
          explain: "Yes - the handout says an entity set may have more than one candidate key; the primary key is the one the designer chooses."
        },
        {
          id: "dbms-42", topic: "ER Model",
          q: "How are attributes represented in an ER diagram?",
          options: ["Rectangles", "Diamonds", "Ellipses", "Double lines"],
          answer: 2,
          explain: "Every ellipse is one attribute, connected to its entity rectangle. Composite attributes are drawn as a tree of ellipses."
        },
        {
          id: "dbms-43", topic: "ER Model",
          q: "Which symbol depicts a multivalued attribute?",
          options: ["Double ellipse", "Dashed ellipse", "Rectangle", "Diamond"],
          answer: 0,
          explain: "Multivalued attributes are shown with a double ellipse; derived attributes use a dashed ellipse."
        },
        {
          id: "dbms-44", topic: "ER Model",
          q: "Which symbol depicts a derived attribute?",
          options: ["Double ellipse", "Dashed ellipse", "Solid ellipse", "Double line"],
          answer: 1,
          explain: "Derived attributes are shown with a dashed ellipse."
        },
        {
          id: "dbms-45", topic: "Relationships",
          q: "How are relationships represented in an ER diagram?",
          options: ["A diamond-shaped box with the relationship name inside", "An ellipse", "A rectangle", "A dashed line"],
          answer: 0,
          explain: "The diamond holds the relationship name, and each participating entity connects to it by a line."
        },
        {
          id: "dbms-46", topic: "Relationships",
          q: "A relationship where two entities participate is called a:",
          options: ["Unary relationship", "Binary relationship", "Ternary relationship", "Cardinal relationship"],
          answer: 1,
          explain: "Two participating entities make it a binary relationship."
        },
        {
          id: "dbms-47", topic: "Relationships",
          q: "What is cardinality?",
          options: ["The number of attributes in an entity", "The number of instances of an entity from a relation that can be associated with the relation", "The number of tables in a database", "The size of the primary key"],
          answer: 1,
          explain: "Cardinality counts how many instances on one side of a relationship can be associated with instances on the other side."
        },
        {
          id: "dbms-48", topic: "Relationships",
          q: "Which cardinality notation means one-to-many?",
          options: ["1:1", "1:N", "N:1", "M:N"],
          answer: 1,
          explain: "1:N means one instance on the left is associated with more than one instance on the right. N:1 is many-to-one."
        },
        {
          id: "dbms-49", topic: "Relationships",
          q: "Which notation represents many-to-many?",
          options: ["1:1", "1:N", "N:1", "M:N"],
          answer: 3,
          explain: "M:N means more than one instance of an entity on the left and more than one on the right can be associated."
        },
        {
          id: "dbms-50", topic: "Relationships",
          q: "How is total participation represented in an ER diagram?",
          options: ["Dashed ellipse", "Single line", "Double line", "Diamond"],
          answer: 2,
          explain: "Total participation means each entity is involved in the relationship and is drawn with double lines; partial participation uses single lines."
        }
      ]
    },

    /* ==========================================================
       EAPP
       ========================================================== */
    {
      id: "eapp",
      name: "EAPP",
      subtitle: "English for Academic & Professional Purposes",
      tag: "ACADEMIC",
      mark: "EA",
      color: "#D9941B",
      time: "7:15 - 8:15",
      notes: [
        {
          title: "Outlining",
          kicker: "Topic 1",
          bullets: [
            "Outlining is the process of organizing ideas into a structured framework using main points.",
            "It follows the writing process: pre-writing (generating ideas and formats), writing (the first rough draft), and post-writing (revising, rewriting, editing, publishing).",
            "Outlines come in three classifications: topic outline, sentence outline, and paragraph outline.",
            "A table of contents is the structure of the paper; an outline is another form of summary.",
            "An outline arranges ideas from general to specific: main points, then subpoints, then supporting details, usually with indentation and a numbering system.",
            "Writers outline before drafting to test whether the ideas actually support the thesis, and to spot gaps before committing to full paragraphs.",
            "The more detail an outline has, the closer it is to a draft: topic outline (phrases) -> sentence outline (complete sentences) -> paragraph outline (summarized paragraphs)."
          ]
        },
        {
          title: "Critical Writing",
          kicker: "Topic 2",
          bullets: [
            "Critical writing presents an in-depth analysis of a subject or a previously published article, backed by valid resources, with points and counterpoints.",
            "It is challenging and risky because it deals with claims and counterclaims that must be analyzed and evaluated.",
            "The process: examine your reflect (decode the theme, gather features and first impressions), research the subject (credible experts, detailed notes), develop your argument and introduce counterarguments, use reliable and relevant evidence.",
            "Then: write an outline (introduction, supporting paragraphs, antitheses or counterarguments, conclusion), draft the essay (academic style, language tools as signposts), edit and proofread, and cite your references (APA style is suggested).",
            "Evidence is judged on reliability, relevance, and usefulness in the analysis.",
            "\"Critical\" does not mean negative: it means judging a text's claims, evidence, and reasoning carefully before agreeing or disagreeing.",
            "A claim is a statement the writer asks you to accept; a counterclaim challenges it. The essay must answer the counterclaim, not ignore it.",
            "The eight steps in order: examine the material, research the subject, develop the argument and counterarguments, use reliable evidence, write the outline, draft, edit and proofread, then cite references.",
            "The outline's four parts map to the essay: the introduction states the position, the supporting paragraphs defend it, the antitheses answers the other side, and the conclusion resolves it."
          ]
        },
        {
          title: "Elucidating a Concept Paper",
          kicker: "Topic 3",
          bullets: [
            "Formal syntax (genus-species) follows an equation: Term + equating verb = Genus or Class + Differentia.",
            "Term: the word to be defined. Equating verb: \"is\". Genus: the class (not too general) the term belongs to. Differentia: the specific attributes that distinguish it from other members of the class.",
            "Other ways to elucidate: by synonym; by origin or semantic history (how meanings evolve over time); by illustration (examples, diagrams, visual aids); by function (the role something serves in a system).",
            "More ways: by analysis (whole into parts, process into steps, system into levels); by likeness or similarity (degree of resemblance between entities); by analogy or metaphor (compare a complex idea to a familiar one).",
            "Finally: by contrast (the opposite characteristic of the concept compared to another concept) and by negation (describing what it is not).",
            "A concept paper explains one idea before a longer paper is written: what it is, what it does, and why it matters.",
            "Worked example of formal syntax: \"A thermometer is an instrument that measures temperature\" - term (thermometer) + equating verb (is) + genus (instrument) + differentia (that measures temperature).",
            "Choose the method that fits the idea: analogy when the audience needs a familiar bridge, contrast or negation when the concept is best understood against what it is not, and illustration when a diagram says it faster."
          ]
        }
      ],
      terms: [
        { term: "Outline", def: "Ideas organized into a structured framework using main points; also a form of summary." },
        { term: "Topic outline", def: "An outline whose entries are short phrases or topics." },
        { term: "Sentence outline", def: "An outline whose entries are complete sentences." },
        { term: "Paragraph outline", def: "An outline whose entries are summarized paragraphs." },
        { term: "Pre-writing", def: "Stage where the writer generates ideas, formats and plans." },
        { term: "Post-writing", def: "Revising, rewriting, editing and publishing the work." },
        { term: "Critical writing", def: "In-depth analysis backed by valid resources, with points and counterpoints." },
        { term: "Counterargument", def: "The opposing side of a claim, addressed to show a fair study of the issue." },
        { term: "Antithesis", def: "In a critical essay outline, the section that states the counterarguments." },
        { term: "Genus", def: "The class (not too general) to which a term belongs in a formal definition." },
        { term: "Differentia", def: "Specific attributes that distinguish a concept from other members of its class." },
        { term: "Semantic history", def: "The study of how word meanings evolve over time." },
        { term: "Analogy / metaphor", def: "Explaining a complex idea by comparing it to something familiar." },
        { term: "Negation", def: "Elucidating a concept by stating what it is not." }
      ],
      questions: [
        {
          id: "eapp-1", topic: "Outlining",
          q: "What is outlining?",
          options: ["Summarizing a whole text in one sentence", "Organizing ideas into a structured framework using main points", "Writing the final polished draft", "Listing all the references you used"],
          answer: 1,
          explain: "Outlining organizes ideas into a structured framework around main points; it is also described as another form of summary."
        },
        {
          id: "eapp-2", topic: "Outlining",
          q: "Which stage of the writing process is where the writer generates ideas and formats?",
          options: ["Pre-writing", "Writing", "Post-writing", "Publishing"],
          answer: 0,
          explain: "Pre-writing is idea generation and planning. Writing is the first rough draft, and post-writing covers revision, editing and publishing."
        },
        {
          id: "eapp-3", topic: "Outlining",
          q: "Which stage covers revising, rewriting, editing, and publishing?",
          options: ["Pre-writing", "Writing", "Post-writing", "Outlining"],
          answer: 2,
          explain: "Post-writing is everything after the rough draft: revision, rewriting, editing and publishing."
        },
        {
          id: "eapp-4", topic: "Outlining",
          q: "Which are the three classifications of outlines presented in the lesson?",
          options: ["Topic, sentence, paragraph", "Formal, informal, narrative", "Introduction, body, conclusion", "Alphanumeric, decimal, bullet"],
          answer: 0,
          explain: "The lesson classifies outlines as topic, sentence, and paragraph outlines."
        },
        {
          id: "eapp-5", topic: "Outlining",
          q: "Which outline type uses complete sentences for each entry?",
          options: ["Topic outline", "Sentence outline", "Paragraph outline", "Working outline"],
          answer: 1,
          explain: "A sentence outline writes each entry as a full sentence; a topic outline uses short phrases instead."
        },
        {
          id: "eapp-6", topic: "Outlining",
          q: "How does a table of contents differ from an outline?",
          options: ["A table of contents is the structure of the paper, while an outline is another form of summary", "They are exactly the same thing", "A table of contents is written after an outline is deleted", "An outline lists page numbers, a table of contents does not"],
          answer: 0,
          explain: "The table of contents shows the paper's structure; the outline works as another form of summary of the ideas."
        },
        {
          id: "eapp-7", topic: "Critical Writing",
          q: "Critical writing presents what kind of work?",
          options: ["A personal diary entry with no sources", "An in-depth analysis of a subject or published article, backed by valid resources with points and counterpoints", "A summary that only lists the author's main ideas", "A creative story with fictional characters"],
          answer: 1,
          explain: "Critical writing analyzes a subject or article, supports claims with valid resources, and presents both points and counterpoints."
        },
        {
          id: "eapp-8", topic: "Critical Writing",
          q: "Why is critical writing described as challenging and risky?",
          options: ["Because it must be written in one sitting", "Because it involves claims and counterclaims that need analysis and evaluation", "Because it forbids the use of evidence", "Because only teachers can read it"],
          answer: 1,
          explain: "You must weigh claims against counterclaims, which demands careful analysis and evaluation."
        },
        {
          id: "eapp-9", topic: "Critical Writing",
          q: "What is the first step in the critical writing process?",
          options: ["Draft your essay", "Cite your references", "Examine your reflect: decode the theme and gather unique features and initial impressions", "Edit and proofread"],
          answer: 2,
          explain: "The lesson starts with examining the material: decode the theme, note its unique features, and record first impressions."
        },
        {
          id: "eapp-10", topic: "Critical Writing",
          q: "What should you do while researching the subject?",
          options: ["Only read the first page of one source", "Read widely for credible sources from experts and jot detailed notes to focus on essential points", "Avoid taking notes to stay unbiased", "Rely on anonymous comments online"],
          answer: 1,
          explain: "Research means wide reading of credible, expert sources plus detailed notes that narrow the focus to the essential points."
        },
        {
          id: "eapp-11", topic: "Critical Writing",
          q: "Why should a critical writer develop an argument AND introduce counterarguments?",
          options: ["To fill more pages", "To present a fair study of different sides of the issue", "To confuse the reader", "Because counterarguments are required by grammar"],
          answer: 1,
          explain: "Classifying positive and negative aspects lets you address both sides and study the issue fairly."
        },
        {
          id: "eapp-12", topic: "Critical Writing",
          q: "Supporting evidence in critical writing should be assessed based on:",
          options: ["Length, font, and color", "Reliability, relevance, and usefulness", "Popularity and emotion", "How recent the file name looks"],
          answer: 1,
          explain: "The lesson names reliability, relevance, and usefulness as the criteria for evidence."
        },
        {
          id: "eapp-13", topic: "Critical Writing",
          q: "What should a critical essay outline contain?",
          options: ["Only the conclusion", "Introduction, supporting paragraphs, antitheses (counterarguments), and conclusion", "Title and author only", "References and nothing else"],
          answer: 1,
          explain: "The outline should plan the introduction, supporting paragraphs, the antitheses (counterarguments), and the conclusion."
        },
        {
          id: "eapp-14", topic: "Critical Writing",
          q: "When drafting, what is the purpose of using language tools as signposts?",
          options: ["To make the essay longer", "So the reader can follow your logic", "To hide your argument", "To replace the need for evidence"],
          answer: 1,
          explain: "Signposts (\"however\", \"therefore\", \"first\") guide the reader through the logic of the essay."
        },
        {
          id: "eapp-15", topic: "Critical Writing",
          q: "What is the goal of editing and proofreading?",
          options: ["Adding more ideas", "Changing the topic", "A professionally presented text, free from grammar and spelling errors and gaps in logic", "Making the essay shorter than the outline"],
          answer: 2,
          explain: "Editing and proofreading polish the draft: presentation, grammar, spelling, and logical gaps."
        },
        {
          id: "eapp-16", topic: "Critical Writing",
          q: "Which bibliographic style is suggested for citing references?",
          options: ["APA (American Psychological Association)", "MLA", "Chicago", "No citation is needed"],
          answer: 0,
          explain: "The lesson suggests the APA bibliography style for the reference list."
        },
        {
          id: "eapp-17", topic: "Concept Paper",
          q: "What pattern does formal syntax (genus-species) follow?",
          options: ["Term + equating verb = Genus or Class + Differentia", "Title + author = Year + Publisher", "Cause = Effect + Example", "Question + Answer = Summary + Quote"],
          answer: 0,
          explain: "The equation is Term + equating verb = Genus or Class + Differentia (to be)."
        },
        {
          id: "eapp-18", topic: "Concept Paper",
          q: "In a genus-species definition, what is the genus?",
          options: ["The specific trait that separates the term from others", "The class (not too general) to which the term or object belongs", "The word being defined", "An example of the term in a sentence"],
          answer: 1,
          explain: "The genus is the class the term belongs to, chosen so it is not too general; the differentia then narrows it down."
        },
        {
          id: "eapp-19", topic: "Concept Paper",
          q: "What is the differentia?",
          options: ["The dictionary pronunciation", "The specific attributes or characteristics that distinguish the concept from other members of the class", "The opposite of the term", "The historical origin of the word"],
          answer: 1,
          explain: "Differentia are the distinguishing attributes that separate the concept from everything else in its genus."
        },
        {
          id: "eapp-20", topic: "Concept Paper",
          q: "Which way of elucidating uses a word or phrase with the same or nearly the same meaning?",
          options: ["By synonym", "By negation", "By illustration", "By function"],
          answer: 0,
          explain: "A synonym is a word or phrase with the same or nearly the same meaning in the same language."
        },
        {
          id: "eapp-21", topic: "Concept Paper",
          q: "Which method studies how meanings of words and phrases evolve over time due to cultural, social, and historical contexts?",
          options: ["By contrast", "By origin or semantic history", "By analysis", "By likeness"],
          answer: 1,
          explain: "Semantic history examines how meanings change over time and how societies influence language."
        },
        {
          id: "eapp-22", topic: "Concept Paper",
          q: "Which method uses examples, diagrams, or visual aids to make abstract information more tangible?",
          options: ["By negation", "By illustration", "By synonym", "By function"],
          answer: 1,
          explain: "Illustration clarifies and supports complex ideas using examples, diagrams, or visual aids."
        },
        {
          id: "eapp-23", topic: "Concept Paper",
          q: "Which method defines a concept by the specific role or purpose it serves within a system?",
          options: ["By function", "By contrast", "By origin", "By likeness"],
          answer: 0,
          explain: "Function describes what an element does within a system, such as linking verbs connecting ideas in a sentence."
        },
        {
          id: "eapp-24", topic: "Concept Paper",
          q: "Which method breaks a whole into parts, a process into steps, or a branched system into levels?",
          options: ["By analogy", "By analysis", "By synonym", "By negation"],
          answer: 1,
          explain: "Analysis decomposes something complex into its parts, steps, or levels."
        },
        {
          id: "eapp-25", topic: "Concept Paper",
          q: "Which method explains a complex concept by comparing it to a more familiar one?",
          options: ["By contrast", "By analogy or metaphor", "By illustration", "By semantic history"],
          answer: 1,
          explain: "Analogy or metaphor maps an unfamiliar idea onto a familiar one to aid understanding."
        },
        {
          id: "eapp-26", topic: "Concept Paper",
          q: "Which method describes a concept by stating what it is not?",
          options: ["By negation", "By synonym", "By function", "By analysis"],
          answer: 0,
          explain: "Negation defines by exclusion: saying what the concept is not."
        },
        {
          id: "eapp-27", topic: "Concept Paper",
          q: "Which method describes the opposite characteristic of a concept in contrast to another concept?",
          options: ["By likeness", "By contrast", "By origin", "By illustration"],
          answer: 1,
          explain: "Contrast positions the concept against another one to highlight its opposite characteristics."
        },
        {
          id: "eapp-28", topic: "Concept Paper",
          q: "Which method refers to the degree of resemblance or correspondence between two or more entities, ideas, or elements?",
          options: ["By likeness or similarity", "By negation", "By function", "By analysis"],
          answer: 0,
          explain: "Likeness or similarity describes how much entities correspond or resemble each other."
        },
        {
          id: "eapp-29", topic: "Concept Paper",
          q: "In the definition \"A thermometer is an instrument that measures temperature,\" which part is the genus?",
          options: ["A thermometer", "Instrument", "That measures temperature", "Temperature"],
          answer: 1,
          explain: "Genus is the class: instrument. The differentia is \"that measures temperature,\" which separates it from other instruments."
        },
        {
          id: "eapp-30", topic: "Concept Paper",
          q: "Which pair of methods are opposite-flavored ways of explaining a concept?",
          options: ["By synonym and by illustration", "By analysis and by function", "By contrast and by negation", "By origin and by semantic history"],
          answer: 2,
          explain: "Contrast explains by comparing against an opposite concept, and negation explains by saying what the concept is not."
        },
        {
          id: "eapp-31", topic: "Outlining",
          q: "Which set correctly lists the stages of the writing process from the Outlining lesson?",
          options: ["Pre-writing, writing, post-writing", "Thinking, typing, deleting", "Introduction, body, conclusion", "Drafting, grading, revising"],
          answer: 0,
          explain: "The lesson names three stages: pre-writing (generating ideas and formats), writing (the rough draft), and post-writing (revising, rewriting, editing, publishing)."
        },
        {
          id: "eapp-32", topic: "Outlining",
          q: "Which classification of outline is summarized in paragraphs rather than phrases or full sentences?",
          options: ["Topic outline", "Sentence outline", "Paragraph outline", "Reference outline"],
          answer: 2,
          explain: "The paragraph outline uses summarized paragraphs; the topic outline uses phrases and the sentence outline uses complete sentences."
        },
        {
          id: "eapp-33", topic: "Critical Writing",
          q: "In a critical essay outline, what does the antitheses section contain?",
          options: ["The reference list", "The counterarguments", "The thesis statement only", "The title page"],
          answer: 1,
          explain: "Antithesis here means the counterarguments that answer your points, so the essay studies both sides of the issue."
        },
        {
          id: "eapp-34", topic: "Critical Writing",
          q: "Which of these belongs to the step \"examine your reflect\"?",
          options: ["Decoding the theme", "Gathering unique features", "Recording initial impressions and observations", "All of the above"],
          answer: 3,
          explain: "The step asks you to decode the theme, gather the material's unique features, and note your initial impressions and observations."
        },
        {
          id: "eapp-35", topic: "Critical Writing",
          q: "When you develop your argument, what should you classify according to the lesson?",
          options: ["Positive and negative aspects you can comment on", "Fonts and margins", "Only the author's claims", "The number of pages"],
          answer: 0,
          explain: "Classifying positive and negative aspects lets you address both sides and present a fair study of the issue."
        },
        {
          id: "eapp-36", topic: "Critical Writing",
          q: "While drafting your essay, what should you conform to?",
          options: ["A specific academic writing style", "The length of the reference list", "Your friend's essay structure", "No particular format"],
          answer: 0,
          explain: "The draft should conform to a specific academic writing style, with language tools acting as signposts for your logic."
        },
        {
          id: "eapp-37", topic: "Concept Paper",
          q: "A teacher explains: \"Photosynthesis is like a factory that turns sunlight into food.\" Which way of elucidating is used?",
          options: ["By analogy or metaphor", "By negation", "By function", "By origin"],
          answer: 0,
          explain: "It compares a complex process to something familiar (a factory), which is analogy or metaphor."
        },
        {
          id: "eapp-38", topic: "Concept Paper",
          q: "A dictionary entry defines \"fragile\" as \"delicate; easily broken.\" Which way of elucidating is used?",
          options: ["By contrast", "By synonym", "By analysis", "By illustration"],
          answer: 1,
          explain: "\"Delicate\" and \"easily broken\" are words or phrases with the same or nearly the same meaning, so this is definition by synonym."
        },
        {
          id: "eapp-39", topic: "Concept Paper",
          q: "A physics teacher says: \"Inertia is not a force.\" Which way of elucidating is used?",
          options: ["By likeness", "By negation", "By function", "By semantic history"],
          answer: 1,
          explain: "The concept is explained by stating what it is not, which is negation."
        },
        {
          id: "eapp-40", topic: "Concept Paper",
          q: "In \"A bat is a mammal that flies,\" which part is the differentia?",
          options: ["A bat", "Mammal", "That flies", "Is"],
          answer: 2,
          explain: "Genus is mammal (the class); differentia is \"that flies,\" which distinguishes a bat from other mammals."
        }
      ]
    },

    /* ==========================================================
       PE
       ========================================================== */
    {
      id: "pe",
      name: "PE",
      subtitle: "Outdoor Skills & Camping",
      tag: "OUTDOOR",
      mark: "PE",
      color: "#3E8E5A",
      time: "8:15 - 9:15",
      notes: [
        {
          title: "Camping 101",
          kicker: "The basics",
          bullets: [
            "Camping is an outdoor activity that involves staying the night (or more than one night) in a protective shelter out in nature.",
            "It is a way of getting away from the hassle of urban life and spending limited time in a more natural environment.",
            "Participants are called campers. They may use tents, caravans, or primitive shelters made of wood and leaves.",
            "Two variations: survival camping (campers set off and rely completely on resources found in nature) and recreational camping (campers bring their own electricity, heat, and equipment to spend nights comfortably).",
            "Camping can last one night or several, and the shelter is temporary: you carry it in, use it, and leave the site as you found it.",
            "The real difference between the two variations is self-reliance: survival campers use only what nature provides, while recreational campers trade self-reliance for comfort."
          ]
        },
        {
          title: "Before, During, After",
          kicker: "Camping checklist",
          bullets: [
            "Before - Look for a suitable campsite.",
            "Before - Make a checklist of what to bring.",
            "Before - Practice creating fire and pitching a tent.",
            "Before - Be ready for the unexpected.",
            "During - Stay away from wild animals and be wary of poisonous plants.",
            "During - Be careful with fire.",
            "During - Adapt and extend yourself.",
            "During - Enjoy the experience.",
            "After - Make an inventory.",
            "After - Leave nothing but footprints.",
            "After - Revisit your list.",
            "The checklist is a cycle, not a one-time list: what you learn on this trip should improve the next one.",
            "\"Leave nothing but footprints\" is the leave-no-trace habit: take nothing away and leave no waste or damage behind."
          ]
        },
        {
          title: "What to bring",
          kicker: "Camping packing list",
          bullets: [
            "Sleeping: Tent + Footprint, Sleeping Bag + Pad, Pillow.",
            "Living: Tables + Chairs, Hammock + Straps, Toiletries, Towel, Laundry Bag, Sun/Bug Shelter.",
            "Storage + organization: Gear Line + Carabiners, Storage Boxes, Cargo Box/Bag.",
            "Cooking: Cooler, Camping Stove/Grill, Fuel, Lighter, Cookware, Dishes + Cutlery, Coffee Pot, Camp Sink, Water, Insulated Drinkware, Snacks, Planned Meals, Trash Bags.",
            "Surviving: Headlamps + Lanterns, Knife or Multi-tool, Axe/Hatchet, First Aid Kit, Sun protection, Bug protection.",
            "Entertaining: Playing Cards, Frisbee, Board Games, Book(s), Day Pack, Bike(s), Fishing Gear, Kayak/Canoe."
          ]
        },
        {
          title: "Outdoor Recreational Activity Skills",
          kicker: "Survival skills",
          bullets: [
            "These are the knowledge, abilities, and techniques needed to safely join outdoor activities for leisure, adventure, fitness, and survival. They promote physical health, teamwork, discipline, and environmental awareness.",
            "Navigation and orienteering: reading a topographic map and using a compass to find directions, landmarks, and the trail.",
            "Shelter building: constructing temporary protective structures from natural materials or a tarp against weather and temperature changes.",
            "Fire starting: sourcing dry tinder and safely igniting a fire for warmth, signaling, and purifying water.",
            "First aid: treating trauma and bleeding, recognizing hypothermia and hyperthermia, and handling insect or animal bites.",
            "Knot tying: mastering knots such as the bowline, taut-line hitch, and figure-eight for shelters, hanging food bags, and utility.",
            "Mountaineering: ascending mountains, combining hiking, climbing, and sometimes skiing or snowboarding depending on terrain and season.",
            "Hiking and trekking: immersing yourself in the nature and culture of an area, building appreciation for nature, calmness, and joy.",
            "The skills overlap on purpose: a lost hiker may need navigation to find the trail and first aid to treat a blister or sprain.",
            "They build more than survival: the lesson credits them with physical health, teamwork, discipline, and environmental awareness."
          ]
        }
      ],
      terms: [
        { term: "Camping", def: "Staying a night or more in a protective shelter out in nature." },
        { term: "Camper", def: "A person who participates in camping." },
        { term: "Survival camping", def: "Camping that relies completely on resources found in nature." },
        { term: "Recreational camping", def: "Camping with your own electricity, heat and equipment for comfort." },
        { term: "Orienteering", def: "Using a topographic map and compass to navigate." },
        { term: "Shelter building", def: "Constructing temporary protection from natural materials or a tarp." },
        { term: "Tinder", def: "Dry, easily ignited material used to start a fire." },
        { term: "First aid", def: "Immediate care for injuries, bleeding, temperature conditions and bites." },
        { term: "Hypothermia", def: "Dangerously low body temperature." },
        { term: "Hyperthermia", def: "Dangerously high body temperature." },
        { term: "Bowline", def: "A fixed loop knot, useful in rescue and fastening." },
        { term: "Taut-line hitch", def: "An adjustable knot for tensioning tent lines and ropes." },
        { term: "Figure-eight", def: "A stopper knot with many climbing and utility uses." },
        { term: "Mountaineering", def: "Ascending mountains with hiking, climbing and sometimes snow skills." },
        { term: "Trekking", def: "A longer, often multi-day hike through nature and culture." }
      ],
      questions: [
        {
          id: "pe-1", topic: "Camping",
          q: "What is camping?",
          options: ["Sleeping indoors during a field trip", "An outdoor activity of staying the night in a protective shelter out in nature", "A competitive sport played in a stadium", "A type of cooking class"],
          answer: 1,
          explain: "Camping is staying the night (or more) in a protective shelter in nature, a way to escape urban life for a while."
        },
        {
          id: "pe-2", topic: "Camping",
          q: "People who participate in camping are called:",
          options: ["Hikers", "Campers", "Scouts", "Nomads"],
          answer: 1,
          explain: "Participants are called campers; they may use tents, caravans, or primitive shelters."
        },
        {
          id: "pe-3", topic: "Camping",
          q: "Which of these are examples of temporary camping shelters?",
          options: ["Tent, caravan, primitive shelter of wood and leaves", "House, condominium, hotel", "Classroom, library, gym", "Bridge, tunnel, lighthouse"],
          answer: 0,
          explain: "The lesson names tents, caravans, and primitive shelters made of wood and leaves."
        },
        {
          id: "pe-4", topic: "Camping",
          q: "Which variation of camping relies completely on resources found in nature?",
          options: ["Recreational camping", "Survival camping", "Glamping", "Base camping"],
          answer: 1,
          explain: "Survival camping is when campers set off and rely completely on natural resources to get by."
        },
        {
          id: "pe-5", topic: "Camping",
          q: "A group brings a portable stove, power bank, and spacious tents for comfort. This is:",
          options: ["Survival camping", "Recreational camping", "Mountaineering", "Orienteering"],
          answer: 1,
          explain: "Recreational camping means bringing your own electricity, heat, and equipment to spend nights comfortably."
        },
        {
          id: "pe-6", topic: "Camping",
          q: "Which of these belongs to the BEFORE camping checklist?",
          options: ["Be careful with fire", "Look for a suitable campsite and practice pitching the tent", "Leave nothing but footprints", "Make an inventory"],
          answer: 1,
          explain: "Before the trip: choose a suitable campsite, make a checklist, practice fire-making and tent pitching, and prepare for the unexpected."
        },
        {
          id: "pe-7", topic: "Camping",
          q: "Which of these is advised DURING the camping trip?",
          options: ["Stay away from wild animals and be wary of poisonous plants", "Throw trash in the woods", "Leave all gear behind", "Set the entire site on fire"],
          answer: 0,
          explain: "During the trip: avoid wild animals, watch for poisonous plants, be careful with fire, adapt, and enjoy."
        },
        {
          id: "pe-8", topic: "Camping",
          q: "Which of these is an AFTER-camping practice?",
          options: ["Pitch the tent", "Make an inventory and leave nothing but footprints", "Practice fire-making", "Find a campsite"],
          answer: 1,
          explain: "After the trip: take inventory, leave nothing but footprints, and revisit your list."
        },
        {
          id: "pe-9", topic: "Camping",
          q: "What does \"leave nothing but footprints\" emphasize?",
          options: ["Bringing home souvenirs", "Minimizing your impact on the environment", "Walking more often", "Cleaning only your tent"],
          answer: 1,
          explain: "It is the leave-no-trace idea: take nothing away and leave no waste or damage behind."
        },
        {
          id: "pe-10", topic: "Outdoor Skills",
          q: "Outdoor recreational activity skills are best described as:",
          options: ["Rules for competitive sports", "Knowledge, abilities, and techniques to safely join outdoor activities for leisure, adventure, fitness, and survival", "Only the equipment you bring", "A list of tourist spots"],
          answer: 1,
          explain: "They combine knowledge, abilities, and techniques and promote health, teamwork, discipline, and environmental awareness."
        },
        {
          id: "pe-11", topic: "Outdoor Skills",
          q: "Which skill involves reading a topographic map and using a compass to find directions and landmarks?",
          options: ["Shelter building", "Navigation and orienteering", "Knot tying", "First aid"],
          answer: 1,
          explain: "Navigation and orienteering use a topographic map plus a compass to stay on the trail."
        },
        {
          id: "pe-12", topic: "Outdoor Skills",
          q: "Which skill is about constructing temporary protective structures from natural materials or a tarp?",
          options: ["Fire starting", "Shelter building", "Mountaineering", "Hiking"],
          answer: 1,
          explain: "Shelter building guards against adverse weather and temperature changes."
        },
        {
          id: "pe-13", topic: "Outdoor Skills",
          q: "Sourcing dry tinder and safely igniting a fire for warmth, signaling, and water purification belongs to:",
          options: ["Knot tying", "First aid", "Fire starting", "Orienteering"],
          answer: 2,
          explain: "Fire starting covers finding dry tinder and safely lighting fires for warmth, signals, and purifying water."
        },
        {
          id: "pe-14", topic: "Outdoor Skills",
          q: "Treating trauma, managing bleeding, identifying hypothermia and hyperthermia, and treating bites falls under:",
          options: ["First aid", "Shelter building", "Mountaineering", "Navigation"],
          answer: 0,
          explain: "First aid is the skill for injuries, temperature-related conditions, and bites."
        },
        {
          id: "pe-15", topic: "Outdoor Skills",
          q: "Which set names critical knots from the lesson?",
          options: ["Bowline, taut-line hitch, figure-eight", "Square, triangle, circle", "Clove, overhand, thumbs-up", "Windsor, half-Windsor, Pratt"],
          answer: 0,
          explain: "The lesson lists the bowline, taut-line hitch, and figure-eight for shelters, food bags, and utility."
        },
        {
          id: "pe-16", topic: "Outdoor Skills",
          q: "Mountaineering is best described as:",
          options: ["Setting up a tent in a field", "Ascending mountains, combining hiking, climbing, and sometimes skiing or snowboarding", "Swimming in a lake", "Riding a caravan"],
          answer: 1,
          explain: "Mountaineering is the exhilarating and challenging activity of ascending mountains, depending on terrain and season."
        },
        {
          id: "pe-17", topic: "Outdoor Skills",
          q: "Which is a stated benefit of hiking and trekking?",
          options: ["Better appreciation of nature, calmness, and joy", "Guaranteed weight loss", "Avoiding all physical exertion", "Never needing a map"],
          answer: 0,
          explain: "The lesson says hiking and trekking build appreciation for nature and culture, plus a sense of calmness and joy."
        },
        {
          id: "pe-18", topic: "Outdoor Skills",
          q: "A hiker gets lost and uses a map plus compass to relocate the trail. Which skill is shown?",
          options: ["Knot tying", "First aid", "Navigation and orienteering", "Fire starting"],
          answer: 2,
          explain: "Using a topographic map and compass to determine direction and locate landmarks is navigation and orienteering."
        },
        {
          id: "pe-19", topic: "Camping",
          q: "Why do people go camping, according to the lesson?",
          options: ["To save money on hotel rooms", "To get away from urban life and spend time in a natural environment", "To practice driving", "To avoid all other people"],
          answer: 1,
          explain: "Camping is a way of getting away from the hassle of urban life and spending limited time in a more natural environment."
        },
        {
          id: "pe-20", topic: "Camping",
          q: "What does \"adapt and extend yourself\" encourage during a camping trip?",
          options: ["Changing plans only when the guide allows", "Extending your stay as long as possible", "Adjusting to the environment and pushing beyond your comfort zone", "Adapting only your tent to the weather"],
          answer: 2,
          explain: "The during-camping reminder asks you to adapt to the situation and extend your limits, while also enjoying the experience."
        },
        {
          id: "pe-21", topic: "Camping",
          q: "What should you do with your checklist after the trip?",
          options: ["Throw it away", "Post it online", "Leave it at the campsite", "Revisit it and update it for next time"],
          answer: 3,
          explain: "The after-camping steps are to take inventory, leave nothing but footprints, and revisit your list."
        },
        {
          id: "pe-22", topic: "Outdoor Skills",
          q: "Which two tools are central to navigation and orienteering?",
          options: ["GPS and drone", "Ruler and protractor", "Topographic map and compass", "Binoculars and flashlight"],
          answer: 2,
          explain: "The lesson describes reading a topographic map and using a compass to determine directions and locate landmarks."
        },
        {
          id: "pe-23", topic: "Outdoor Skills",
          q: "What is the main purpose of shelter building?",
          options: ["Decorating the campsite", "Storing food", "Protecting against adverse weather and temperature changes", "Signaling rescue teams"],
          answer: 2,
          explain: "A temporary shelter made from natural materials or a tarp guards against bad weather and temperature changes."
        },
        {
          id: "pe-24", topic: "Outdoor Skills",
          q: "When starting a fire, what material should you source first?",
          options: ["Green branches", "Wet leaves", "Rocks", "Dry tinder"],
          answer: 3,
          explain: "Fire starting begins with sourcing dry tinder, then safely igniting it."
        },
        {
          id: "pe-25", topic: "Outdoor Skills",
          q: "Which of these is NOT a use of fire mentioned in the lesson?",
          options: ["Charging devices", "Warmth", "Signaling", "Water purification"],
          answer: 0,
          explain: "The lesson mentions warmth, signaling, and purifying water; charging devices was not mentioned."
        },
        {
          id: "pe-26", topic: "Outdoor Skills",
          q: "Which two temperature-related conditions should be identified in first aid?",
          options: ["Frostbite and sunburn", "Hypothermia and hyperthermia", "Dehydration and fatigue", "Shock and trauma"],
          answer: 1,
          explain: "First aid includes identifying temperature-related conditions: hypothermia (too cold) and hyperthermia (too hot)."
        },
        {
          id: "pe-27", topic: "Outdoor Skills",
          q: "Which of these is covered by first aid according to the lesson?",
          options: ["Replacing a lost passport", "Repairing tents", "Cooking dinner", "Treating trauma and managing bleeding"],
          answer: 3,
          explain: "First aid covers trauma, bleeding, temperature conditions, and insect or animal bites."
        },
        {
          id: "pe-28", topic: "Outdoor Skills",
          q: "Which of these knots is named in the lesson?",
          options: ["Square knot", "Bowline", "Clove hitch", "Sheet bend"],
          answer: 1,
          explain: "The lesson names the bowline, taut-line hitch, and figure-eight."
        },
        {
          id: "pe-29", topic: "Outdoor Skills",
          q: "What are knots used for outdoors, according to the lesson?",
          options: ["Measuring distance", "Predicting weather", "Securing shelters and hanging food bags", "Starting fires"],
          answer: 2,
          explain: "Knots are for securing shelters, hanging food bags, and general utility."
        },
        {
          id: "pe-30", topic: "Outdoor Skills",
          q: "Mountaineering combines hiking and climbing with, depending on the trip:",
          options: ["Swimming", "Skiing or snowboarding", "Cycling", "Sailing"],
          answer: 1,
          explain: "The lesson says mountaineering may include skiing or snowboarding depending on terrain and season."
        },
        {
          id: "pe-31", topic: "Outdoor Skills",
          q: "What determines whether skiing or snowboarding is part of a mountaineering trip?",
          options: ["Number of people", "Terrain and season", "Budget", "Color of the gear"],
          answer: 1,
          explain: "The lesson says it depends on the terrain and the season."
        },
        {
          id: "pe-32", topic: "Outdoor Skills",
          q: "Hiking and trekking are described as great ways to:",
          options: ["Avoid exercise", "Compete with friends", "Test gear only", "Immerse yourself in the nature and culture of your area"],
          answer: 3,
          explain: "They let you experience nature and culture and build appreciation for them."
        },
        {
          id: "pe-33", topic: "Outdoor Skills",
          q: "Which feeling does the lesson associate with hiking and trekking?",
          options: ["Fear and stress", "Anger", "Calmness and joy", "Boredom"],
          answer: 2,
          explain: "The lesson says they give a better appreciation of nature plus a sense of calmness and joy."
        },
        {
          id: "pe-34", topic: "Outdoor Skills",
          q: "Outdoor recreational skills promote all of these EXCEPT:",
          options: ["Physical health", "Teamwork and discipline", "Environmental awareness", "Indoor isolation"],
          answer: 3,
          explain: "The lesson says they promote physical health, teamwork, discipline, and environmental awareness, not isolation."
        },
        {
          id: "pe-35", topic: "Outdoor Skills",
          q: "Which activity specifically involves ascending mountains?",
          options: ["Orienteering", "Camping", "Mountaineering", "Knot tying"],
          answer: 2,
          explain: "Mountaineering is the activity of ascending mountains, combining hiking, climbing, and sometimes snow skills."
        },
        {
          id: "pe-36", topic: "Camping",
          q: "What does \"be ready for the unexpected\" mean in the before-camping checklist?",
          options: ["Expect wild animals to steal your food", "Ignore the weather forecast", "Pack for surprises and have backup plans", "Bring only the essentials"],
          answer: 2,
          explain: "It means preparing for things that can go wrong instead of assuming everything will go to plan."
        },
        {
          id: "pe-37", topic: "Camping",
          q: "Why should campers stay away from wild animals and be wary of poisonous plants?",
          options: ["Because they are ugly", "To avoid dangerous encounters and irritation or injury", "To save time", "Because they are protected by law"],
          answer: 1,
          explain: "The during-camping reminders exist for safety: animals can be dangerous and some plants are poisonous."
        },
        {
          id: "pe-38", topic: "Outdoor Skills",
          q: "A group hikes to a summit and crosses a snowfield in winter. Which activity best fits?",
          options: ["Camping", "Orienteering", "First aid", "Mountaineering"],
          answer: 3,
          explain: "Ascending a mountain with climbing and snow travel is mountaineering."
        },
        {
          id: "pe-39", topic: "Outdoor Skills",
          q: "Which skill would you use to treat a bleeding wound on a hike?",
          options: ["Knot tying", "First aid", "Shelter building", "Navigation"],
          answer: 1,
          explain: "First aid covers trauma and bleeding management."
        },
        {
          id: "pe-40", topic: "Outdoor Skills",
          q: "Which skill helps you find your way with a map when your phone dies?",
          options: ["Fire starting", "Knot tying", "Navigation and orienteering", "Camping"],
          answer: 2,
          explain: "Navigation and orienteering rely on a topographic map and compass, not a phone."
        }
      ]
    },

    /* ==========================================================
       ORACLE III - INTRODUCTION TO MYSQL
       ========================================================== */
    {
      id: "oracle3",
      name: "Oracle III",
      subtitle: "Introduction to MySQL",
      tag: "SQL",
      mark: "III",
      color: "#2F6FE8",
      time: "9:30 - 10:45",
      notes: [
        {
          title: "XAMPP and the database server",
          kicker: "Setup",
          bullets: [
            "MySQL/MariaDB is the relational database management system (RDBMS) in XAMPP: it stores, organizes, and retrieves application data.",
            "MySQL listens on port 3306 by default. If that port is taken, change it in my.ini (for example to 3307).",
            "phpMyAdmin is the graphical web app in XAMPP for managing databases, running queries, and exporting data.",
            "Connect from the command line with: mysql -u root -p. On a fresh XAMPP install, root has a blank password.",
            "XAMPP bundles four pieces: Apache (the web server), MariaDB (the database server), PHP (the language), and phpMyAdmin (the browser-based database tool).",
            "The web app and the database are separate servers: Apache serves the PHP pages, and PHP connects to MariaDB on port 3306 to read and write data.",
            "A blank root password is fine on your own laptop, but it must be changed before the database is reachable by anyone else."
          ]
        },
        {
          title: "SQL command families",
          kicker: "DDL, DML, DQL, DCL",
          bullets: [
            "DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE, RENAME - they define or change structures.",
            "DML (Data Manipulation Language): INSERT, UPDATE, DELETE - they change rows.",
            "DQL: SELECT (queries). DCL: GRANT and REVOKE (permissions). TCL: COMMIT and ROLLBACK (transactions).",
            "The families describe the intent of a statement: DDL changes the schema, DML changes rows, DQL reads rows, DCL controls who may do what, and TCL decides whether changes are kept or undone.",
            "One session mixes them: CREATE TABLE (DDL), INSERT (DML), SELECT (DQL), then COMMIT (TCL)."
          ]
        },
        {
          title: "Databases and tables",
          kicker: "Structure",
          bullets: [
            "Create with encoding: CREATE DATABASE IF NOT EXISTS store_db CHARACTER SET utf8mb4;",
            "USE store_db; selects it. SELECT DATABASE(); tells you which database is active.",
            "If you run a statement with no database selected, MariaDB returns ERROR 1046: No database selected.",
            "Useful types: INT, VARCHAR(n), DECIMAL(p,s) for exact money values, DATE, TEXT. DECIMAL(7,2) holds up to 99,999.99 without floating-point rounding errors.",
            "Column rules: NOT NULL, DEFAULT, AUTO_INCREMENT, PRIMARY KEY, FOREIGN KEY.",
            "ALTER TABLE can ADD COLUMN ... AFTER col, DROP COLUMN, MODIFY COLUMN (type/constraints, same name), or CHANGE COLUMN (old and new name). RENAME TABLE old TO new;",
            "CREATE DATABASE makes the container; CREATE TABLE makes the structure (columns with types and rules) inside it; the rows are the actual data.",
            "VARCHAR(n) stores up to n characters, INT whole numbers, DECIMAL(p,s) exact numbers with p digits total and s after the decimal point, DATE a calendar date, TEXT long text.",
            "Primary keys identify rows, foreign keys point at rows in another table, and indexes make lookups fast - the three ideas behind relationships in an RDBMS."
          ]
        },
        {
          title: "Reading and writing data",
          kicker: "Queries",
          bullets: [
            "INSERT INTO t (a, b) VALUES (1, 'x'), (2, 'y'); inserts several rows at once. Column count must match value count, or you get ERROR 1136.",
            "Inserting NULL into an AUTO_INCREMENT primary key lets MariaDB generate the next ID.",
            "UPDATE t SET col = col + 2000 WHERE dept = 'IT'; - without WHERE, every row is updated.",
            "DELETE FROM t WHERE ...; removes rows. TRUNCATE TABLE t; empties it fast by deallocating pages instead of logging each row. DROP TABLE removes the structure too.",
            "LIKE uses wildcards: % (any string) and _ (one character). Example: WHERE item_name LIKE 'C%'.",
            "AND binds tighter than OR: a OR b AND c is a OR (b AND c). ORDER BY created_at DESC LIMIT 5 gets the newest five.",
            "SQL keywords are usually written in uppercase for readability, but MariaDB does not require it; table and column names follow the operating system's case rules.",
            "Read a query in the order it runs: FROM and WHERE pick rows, ORDER BY sorts them, LIMIT cuts the list, and only then does SELECT choose the columns."
          ]
        }
      ],
      terms: [
        { term: "RDBMS", def: "Relational database system storing data in related tables." },
        { term: "phpMyAdmin", def: "XAMPP's graphical tool for managing MariaDB." },
        { term: "Port 3306", def: "The default MySQL/MariaDB network port." },
        { term: "DDL", def: "Data Definition Language: CREATE, ALTER, DROP, TRUNCATE, RENAME." },
        { term: "DML", def: "Data Manipulation Language: INSERT, UPDATE, DELETE." },
        { term: "DQL", def: "Query language for retrieving data: SELECT." },
        { term: "DCL", def: "Data Control Language: GRANT and REVOKE." },
        { term: "utf8mb4", def: "Full Unicode character set, including emoji." },
        { term: "DECIMAL(p,s)", def: "Exact numeric type, best for money values." },
        { term: "AUTO_INCREMENT", def: "Generates the next sequential integer automatically." },
        { term: "PRIMARY KEY", def: "Unique, non-null identifier for each row." },
        { term: "FOREIGN KEY", def: "A column that references a key in another table." },
        { term: "TRUNCATE", def: "Fast emptying of a table while keeping its structure." },
        { term: "LIKE", def: "Pattern matching with % and _ wildcards." }
      ],
      questions: [
        {
          id: "mysql-1", topic: "XAMPP",
          q: "What is the primary role of MySQL / MariaDB within the XAMPP web development environment?",
          options: ["A web server that receives and processes HTTP request headers", "An administrative application for configuring local domain names and SSL certificates", "A relational database management system (RDBMS) that stores, organizes, and retrieves application data", "A client-side scripting engine for executing JavaScript in web browsers"],
          answer: 2,
          explain: "MariaDB is the database server in XAMPP: an RDBMS for storing and retrieving data. Apache is the web server."
        },
        {
          id: "mysql-2", topic: "XAMPP",
          q: "A developer attempts to start MySQL in the XAMPP Control Panel, but it fails because port 3306 is already occupied. What is the most direct solution?",
          options: ["Reinstall XAMPP into a different system directory", "Modify the MySQL port configuration in my.ini to an unused port (e.g., 3307)", "Terminate the Apache HTTP server process because MySQL depends on Apache's port", "Delete the ibdata1 transaction log file to reset port bindings"],
          answer: 1,
          explain: "The conflict is the port. Changing the port in my.ini (or stopping whatever occupies 3306) resolves it. Apache does not own 3306."
        },
        {
          id: "mysql-3", topic: "XAMPP",
          q: "Which graphical web application included with XAMPP lets developers manage MariaDB databases, run SQL queries, and export data without the command line?",
          options: ["Mercury Control Panel", "FileZilla Server Dashboard", "phpMyAdmin", "Tomcat Manager"],
          answer: 2,
          explain: "phpMyAdmin is the browser-based database manager bundled with XAMPP."
        },
        {
          id: "mysql-4", topic: "XAMPP",
          q: "Which command-line syntax correctly connects to a local MariaDB server as user root while prompting for the password?",
          options: ["connect mariadb -u root -p", "mysql -login root -password", "mariadb -user=root --pass", "mysql -u root -p"],
          answer: 3,
          explain: "mysql -u root -p: -u sets the user, and -p prompts for the password."
        },
        {
          id: "mysql-5", topic: "XAMPP",
          q: "After a fresh XAMPP installation, what is the default administrative security configuration for the MariaDB root account?",
          options: ["Username root with password admin", "Username root with a blank (empty) password", "Username root with password xampp", "The root account is disabled until a master password file is created"],
          answer: 1,
          explain: "Fresh XAMPP installs use root with no password. It should be secured before any real use."
        },
        {
          id: "mysql-6", topic: "SQL Families",
          q: "Which statement correctly categorizes SQL commands into DDL and DML?",
          options: ["CREATE, ALTER, DROP are DML; INSERT, UPDATE, DELETE are DDL", "CREATE, ALTER, DROP are DDL; INSERT, UPDATE, DELETE are DML", "CREATE, ALTER, DROP are DQL; INSERT, UPDATE, DELETE are DCL", "All six belong exclusively to DCL"],
          answer: 1,
          explain: "DDL defines structures (CREATE/ALTER/DROP); DML manipulates rows (INSERT/UPDATE/DELETE)."
        },
        {
          id: "mysql-7", topic: "Databases",
          q: "What key structural feature distinguishes an RDBMS like MariaDB from a flat-file database system?",
          options: ["Data is stored exclusively in unindexed text files without tabular structures", "Data requires manual linear scans for every query", "Data is organized into structured tables that establish logical relationships via keys to reduce redundancy", "Relational databases do not support concurrent multi-user connections"],
          answer: 2,
          explain: "Tables plus keys and relationships reduce redundancy and allow efficient, concurrent access, unlike flat files."
        },
        {
          id: "mysql-8", topic: "Databases",
          q: "Which SQL statement creates a database named store_db only if it does not already exist, with utf8mb4 encoding?",
          options: ["MAKE DATABASE store_db IF NOT EXISTS ENCODING 'utf8mb4';", "CREATE DATABASE IF NOT EXISTS store_db CHARACTER SET utf8mb4;", "NEW DATABASE store_db DEFAULT CHARSET utf8mb4;", "CREATE TABLE store_db IF NEW CHARACTER SET utf8mb4;"],
          answer: 1,
          explain: "CREATE DATABASE IF NOT EXISTS ... CHARACTER SET utf8mb4; is the correct syntax."
        },
        {
          id: "mysql-9", topic: "Databases",
          q: "A user logs into MariaDB and executes CREATE TABLE items (id INT); without selecting a database. What error will MariaDB output?",
          options: ["ERROR 1049 (42000): Unknown database", "ERROR 1046 (3D000): No database selected", "ERROR 1050 (42S01): Table 'items' already exists", "ERROR 1146 (42S02): Table doesn't exist"],
          answer: 1,
          explain: "A table must belong to a database: run USE dbname; first, or you get ERROR 1046: No database selected."
        },
        {
          id: "mysql-10", topic: "Databases",
          q: "Which SQL statement retrieves the name of the database currently selected and active in the session?",
          options: ["SHOW ACTIVE DATABASE;", "SELECT DATABASE();", "GET CURRENT DATABASE;", "INFO DATABASE;"],
          answer: 1,
          explain: "SELECT DATABASE(); returns the name of the active database, or NULL if none is selected."
        },
        {
          id: "mysql-11", topic: "Data Types",
          q: "You are designing a catalog where item prices reach up to $99,999.99. To avoid floating-point rounding errors during financial calculations, which data type should the price column use?",
          options: ["FLOAT(7,2)", "DOUBLE PRECISION", "DECIMAL(7,2)", "VARCHAR(10)"],
          answer: 2,
          explain: "DECIMAL stores exact values. DECIMAL(7,2) allows 5 integer digits plus 2 decimals, max 99,999.99. FLOAT and DOUBLE can round."
        },
        {
          id: "mysql-12", topic: "Tables",
          code: "CREATE TABLE staff (\n    staff_id INT AUTO_INCREMENT PRIMARY KEY,\n    full_name VARCHAR(100) NOT NULL,\n    salary DECIMAL(10,2) DEFAULT 25000.00\n);",
          q: "What happens when a new record is inserted without explicit values for staff_id and salary?",
          options: ["The insertion fails because staff_id cannot accept implicit default values", "staff_id automatically receives the next incremented integer, and salary is assigned 25000.00", "staff_id is assigned 0, and salary is assigned NULL", "The row is inserted, but both staff_id and salary are set to NULL"],
          answer: 1,
          explain: "AUTO_INCREMENT supplies the next ID, and the DEFAULT clause supplies 25000.00 for salary."
        },
        {
          id: "mysql-13", topic: "Tables",
          code: "CREATE TABLE products (\n    prod_id INT PRIMARY KEY,\n    prod_name VARCHAR(100) NOT NULL\n    unit_price DECIMAL(10,2)\n);",
          q: "Why does MariaDB reject this statement with a syntax error?",
          options: ["The PRIMARY KEY clause must be defined on a separate line at the bottom", "A comma is missing at the end of the prod_name VARCHAR(100) NOT NULL line", "VARCHAR length arguments must be powers of two", "DECIMAL is not valid in MariaDB and must be replaced with NUMERIC"],
          answer: 1,
          explain: "Column definitions are separated by commas. The missing comma after the prod_name line breaks the statement."
        },
        {
          id: "mysql-14", topic: "ALTER TABLE",
          q: "Which query inserts a new column birth_date of type DATE immediately after first_name in an existing clients table?",
          options: ["ALTER TABLE clients ADD COLUMN birth_date DATE AFTER first_name;", "UPDATE TABLE clients ADD birth_date DATE BEHIND first_name;", "INSERT INTO clients COLUMN birth_date DATE POSITION first_name;", "MODIFY TABLE clients INSERT birth_date DATE AFTER first_name;"],
          answer: 0,
          explain: "ALTER TABLE ... ADD COLUMN ... AFTER col; changes the structure. UPDATE and INSERT are for rows, not columns."
        },
        {
          id: "mysql-15", topic: "ALTER TABLE",
          q: "What is the structural consequence of ALTER TABLE employees DROP COLUMN phone_number;?",
          options: ["The column is hidden from views but stored values are preserved", "MariaDB prompts to export column data to a backup first", "The column definition and all data stored in it across all rows are permanently removed", "The statement fails unless all records are deleted first"],
          answer: 2,
          explain: "DROP COLUMN is destructive: the column and its data are gone. Back up first if the data matters."
        },
        {
          id: "mysql-16", topic: "ALTER TABLE",
          q: "What is the functional difference between MODIFY COLUMN and CHANGE COLUMN in MariaDB?",
          options: ["MODIFY COLUMN can rename columns, while CHANGE COLUMN cannot", "MODIFY COLUMN alters type or constraints without changing the name; CHANGE COLUMN requires both old and new names to rename or redefine", "MODIFY operates on DML while CHANGE operates on DDL", "MODIFY only works on primary keys, CHANGE only on regular fields"],
          answer: 1,
          explain: "MODIFY keeps the name and changes the definition; CHANGE takes the old name then the new definition, so it can rename."
        },
        {
          id: "mysql-17", topic: "ALTER TABLE",
          q: "Which SQL statement renames an existing table tbl_inventory to inventory_items?",
          options: ["UPDATE TABLE tbl_inventory RENAME TO inventory_items;", "RENAME TABLE tbl_inventory TO inventory_items;", "ALTER DATABASE RENAME TABLE tbl_inventory TO inventory_items;", "MOVE TABLE tbl_inventory TO inventory_items;"],
          answer: 1,
          explain: "RENAME TABLE old_name TO new_name; is the standard form (ALTER TABLE ... RENAME TO ... also works)."
        },
        {
          id: "mysql-18", topic: "DELETE",
          q: "How does TRUNCATE TABLE members; differ from DROP TABLE members;?",
          options: ["TRUNCATE deletes the structure, DROP deletes only rows", "TRUNCATE removes all rows but keeps the structure; DROP removes both rows and structure permanently", "TRUNCATE can be undone with ROLLBACK, DROP cannot", "TRUNCATE deletes matching rows, DROP deletes all rows"],
          answer: 1,
          explain: "TRUNCATE empties the table but keeps it; DROP removes the table entirely."
        },
        {
          id: "mysql-19", topic: "INSERT",
          q: "Which INSERT statement adds two records to a topics table with columns (topic_id, topic_name) in a single query execution?",
          options: ["INSERT INTO topics VALUES (1, 'Math'), VALUES (2, 'Science');", "INSERT (1, 'Math') AND (2, 'Science') INTO topics;", "INSERT INTO topics (topic_id, topic_name) VALUES (1, 'Math'), (2, 'Science');", "ADD TO topics (topic_id, topic_name) VALUES (1, 'Math') AND (2, 'Science');"],
          answer: 2,
          explain: "Multi-row INSERT lists each row's values in parentheses, separated by commas, after one VALUES keyword."
        },
        {
          id: "mysql-20", topic: "INSERT",
          code: "INSERT INTO users (user_id, username) VALUES (NULL, 'alex99');",
          q: "In a table where user_id is INT AUTO_INCREMENT PRIMARY KEY, what happens with this statement?",
          options: ["MariaDB throws an error because primary keys cannot accept NULL", "The row is inserted with user_id set to 0", "Execution hangs until a unique ID is supplied manually", "MariaDB evaluates the NULL input and automatically generates the next sequential integer ID"],
          answer: 3,
          explain: "For an AUTO_INCREMENT column, inserting NULL means \"generate the next value\"."
        },
        {
          id: "mysql-21", topic: "INSERT",
          code: "INSERT INTO books (title, author) VALUES ('Database Systems', 'Elmasri', 59.99);",
          q: "The books table is (book_id, title, author, price). What error will MariaDB output?",
          options: ["ERROR 1054: Unknown column 'Elmasri'", "ERROR 1136: Column count doesn't match value count at row 1", "ERROR 1062: Duplicate entry for key 'PRIMARY'", "ERROR 1048: Column 'book_id' cannot be null"],
          answer: 1,
          explain: "Two columns are listed but three values are given, so the counts mismatch (ERROR 1136)."
        },
        {
          id: "mysql-22", topic: "UPDATE",
          q: "An administrator wants to increase the salary of all employees in the IT department by 2000.00. Which query performs this update?",
          options: ["UPDATE employees SET salary = salary + 2000.00 WHERE department = 'IT';", "CHANGE employees SET salary + 2000.00 WHERE department = 'IT';", "UPDATE salary = salary + 2000.00 FROM employees WHERE department = 'IT';", "MODIFY employees VALUES (salary = salary + 2000.00) WHERE department = 'IT';"],
          answer: 0,
          explain: "The pattern is UPDATE table SET column = expression WHERE condition;"
        },
        {
          id: "mysql-23", topic: "UPDATE",
          code: "UPDATE orders SET order_status = 'Archived';",
          q: "What is the outcome of this query on a production database?",
          options: ["MariaDB prompts for confirmation before altering multiple rows", "Only the first row is updated", "Every single row in the orders table has order_status set to 'Archived'", "The statement fails because WHERE is mandatory"],
          answer: 2,
          explain: "Without a WHERE clause, UPDATE applies to all rows. This is why WHERE matters so much."
        },
        {
          id: "mysql-24", topic: "UPDATE",
          q: "Which statement correctly updates both email and phone for the contact whose contact_id is 45?",
          options: ["UPDATE contacts SET email = 'user@test.com', phone = '555-1234' WHERE contact_id = 45;", "UPDATE contacts SET email = 'user@test.com' AND phone = '555-1234' WHERE contact_id = 45;", "UPDATE contacts VALUES (email = 'user@test.com', phone = '555-1234') WHERE contact_id = 45;", "MODIFY contacts SET email = 'user@test.com' ALSO phone = '555-1234' WHERE contact_id = 45;"],
          answer: 0,
          explain: "Multiple column assignments in one UPDATE are separated by commas after a single SET."
        },
        {
          id: "mysql-25", topic: "SELECT",
          q: "Which query lists all inventory records where item_name starts with the letter C?",
          options: ["SELECT * FROM inventory WHERE item_name = 'C*';", "SELECT * FROM inventory WHERE item_name CONTAINS 'C_';", "SELECT * FROM inventory WHERE item_name MATCHES '^C';", "SELECT * FROM inventory WHERE item_name LIKE 'C%';"],
          answer: 3,
          explain: "LIKE with % matches any string after C. _ matches exactly one character, and = needs an exact value."
        },
        {
          id: "mysql-26", topic: "SELECT",
          code: "SELECT * FROM students\nWHERE major = 'CS' OR major = 'IT' AND gpa >= 3.5;",
          q: "Based on standard SQL operator precedence, how does MariaDB group these conditions?",
          options: ["(major = 'CS' OR major = 'IT') AND gpa >= 3.5", "major = 'CS' OR (major = 'IT' AND gpa >= 3.5)", "(major = 'CS' AND gpa >= 3.5) OR major = 'IT'", "Sequentially from left to right regardless of operators"],
          answer: 1,
          explain: "AND binds tighter than OR, so it becomes CS major OR (IT major with gpa >= 3.5). Add parentheses when in doubt."
        },
        {
          id: "mysql-27", topic: "SELECT",
          q: "Which query retrieves the 5 most recently registered accounts from accounts based on created_at?",
          options: ["SELECT * FROM accounts ORDER BY created_at DESC LIMIT 5;", "SELECT TOP 5 * FROM accounts ORDER BY created_at ASC;", "SELECT * FROM accounts WHERE created_at = MAX(5) ORDER BY created_at;", "SELECT * FROM accounts LIMIT 5 SORT BY created_at LATEST;"],
          answer: 0,
          explain: "Newest first means ORDER BY created_at DESC, then LIMIT 5. TOP is not MariaDB syntax."
        },
        {
          id: "mysql-28", topic: "DELETE",
          q: "Which statement removes all records from session_logs where last_login is older than 2023-01-01?",
          options: ["DROP FROM session_logs WHERE last_login < '2023-01-01';", "REMOVE FROM session_logs WHERE last_login < '2023-01-01';", "DELETE FROM session_logs WHERE last_login < '2023-01-01';", "CLEAR session_logs WHERE last_login < '2023-01-01';"],
          answer: 2,
          explain: "DELETE FROM table WHERE condition; removes matching rows. DROP would remove the whole table."
        },
        {
          id: "mysql-29", topic: "DELETE",
          q: "When comparing DELETE FROM accounts; with TRUNCATE TABLE accounts;, why is TRUNCATE significantly faster on large tables?",
          options: ["DELETE scans tables in parallel, causing memory thrashing", "TRUNCATE drops and recreates the table structure or deallocates data pages instead of removing rows individually and writing row-level undo logs", "DELETE automatically rebuilds indexes after every row deletion", "TRUNCATE skips transaction lock verification while DELETE requires admin authentication"],
          answer: 1,
          explain: "TRUNCATE works at the page level with minimal logging, while DELETE removes rows one at a time with undo logging."
        },
        {
          id: "mysql-30", topic: "Constraints",
          q: "A developer executes DELETE FROM departments WHERE dept_id = 5; but MariaDB blocks it with a foreign key constraint violation. What condition caused this?",
          options: ["The departments table has no active primary key", "Child records in another table (e.g., employees) reference dept_id = 5 as a foreign key", "DELETE is disabled on numeric department IDs", "The XAMPP Apache service was stopped before the query"],
          answer: 1,
          explain: "You cannot remove a parent row while child rows still reference it. Delete or reassign the children first, or use ON DELETE CASCADE."
        }
      ]
    },

    /* ==========================================================
       ORACLE IV - PHP PROGRAMMING
       ========================================================== */
    {
      id: "oracle4",
      name: "Oracle IV",
      subtitle: "PHP Programming",
      tag: "PHP",
      mark: "IV",
      color: "#C2417B",
      time: "10:45 - 12:00",
      notes: [
        {
          title: "How PHP runs",
          kicker: "The basics",
          bullets: [
            "PHP is a server-side language: the server executes the script and sends standard HTML to the client. The browser never sees the PHP code.",
            "Files use the .php extension and must sit in a web server document root (htdocs, public_html) configured to parse PHP.",
            "Code lives inside <?php ... ?> tags. echo outputs text; print outputs text and returns 1, so it can be used inside expressions.",
            "Keywords (if, echo, function) are case-insensitive; variable names are case-sensitive.",
            "Comments: // and # are single-line, /* ... */ is multi-line.",
            "A PHP file can mix PHP with HTML: everything outside the <?php ?> tags is output as-is, which is why templates look like HTML with PHP islands.",
            "Because the code runs on the server, the user can never read it through \"view source\" - only the HTML it produced."
          ]
        },
        {
          title: "Variables, constants, and types",
          kicker: "The pieces",
          bullets: [
            "Variables start with $ and must begin with a letter or underscore, never a digit: $2ndPlayer is invalid.",
            "PHP is dynamically typed. gettype() returns \"integer\", \"double\", \"string\", \"boolean\", \"array\", \"NULL\", and so on.",
            "\"15\" + 5 is 20 as an integer: numeric strings convert in arithmetic.",
            "isset($x) is false when $x is NULL or undefined. is_array($x) returns a boolean.",
            "Constants are immutable: const MAX_SIZE = 100; (define() also works). No $ prefix when you use them.",
            "Single-quoted strings are literal; double-quoted strings interpolate variables and escape sequences. Concatenate with a dot: \"Score: \" . 100.",
            "Variable names are case-sensitive ($Name and $name are different variables), while function names are not.",
            "isset() checks existence, not truthiness: an empty string still counts as set, but null does not."
          ]
        },
        {
          title: "Operators and precedence",
          kicker: "The traps",
          bullets: [
            "Arithmetic: + - * / % and ** (exponent). ** binds tighter than *, so 10 + 4 * 2 ** 3 = 10 + 4 * 8 = 42.",
            "$x++ returns the old value then increments; ++$x increments first.",
            "== compares values loosely (\"0\" == false is true); === requires equal value AND type (\"25\" === 25 is false).",
            "<=> (spaceship) returns -1 if left is smaller, 0 if equal, 1 if larger.",
            "$a = true and false; assigns true, because = binds tighter than and. Use && in expressions.",
            "?? (null coalescing) returns the left side if it exists and is not NULL, otherwise the right side.",
            "Assignment is right-associative; and/or have lower precedence than assignment.",
            "Every operator has a precedence and associativity, like arithmetic: when in doubt, add parentheses - they cost nothing and prevent the classic traps.",
            "Loose comparisons (==) can surprise: 0 == \"0\" is true and \"\" == false is true. Use === when the type matters."
          ]
        },
        {
          title: "Functions, scope, and types",
          kicker: "The logic",
          bullets: [
            "Functions do not see outer variables (no automatic inheritance): use parameters, global, or a closure's use keyword.",
            "Default parameters: function f($price, $tax = 0.05). Calling f(100) uses the default tax.",
            "Prefix a parameter with & to pass by reference: function increment(&$val) changes the caller's variable.",
            "Closures capture outer variables with use: function () use ($name) { ... }.",
            "Type declarations: int, float, string, bool, and return types. In non-strict mode, 4.8 becomes 4 for an int parameter. declare(strict_types=1); at the top of the file throws a TypeError instead of coercing.",
            "Recursion: a function that calls itself needs a base case, e.g. countdown(4) = 4+3+2+1 = 10.",
            "Local scope means variables created inside a function disappear when it returns; outer variables need an explicit parameter, the global keyword, or a use clause.",
            "Type declarations apply to parameters and return values: function add(int $a, int $b): int { return $a + $b; }",
            "explode(delimiter, string) splits a string into an array; implode(glue, array) joins an array back into a string."
          ]
        }
      ],
      terms: [
        { term: "PHP", def: "PHP: Hypertext Preprocessor, a server-side scripting language." },
        { term: "echo", def: "Language construct that outputs text; returns nothing." },
        { term: "print", def: "Outputs text and returns 1, so it works in expressions." },
        { term: "Interpolation", def: "Double-quoted strings substitute variable values." },
        { term: "isset()", def: "True if the variable exists and is not NULL." },
        { term: "const", def: "Defines an immutable constant, e.g. const MAX_SIZE = 100;" },
        { term: "== vs ===", def: "Loose value comparison vs strict value-and-type comparison." },
        { term: "Spaceship <=>", def: "Returns -1, 0 or 1 for less than, equal, greater than." },
        { term: "Null coalescing ??", def: "Uses the left value if set and not NULL, else the right." },
        { term: "Pass by reference", def: "A & parameter shares the caller's variable." },
        { term: "Closure", def: "Anonymous function; captures outer variables with use." },
        { term: "strict_types", def: "declare(strict_types=1) enforces exact argument and return types." },
        { term: "Recursion", def: "A function calling itself with a base case." },
        { term: "explode()", def: "Splits a string into an array by a delimiter." }
      ],
      questions: [
        {
          id: "php-1", topic: "PHP Basics",
          q: "What does the acronym PHP stand for in modern web development?",
          options: ["Personal Home Page", "PHP: Hypertext Preprocessor", "Private Hosting Protocol", "Preprocessed Hypertext Page"],
          answer: 1,
          explain: "It is a recursive acronym: PHP: Hypertext Preprocessor. The old name was Personal Home Page."
        },
        {
          id: "php-2", topic: "PHP Basics",
          q: "Which correctly describes how PHP scripts are processed?",
          options: ["Compiled directly in the client browser engine", "Executed on the server, generating standard HTML output sent to the client", "Converted into CSS stylesheets before execution", "They require client-side browser plugins"],
          answer: 1,
          explain: "PHP runs server-side. The browser receives only the resulting HTML, CSS, and JS."
        },
        {
          id: "php-3", topic: "PHP Basics",
          q: "How does PHP handle case sensitivity for keywords (if, echo) and user-defined variable names?",
          options: ["Keywords are case-sensitive, variables are case-insensitive", "Both are strictly case-sensitive", "Keywords are case-insensitive, variable names are case-sensitive", "Both are completely case-insensitive"],
          answer: 2,
          explain: "IF and if are the same, but $Name and $name are different variables."
        },
        {
          id: "php-4", topic: "PHP Basics",
          q: "Which output statement returns a boolean-like integer value of 1, allowing it to be used within complex expressions?",
          options: ["print", "echo", "var_dump()", "printf()"],
          answer: 0,
          explain: "echo returns nothing, while print returns 1, so print can sit inside an expression."
        },
        {
          id: "php-5", topic: "PHP Basics",
          q: "Which syntax option represents a valid multi-line comment block in PHP?",
          options: ["<!-- Comment -->", "# Comment #", "/* Comment */", "// Comment //"],
          answer: 2,
          explain: "/* ... */ is the multi-line comment. # and // are single-line comments, and <!-- --> is HTML. Note: the original reviewer key said B, but that is an error in that key."
        },
        {
          id: "php-6", topic: "PHP Basics",
          code: "<?php echo \"Web\", \" \", \"Development\"; ?>",
          q: "What is the expected output?",
          options: ["Syntax Error: echo cannot accept multiple arguments separated by commas.", "Web Development", "Web", "(\"Web\", \" \", \"Development\")"],
          answer: 1,
          explain: "echo accepts multiple comma-separated arguments and prints them in order: Web + space + Development."
        },
        {
          id: "php-7", topic: "PHP Basics",
          q: "Where must a PHP file be placed for a web browser to execute and render its server-side logic?",
          options: ["In the client browser's local cache directory", "Embedded inside an external JavaScript file (.js)", "Inside a web server document root directory (e.g., htdocs or public_html) configured with PHP parsing", "On any local directory without requiring web server software"],
          answer: 2,
          explain: "The web server must receive the request and pass the .php file to the PHP interpreter, so it belongs in the document root."
        },
        {
          id: "php-8", topic: "Variables",
          q: "Which of the following is an INVALID variable name in PHP?",
          options: ["$_count", "$totalAmount", "$2ndPlayer", "$user_name"],
          answer: 2,
          explain: "After the $, a name must start with a letter or underscore, not a digit. $2ndPlayer is invalid."
        },
        {
          id: "php-9", topic: "Data Types",
          code: "$val = \"15\";\n$result = $val + 5;\necho gettype($result);",
          q: "What will be the output and data type of $result?",
          options: ["integer", "string", "double", "NULL"],
          answer: 0,
          explain: "The numeric string \"15\" converts to a number in arithmetic, so 15 + 5 is the integer 20, and gettype prints integer."
        },
        {
          id: "php-10", topic: "Strings",
          q: "What is the structural difference between single-quoted and double-quoted strings in PHP?",
          options: ["Single-quoted strings parse variables inside them, double-quoted do not", "Double-quoted strings evaluate variable interpolation and escape sequences, while single-quoted strings treat text literally", "Single-quoted strings are used exclusively for multi-line blocks", "Double-quoted strings automatically escape HTML tags"],
          answer: 1,
          explain: "'$name' stays literal in single quotes; \"$name\" interpolates the variable in double quotes."
        },
        {
          id: "php-11", topic: "Constants",
          q: "Which statement correctly defines an immutable constant in PHP?",
          options: ["$MAX_SIZE = 100;", "const MAX_SIZE = 100;", "var MAX_SIZE = 100;", "setconstant(\"MAX_SIZE\", 100);"],
          answer: 1,
          explain: "const (or define) creates a constant that cannot be changed. $MAX_SIZE is just a variable."
        },
        {
          id: "php-12", topic: "Scope",
          code: "$score = 50;\nfunction displayScore() {\n    echo $score;\n}\ndisplayScore();",
          q: "What will happen when running this code?",
          options: ["Outputs 50.", "Outputs 0.", "Triggers an Undefined Variable warning/notice and outputs nothing.", "Throws a fatal compilation error."],
          answer: 2,
          explain: "Functions have their own scope and do not inherit outer variables. Pass $score as a parameter or declare global $score;."
        },
        {
          id: "php-13", topic: "Functions",
          q: "How does isset() respond when evaluating a variable that has been explicitly assigned NULL?",
          options: ["Returns true.", "Returns false.", "Throws a TypeError.", "Converts the variable to 0."],
          answer: 1,
          explain: "isset() is false for NULL and for undefined variables. array_key_exists() is different for NULL values."
        },
        {
          id: "php-14", topic: "Functions",
          q: "What data type does the expression is_array(\"PHP\") return?",
          options: ["String", "Array", "Boolean", "Integer"],
          answer: 2,
          explain: "is_array() is a predicate: it returns true or false (a boolean). Here, false, since \"PHP\" is a string."
        },
        {
          id: "php-15", topic: "Operators",
          code: "$x = 10;\n$y = $x++;\necho \"\\$x:$x, \\$y:$y\";",
          q: "What is the printed output?",
          options: ["$x:10, $y:10", "$x:11, $y:10", "$x:11, $y:11", "$x:10, $y:11"],
          answer: 1,
          explain: "Post-increment returns the old value to $y (10) then increments $x to 11."
        },
        {
          id: "php-16", topic: "Operators",
          q: "What is the evaluated result of \"25\" === 25?",
          options: ["true", "false", "1", "Syntax Error"],
          answer: 1,
          explain: "=== requires the same type: string vs integer, so it is false. \"25\" == 25 would be true."
        },
        {
          id: "php-17", topic: "Operators",
          q: "What is the return value of the spaceship operator expression 15 <=> 20?",
          options: ["0", "1", "-1", "false"],
          answer: 2,
          explain: "15 is less than 20, so <=> returns -1. It returns 0 for equal and 1 for greater."
        },
        {
          id: "php-18", topic: "Operators",
          code: "$status = true and false;\nvar_dump($status);",
          q: "What value is stored in $status?",
          options: ["bool(true)", "bool(false)", "NULL", "int(0)"],
          answer: 0,
          explain: "= binds tighter than and, so it is read as ($status = true) and false;. $status becomes true. Use && to avoid this trap."
        },
        {
          id: "php-19", topic: "Operators",
          code: "$user = $_POST['name'] ?? 'Anonymous';",
          q: "What is the behavior of the null coalescing operator (??) here?",
          options: ["Assigns 'Anonymous' if $_POST['name'] is boolean false", "Returns $_POST['name'] if it exists and is not NULL; otherwise returns 'Anonymous'", "Converts $_POST['name'] to an integer first", "Throws an exception if $_POST['name'] is not set"],
          answer: 1,
          explain: "?? checks existence and NULL, not general falsiness. An empty string or 0 would still be returned."
        },
        {
          id: "php-20", topic: "Strings",
          code: "$text = \"Score: \".100;",
          q: "What is the output?",
          options: ["Score: 100", "Syntax Error due to data type mismatch", "Score:", "100"],
          answer: 0,
          explain: "The dot concatenates; the integer 100 is converted to the string \"100\"."
        },
        {
          id: "php-21", topic: "Precedence",
          q: "Evaluate using standard PHP operator precedence: 10 + 4 * 2 ** 3",
          options: ["112", "42", "224", "512"],
          answer: 1,
          explain: "** first (2**3 = 8), then * (4*8 = 32), then + (10 + 32 = 42)."
        },
        {
          id: "php-22", topic: "Operators",
          q: "What does the loose comparison \"0\" == false evaluate to in PHP?",
          options: ["true", "false", "NULL", "Syntax Error"],
          answer: 0,
          explain: "The string \"0\" is falsy, so the loose comparison is true. This is exactly why === exists."
        },
        {
          id: "php-23", topic: "Functions",
          q: "Which symbol must prefix a parameter in a function definition to pass the argument by reference?",
          options: ["*", "%", "&", "@"],
          answer: 2,
          explain: "The ampersand (&) makes the parameter share the caller's variable instead of copying it."
        },
        {
          id: "php-24", topic: "Functions",
          code: "function calculateTotal($price, $tax = 0.05) {\n    return $price + ($price * $tax);\n}\necho calculateTotal(100);",
          q: "What is the output of this function call?",
          options: ["100", "105", "Fatal Error: Missing argument 2.", "0"],
          answer: 1,
          explain: "The omitted second argument uses the default 0.05: 100 + 100*0.05 = 105."
        },
        {
          id: "php-25", topic: "Closures",
          q: "How can an anonymous function (closure) access a variable from its outer lexical scope?",
          options: ["By declaring the variable with global inside the function body", "By attaching the use keyword with the variable after the parameter list", "By using the import keyword inside the parameter list", "Outer variables are inherited automatically without keywords"],
          answer: 1,
          explain: "Closures capture with use ($var): function () use ($name) { ... }. Unlike JavaScript, it is not automatic."
        },
        {
          id: "php-26", topic: "Types",
          code: "function addNumbers(int $a, int $b): int {\n    return $a + $b;\n}",
          q: "Under standard (non-strict) mode, what is returned by addNumbers(4.8, 3.2)?",
          options: ["7", "8.0", "TypeError exception", "8"],
          answer: 0,
          explain: "In coercive mode, floats are truncated to ints: 4 + 3 = 7. (PHP 8.1+ may emit a deprecation notice for the lossy conversion.)"
        },
        {
          id: "php-27", topic: "Types",
          q: "What is the effect of placing declare(strict_types=1); at the very top of a PHP file?",
          options: ["Disables all dynamic array operations", "Prevents functions from returning scalar values", "Enforces strict type checking for function arguments and return types, throwing a TypeError on mismatches", "Forces all variables to be declared with explicit type keywords"],
          answer: 2,
          explain: "Strict mode turns silent coercion into a TypeError. It must be the first statement in the file."
        },
        {
          id: "php-28", topic: "Functions",
          code: "function countdown($n) {\n    if ($n <= 1) {\n        return 1;\n    }\n    return $n + countdown($n - 1);\n}\necho countdown(4);",
          q: "What is the output of this recursive function?",
          options: ["24", "10", "4", "1"],
          answer: 1,
          explain: "4 + 3 + 2 + 1 = 10. The base case at n <= 1 stops the recursion."
        },
        {
          id: "php-29", topic: "Arrays",
          q: "Which built-in PHP function splits a string into an array based on a designated delimiter string?",
          options: ["implode()", "explode()", "str_split()", "array_push()"],
          answer: 1,
          explain: "explode(delimiter, string) splits; implode() joins an array back into a string."
        },
        {
          id: "php-30", topic: "References",
          code: "function incrementValue(&$val) {\n    $val += 20;\n}\n$num = 10;\nincrementValue($num);\necho $num;",
          q: "What is the output of this pass-by-reference program?",
          options: ["10", "20", "30", "NULL"],
          answer: 2,
          explain: "&$val shares $num, so adding 20 inside the function changes $num to 30."
        }
      ]
    }
  ]
};
