// All study content for Big Data Analytics Units 6, 7, 8

const FLASHCARDS = [
  // ===== UNIT 6: Supervised Data Mining =====
  {
    id: 1, unit: 6,
    question: "What is supervised learning, and what are its two main output types?",
    answer: "Learning a mapping from input features to a labeled output. The two types are Classification (predicts a discrete category) and Regression (predicts a continuous number)."
  },
  {
    id: 2, unit: 6,
    question: "What does KNN stand for and what is its core prediction strategy?",
    answer: "K-Nearest Neighbors. To classify a new point, find the K training examples with the smallest distance, then take a majority vote of their labels."
  },
  {
    id: 3, unit: 6,
    question: "How do you choose K in KNN, and what is a common starting heuristic?",
    answer: "K is a hyperparameter tuned via cross-validation. A common heuristic is K = √n where n = number of training samples. Small K → high variance (overfitting); Large K → high bias (underfitting)."
  },
  {
    id: 4, unit: 6,
    question: "What distance metric does KNN most commonly use? Give the formula.",
    answer: "Euclidean distance: √(Σ(xᵢ − yᵢ)²). Manhattan distance (Σ|xᵢ − yᵢ|) is an alternative that is less sensitive to outliers."
  },
  {
    id: 5, unit: 6,
    question: "What is the core 'naïve' assumption in Naïve Bayes?",
    answer: "That all features are conditionally independent given the class label. This is rarely true in practice, but the classifier works well regardless."
  },
  {
    id: 6, unit: 6,
    question: "Write out the Naïve Bayes formula in words.",
    answer: "P(Class | Features) ∝ P(Class) × P(Feature₁ | Class) × P(Feature₂ | Class) × … The predicted class is the one with the highest posterior probability."
  },
  {
    id: 7, unit: 6,
    question: "What criterion does a Decision Tree use to choose the best split?",
    answer: "A measure of impurity reduction. CART uses Gini impurity; ID3/C4.5 use Information Gain (Entropy). The split that maximally reduces impurity is chosen."
  },
  {
    id: 8, unit: 6,
    question: "What is pruning in a Decision Tree, and why do we do it?",
    answer: "Removing branches that add little predictive power to prevent overfitting. Pre-pruning stops growth early (max depth, min samples per leaf); post-pruning removes branches after full growth."
  },
  {
    id: 9, unit: 6,
    question: "How does a Regression Tree differ from a Classification Tree?",
    answer: "Leaf nodes predict a continuous numeric value (the mean of training points in that leaf) instead of a class label. The split criterion minimizes RSS (Residual Sum of Squares)."
  },
  {
    id: 10, unit: 6,
    question: "What is a Random Forest and how does it reduce overfitting?",
    answer: "An ensemble of Decision Trees, each trained on a bootstrapped sample with a random subset of features at each split. Predictions are averaged (regression) or majority-voted (classification), reducing variance."
  },
  {
    id: 11, unit: 6,
    question: "What is the difference between Bagging and Boosting?",
    answer: "Bagging trains trees in parallel on bootstrap samples to reduce variance (e.g., Random Forest). Boosting trains trees sequentially — each corrects the errors of the previous — to reduce bias (e.g., Gradient Boosting, XGBoost)."
  },
  {
    id: 12, unit: 6,
    question: "List the 6 steps of CRISP-DM in order.",
    answer: "1. Business Understanding → 2. Data Understanding → 3. Data Preparation → 4. Modeling → 5. Evaluation → 6. Deployment. The process is cyclical, not linear."
  },
  {
    id: 13, unit: 6,
    question: "Which CRISP-DM phase takes the most time, and roughly how much?",
    answer: "Data Preparation (also called data wrangling). It typically accounts for 60–80% of total project effort."
  },
  {
    id: 14, unit: 6,
    question: "What is overfitting, and what symptoms indicate it?",
    answer: "A model learns training data noise and fails to generalize. Symptom: very low training error but high test error (large train/test gap)."
  },
  {
    id: 15, unit: 6,
    question: "What four values make up a confusion matrix, and which metric uses all four?",
    answer: "True Positive (TP), True Negative (TN), False Positive (FP), False Negative (FN). F1 Score = 2 × (Precision × Recall) / (Precision + Recall) uses all four via Precision = TP/(TP+FP) and Recall = TP/(TP+FN)."
  },

  // ===== UNIT 7: Unsupervised Data Mining =====
  {
    id: 16, unit: 7,
    question: "What is the key difference between supervised and unsupervised learning?",
    answer: "Supervised learning uses labeled data (known output) to learn a mapping. Unsupervised learning finds hidden structure in unlabeled data — there is no 'correct answer' to train against."
  },
  {
    id: 17, unit: 7,
    question: "How does agglomerative hierarchical clustering work, step by step?",
    answer: "1. Each point starts as its own cluster. 2. Find the two closest clusters and merge them. 3. Repeat until one cluster remains. The result is a dendrogram showing all merges."
  },
  {
    id: 18, unit: 7,
    question: "What are the four common linkage methods in hierarchical clustering?",
    answer: "Single linkage (min distance between clusters), Complete linkage (max distance), Average linkage (mean distance), Ward's method (minimizes within-cluster variance — usually best for compact clusters)."
  },
  {
    id: 19, unit: 7,
    question: "Walk through the steps of the K-Means algorithm.",
    answer: "1. Initialize K centroids randomly. 2. Assign each point to its nearest centroid. 3. Recompute each centroid as the mean of its assigned points. 4. Repeat 2–3 until assignments no longer change (convergence)."
  },
  {
    id: 20, unit: 7,
    question: "What is the Elbow Method and what does it help determine?",
    answer: "Plot Within-Cluster Sum of Squares (WCSS) against K. The 'elbow' — the point where adding more clusters yields diminishing WCSS reduction — indicates the optimal K."
  },
  {
    id: 21, unit: 7,
    question: "What are two key limitations of K-Means vs. Hierarchical Clustering?",
    answer: "K-Means: (1) requires specifying K in advance; (2) sensitive to outliers and initialization; (3) assumes spherical clusters. Hierarchical avoids (1) but is O(n²) or worse — doesn't scale to large datasets."
  },
  {
    id: 22, unit: 7,
    question: "State the formulas for Euclidean and Manhattan distance.",
    answer: "Euclidean: √(Σ(xᵢ−yᵢ)²) — straight-line, sensitive to scale. Manhattan: Σ|xᵢ−yᵢ| — sum of absolute differences, less sensitive to outliers. Both require feature normalization before use."
  },
  {
    id: 23, unit: 7,
    question: "What is Jaccard similarity and when should you use it?",
    answer: "Jaccard = |A ∩ B| / |A ∪ B|. Use it for binary or set-valued data (e.g., product tags, transaction items). Range 0 (no overlap) to 1 (identical sets). Unlike Euclidean, it ignores shared absences."
  },
  {
    id: 24, unit: 7,
    question: "What is Association Rule Analysis? Define an association rule.",
    answer: "Finds co-occurrence patterns in transaction data. A rule X → Y means 'customers who buy X also tend to buy Y.' Measured by Support, Confidence, and Lift."
  },
  {
    id: 25, unit: 7,
    question: "Define Support, Confidence, and Lift for a rule X → Y.",
    answer: "Support = P(X ∩ Y): how often both appear together. Confidence = P(Y|X) = Support / P(X): how often Y follows X. Lift = Confidence / P(Y): how much more likely Y is given X vs. chance. Lift > 1 = positive association."
  },
  {
    id: 26, unit: 7,
    question: "What is the Apriori principle and how does it speed up association rule mining?",
    answer: "If an itemset is infrequent, all its supersets are also infrequent. This allows pruning: generate only candidate itemsets whose subsets are already frequent, massively reducing search space."
  },
  {
    id: 27, unit: 7,
    question: "What are the typical preprocessing steps in a text mining pipeline?",
    answer: "1. Tokenize (split into words). 2. Lowercase. 3. Remove stop words (the, is, and). 4. Stem or lemmatize (running → run). 5. Compute TF-IDF weights. 6. Apply ML model."
  },
  {
    id: 28, unit: 7,
    question: "What is TF-IDF and what problem does it solve?",
    answer: "Term Frequency–Inverse Document Frequency. TF = frequency of word in doc; IDF = log(N / #docs containing word). Multiplied together, common words (high TF, low IDF) get low scores; discriminative words get high scores."
  },
  {
    id: 29, unit: 7,
    question: "What is a dendrogram and how do you 'cut' it to get clusters?",
    answer: "A tree diagram showing hierarchical merges. The y-axis is the distance at which clusters were merged. Drawing a horizontal line at a chosen height gives the clusters below that threshold."
  },
  {
    id: 30, unit: 7,
    question: "In the Candy Bar case study, what was the goal and which algorithm was used?",
    answer: "Segment candy bars by nutritional profile (calories, fat, sugar, sodium, protein) without predefined groups. K-Means clustering was applied; the elbow method determined the optimal K. Clusters were then named based on their nutritional profiles."
  },

  // ===== UNIT 8: Distributed Data Processing =====
  {
    id: 31, unit: 8,
    question: "Name the 5 stages of the Big Data Ecosystem pipeline in order.",
    answer: "Sources → Ingestion → Storage → Processing → Consumption. Example tools: IoT/DBs → Kafka → HDFS/S3 → Spark/Flink → BI dashboards/APIs."
  },
  {
    id: 32, unit: 8,
    question: "What is HDFS? Describe its core architecture and design goal.",
    answer: "Hadoop Distributed File System. Files are split into large blocks (128 MB default), replicated across DataNodes (default 3×). Optimized for high-throughput sequential reads of large files, not low-latency random access."
  },
  {
    id: 33, unit: 8,
    question: "What are the NameNode and DataNode in HDFS?",
    answer: "NameNode: stores metadata (file names, block locations, replication info) — the 'directory' of the filesystem. DataNode: stores actual data blocks. Multiple DataNodes hold copies of each block for fault tolerance."
  },
  {
    id: 34, unit: 8,
    question: "How does MapReduce work? Describe the three phases.",
    answer: "Map: each node processes its local data partition and emits (key, value) pairs. Shuffle & Sort: pairs are regrouped by key across all nodes. Reduce: an aggregation function is applied to all values for each key. Result is written to disk."
  },
  {
    id: 35, unit: 8,
    question: "What is Apache Spark's key advantage over MapReduce?",
    answer: "In-memory computation via RDDs (Resilient Distributed Datasets). MapReduce writes intermediate results to disk between steps; Spark keeps them in RAM, making iterative algorithms 10–100× faster."
  },
  {
    id: 36, unit: 8,
    question: "What is an RDD in Spark? What are transformations vs. actions?",
    answer: "RDD = Resilient Distributed Dataset — an immutable, partitioned in-memory collection. Transformations (map, filter, join) are lazy and build a DAG. Actions (collect, count, save) trigger actual execution."
  },
  {
    id: 37, unit: 8,
    question: "What is Apache Flink's defining characteristic vs. Spark?",
    answer: "Flink is a true event-streaming engine — processes each event as it arrives with event-time semantics. Spark Streaming uses micro-batching (collects events into small batches). Flink has lower latency and stronger ordering guarantees."
  },
  {
    id: 38, unit: 8,
    question: "What is Amazon S3 in the Big Data ecosystem, and how does it differ from HDFS?",
    answer: "S3 is cloud object storage (not a POSIX filesystem). It is cheaper and infinitely scalable, commonly used as a data lake. Unlike HDFS, it separates storage from compute — Spark/Athena query S3 data directly."
  },
  {
    id: 39, unit: 8,
    question: "What is Serverless SQL (e.g., Amazon Athena) and when is it ideal?",
    answer: "Query data directly in S3 using SQL without provisioning a cluster. Pay per query (per TB scanned). Ideal for ad-hoc analysis on infrequently accessed data. Not ideal for high-frequency low-latency queries."
  },
  {
    id: 40, unit: 8,
    question: "What is the difference between batch processing and stream processing?",
    answer: "Batch: processes bounded (finite) datasets on a schedule (e.g., nightly ETL). Higher latency, simpler fault recovery. Stream: processes unbounded (continuous) data as events arrive. Lower latency, more complex state management."
  },
  {
    id: 41, unit: 8,
    question: "How does HDFS achieve fault tolerance?",
    answer: "Block replication: each block is stored on multiple DataNodes (default 3). If a node fails, the NameNode detects missing replicas via heartbeats and re-replicates from surviving copies. Rack-awareness places copies on different racks."
  },
  {
    id: 42, unit: 8,
    question: "Compare MapReduce, Spark, and Flink in one sentence each.",
    answer: "MapReduce: disk-based batch, simple but slow for iterative jobs. Spark: in-memory batch + micro-batch streaming, fast and general-purpose. Flink: true event-streaming with low latency, event-time semantics, and strong consistency."
  }
];

// ===========================
const QUIZ_QUESTIONS = [
  // --- Unit 6 (7 questions) ---
  {
    id: 1, unit: 6,
    question: "In the KNN algorithm, what happens as you increase K from 1 to the size of the entire training set?",
    choices: [
      "The model becomes more complex and increasingly overfits",
      "The model becomes smoother and may begin to underfit",
      "Prediction speed increases dramatically",
      "The distance metric becomes irrelevant and can be removed"
    ],
    correctIndex: 1,
    explanation: "Larger K averages over more neighbors, smoothing the decision boundary. At K = n (all points), every prediction is the majority class — maximum underfitting."
  },
  {
    id: 2, unit: 6,
    question: "Which of the following best describes the 'naïve' assumption in Naïve Bayes?",
    choices: [
      "The training dataset is assumed to be very small",
      "All features are conditionally independent given the class label",
      "All features receive equal weight in the final prediction",
      "Only numeric features can be used as inputs"
    ],
    correctIndex: 1,
    explanation: "Naïve Bayes assumes P(F₁, F₂, … | Class) = P(F₁|Class) × P(F₂|Class) × … This conditional independence simplifies computation enormously."
  },
  {
    id: 3, unit: 6,
    question: "In CRISP-DM, which step comes immediately AFTER 'Data Preparation'?",
    choices: [
      "Business Understanding",
      "Data Understanding",
      "Modeling",
      "Deployment"
    ],
    correctIndex: 2,
    explanation: "The CRISP-DM order is: Business Understanding → Data Understanding → Data Preparation → Modeling → Evaluation → Deployment."
  },
  {
    id: 4, unit: 6,
    question: "A Random Forest reduces overfitting compared to a single Decision Tree primarily by:",
    choices: [
      "Using a much larger training dataset each time",
      "Limiting every tree to exactly 3 levels of depth",
      "Averaging predictions across many trees trained on random bootstrap samples and feature subsets",
      "Applying L2 regularization directly to each leaf node"
    ],
    correctIndex: 2,
    explanation: "Bootstrap sampling + random feature subsets decorrelate the trees so their errors cancel out when aggregated, reducing variance without increasing bias."
  },
  {
    id: 5, unit: 6,
    question: "A model achieves 99% accuracy on training data but only 62% on held-out test data. This is most likely:",
    choices: [
      "Underfitting — the model is too simple for the data",
      "Overfitting — the model learned training noise and fails to generalize",
      "A data leakage problem caused by the train/test split",
      "Correct behavior — a 37-point gap is expected and acceptable"
    ],
    correctIndex: 1,
    explanation: "A large gap between training accuracy and test accuracy is the classic signature of overfitting."
  },
  {
    id: 6, unit: 6,
    question: "In the 24/7 Fitness Center case study, the target variable (what the model is predicting) is:",
    choices: [
      "The number of gym visits per month",
      "The customer's expected lifetime revenue",
      "Whether a prospect will purchase a gym membership (Yes / No)",
      "Which membership tier to recommend to each prospect"
    ],
    correctIndex: 2,
    explanation: "The goal was binary classification: predict membership purchase (Yes/No) based on prospect demographics and fitness history."
  },
  {
    id: 7, unit: 6,
    question: "Which ensemble method trains its models SEQUENTIALLY, where each new model focuses on correcting errors of the previous one?",
    choices: [
      "Bagging",
      "Random Forest",
      "Boosting",
      "Stacking"
    ],
    correctIndex: 2,
    explanation: "Boosting (AdaBoost, Gradient Boosting, XGBoost) fits models one at a time, with each new model weighted to focus on the observations the previous model got wrong."
  },

  // --- Unit 7 (7 questions) ---
  {
    id: 8, unit: 7,
    question: "What does a dendrogram represent in hierarchical clustering?",
    choices: [
      "The decision boundaries learned by a KNN model",
      "The sequence of cluster merges and the distances at which they occurred",
      "The feature importance scores produced by a Random Forest",
      "The probability distribution of class labels in training data"
    ],
    correctIndex: 1,
    explanation: "A dendrogram is a tree diagram where each branch point shows which clusters merged and at what distance. Cutting it at a chosen height yields a flat partition."
  },
  {
    id: 9, unit: 7,
    question: "You run K-Means clustering with K = 3, and after 7 iterations the centroids stop moving. What has occurred?",
    choices: [
      "The algorithm has overfit the data and should be restarted",
      "K was chosen too small and the algorithm got stuck",
      "The algorithm has converged — cluster assignments are stable",
      "All points were classified as outliers and need to be removed"
    ],
    correctIndex: 2,
    explanation: "Convergence means no point changed its cluster assignment in the last iteration, so centroid recomputation produces the same centroids."
  },
  {
    id: 10, unit: 7,
    question: "The Elbow Method is used to:",
    choices: [
      "Determine the optimal maximum depth of a decision tree",
      "Select the optimal number of clusters K in K-Means",
      "Find the best value of K for KNN classification",
      "Decide where to cut a hierarchical dendrogram"
    ],
    correctIndex: 1,
    explanation: "Plot WCSS (Within-Cluster Sum of Squares) vs. K and look for the 'elbow' — the point of diminishing returns — to pick an appropriate K."
  },
  {
    id: 11, unit: 7,
    question: "An association rule has Support = 0.02, Confidence = 0.80, Lift = 4.0. What does a Lift of 4.0 mean?",
    choices: [
      "The rule fires in 4% of all transactions in the dataset",
      "Customers buy item Y four times more often when they bought X than they would by chance alone",
      "The rule has four times more confidence than support",
      "Item Y appears in exactly four times as many baskets as item X"
    ],
    correctIndex: 1,
    explanation: "Lift = Confidence / P(Y). If Lift > 1, the items co-occur more than random chance predicts. Lift = 4 means the rule is 4× more predictive than simply guessing Y from its base rate."
  },
  {
    id: 12, unit: 7,
    question: "Which similarity measure is MOST appropriate for comparing two sets of product tags (binary presence/absence)?",
    choices: [
      "Euclidean distance",
      "Manhattan distance",
      "Pearson correlation coefficient",
      "Jaccard similarity"
    ],
    correctIndex: 3,
    explanation: "Jaccard = |A ∩ B| / |A ∪ B| is designed for set-valued or binary data and ignores shared absences, making it ideal for sparse tag comparisons."
  },
  {
    id: 13, unit: 7,
    question: "In text mining, what is the primary purpose of 'stop word removal'?",
    choices: [
      "Remove words that appear only once across all documents",
      "Remove very common words (the, is, and) that carry little discriminative information",
      "Remove all words below a minimum TF-IDF threshold",
      "Identify and remove misspelled words from documents"
    ],
    correctIndex: 1,
    explanation: "Stop words are high-frequency function words that appear in nearly every document, adding noise without helping distinguish one document from another."
  },
  {
    id: 14, unit: 7,
    question: "In the Candy Bar case study, the analysis was UNSUPERVISED because:",
    choices: [
      "The dataset contained no nutritional values to analyze",
      "There were no predefined group labels — the clusters emerged naturally from the data",
      "The analyst did not actively supervise the software during execution",
      "Random Forest cannot handle nutritional data as input"
    ],
    correctIndex: 1,
    explanation: "Unsupervised learning has no target variable. The analyst wanted to discover natural groupings in nutritional profiles without deciding in advance what the groups should be."
  },

  // --- Unit 8 (6 questions) ---
  {
    id: 15, unit: 8,
    question: "In HDFS, the NameNode is responsible for storing:",
    choices: [
      "All actual data blocks for every file in the filesystem",
      "Metadata: file names, block locations, and replication status",
      "The MapReduce job execution logs and history",
      "The SQL query cache for Hive and HBase"
    ],
    correctIndex: 1,
    explanation: "The NameNode is the 'master' — it only stores the filesystem namespace (directory tree, file-to-block mapping, replication info). DataNodes store the actual blocks."
  },
  {
    id: 16, unit: 8,
    question: "Apache Spark's primary performance advantage over MapReduce is:",
    choices: [
      "It automatically provisions more CPU cores per worker node",
      "It keeps intermediate results in memory (RDDs), avoiding repeated disk I/O between steps",
      "It automatically selects the optimal number of reducer tasks",
      "It compresses all shuffled data with LZ4 encoding by default"
    ],
    correctIndex: 1,
    explanation: "MapReduce writes Map output and Reduce input to HDFS. Spark holds intermediate data in RAM. For multi-step jobs, this eliminates most disk I/O — the bottleneck of MapReduce."
  },
  {
    id: 17, unit: 8,
    question: "Which processing framework is BEST suited for real-time fraud detection on a continuous stream of credit card transactions?",
    choices: [
      "MapReduce (Hadoop)",
      "Hive (batch SQL over HDFS)",
      "Apache Flink",
      "Amazon Athena (Serverless SQL)"
    ],
    correctIndex: 2,
    explanation: "Fraud detection requires processing each event as it arrives with minimal latency. Flink's true event-streaming model is designed for exactly this use case."
  },
  {
    id: 18, unit: 8,
    question: "HDFS achieves fault tolerance primarily through:",
    choices: [
      "RAID disk arrays installed on each DataNode",
      "Replication of each data block across multiple DataNodes",
      "Transaction logging in the NameNode journal",
      "Automatic failover to a standby Spark cluster"
    ],
    correctIndex: 1,
    explanation: "The default replication factor is 3: one local copy and two on a different rack. If a DataNode fails, the NameNode detects it via heartbeat and re-replicates missing blocks."
  },
  {
    id: 19, unit: 8,
    question: "Which stage of the Big Data pipeline is responsible for moving data FROM source systems INTO the storage layer?",
    choices: [
      "Processing",
      "Consumption",
      "Ingestion",
      "Modeling"
    ],
    correctIndex: 2,
    explanation: "Ingestion sits between Sources and Storage. Tools like Apache Kafka, Flume, or AWS Kinesis handle this stage, collecting data and landing it in HDFS or S3."
  },
  {
    id: 20, unit: 8,
    question: "Amazon Athena (Serverless SQL) queries data stored in:",
    choices: [
      "An HDFS cluster running on dedicated EC2 instances",
      "A provisioned Apache Hive metastore cluster",
      "Amazon S3 object storage directly, without a provisioned cluster",
      "Spark in-memory RDDs cached across worker nodes"
    ],
    correctIndex: 2,
    explanation: "Athena reads data directly from S3 using a schema-on-read approach. No cluster to provision or maintain — you define the schema and query immediately."
  }
];

// ===========================
const STUDY_GUIDE = {
  6: {
    title: "Unit 6 — Supervised Data Mining",
    sections: [
      {
        heading: "What Is Supervised Learning?",
        bullets: [
          "Learn a mapping from input features to a known output (label)",
          "Classification: discrete output (e.g., Yes/No, Category A/B/C)",
          "Regression: continuous output (e.g., price, temperature)",
          "Train/test split: train on one portion, evaluate generalization on held-out data",
          "The core challenge: avoid overfitting while minimizing underfitting"
        ]
      },
      {
        heading: "K-Nearest Neighbors (KNN)",
        bullets: [
          "Non-parametric, instance-based — no model is 'learned'; training data is stored and searched at prediction time",
          "Steps: compute distance from new point to all training points → sort → take K closest → majority vote",
          "Distance metrics: Euclidean (most common), Manhattan (robust to outliers)",
          "Always normalize features before KNN (otherwise large-scale features dominate)",
          "Choosing K: K = √n heuristic, or cross-validation. Small K = noisy boundary; Large K = smooth boundary",
          "Pros: simple, no training phase. Cons: slow prediction (O(n)), sensitive to scale and irrelevant features"
        ]
      },
      {
        heading: "Naïve Bayes",
        bullets: [
          "Probabilistic classifier based on Bayes' Theorem",
          "Core assumption: features are conditionally independent given the class",
          "Formula: P(Class | X) ∝ P(Class) × ∏ P(Xᵢ | Class)",
          "Laplace smoothing: add 1 to all counts to avoid zero-probability problem",
          "Works well for text classification, spam filtering, sentiment analysis",
          "Fast training and prediction; interpretable probabilities"
        ]
      },
      {
        heading: "Decision Trees & Classification Trees",
        bullets: [
          "Structure: Root node → internal split nodes → leaf (prediction) nodes",
          "Split criteria: Gini impurity (CART algorithm) or Information Gain / Entropy (ID3, C4.5)",
          "Greedy top-down splitting: choose the single best split at each node",
          "Pre-pruning: stop early (max_depth, min_samples_split, min_samples_leaf)",
          "Post-pruning: grow full tree, then prune back using a validation set",
          "Highly interpretable — rules can be read from root to leaf",
          "Prone to overfitting without pruning; unstable (small data changes → different tree)"
        ]
      },
      {
        heading: "Regression Trees",
        bullets: [
          "Same tree structure, but leaves predict a continuous numeric value",
          "Leaf prediction = mean of all training samples in that leaf",
          "Split criterion: minimize RSS (Residual Sum of Squares) at each node",
          "Same overfitting risk as classification trees — depth control needed"
        ]
      },
      {
        heading: "Ensemble Tree Models",
        bullets: [
          "Bagging: train multiple models on bootstrap samples (sampling with replacement); average results; reduces variance",
          "Random Forest: Bagging + random feature subset at each split → further decorrelates trees",
          "Boosting: sequential training, each model corrects previous errors; reduces bias",
          "AdaBoost: reweights misclassified examples after each round",
          "Gradient Boosting / XGBoost: fits residuals at each step using gradient descent in function space",
          "Random Forest: best for high variance problems; Boosting: best for high bias problems"
        ]
      },
      {
        heading: "CRISP-DM Methodology",
        bullets: [
          "1. Business Understanding: define the problem and success criteria",
          "2. Data Understanding: explore data, assess quality, identify issues",
          "3. Data Preparation: clean, transform, engineer features — takes 60–80% of time",
          "4. Modeling: select and train algorithm(s), tune hyperparameters",
          "5. Evaluation: assess model against business goals, check for data leakage",
          "6. Deployment: integrate into production, monitor performance",
          "Process is iterative and cyclical — often loop back to earlier steps"
        ]
      },
      {
        heading: "Model Evaluation",
        bullets: [
          "Confusion matrix: TP (correct positive), TN (correct negative), FP (false alarm), FN (miss)",
          "Accuracy = (TP + TN) / Total — misleading when classes are imbalanced",
          "Precision = TP / (TP + FP) — 'of positives predicted, how many are real?'",
          "Recall = TP / (TP + FN) — 'of all real positives, how many did we catch?'",
          "F1 = 2 × (P × R) / (P + R) — harmonic mean, balances precision and recall",
          "When to prioritize recall: fraud detection, disease screening (minimize missed cases)",
          "When to prioritize precision: spam filtering (minimize false alarms)"
        ]
      }
    ]
  },
  7: {
    title: "Unit 7 — Unsupervised Data Mining",
    sections: [
      {
        heading: "What Is Unsupervised Learning?",
        bullets: [
          "No target variable — the algorithm finds hidden structure in unlabeled data",
          "Cannot evaluate with accuracy; success is measured by business utility or internal metrics (e.g., silhouette score)",
          "Applications: customer segmentation, anomaly detection, recommendation systems, market basket analysis",
          "Often used as a preprocessing step before supervised modeling"
        ]
      },
      {
        heading: "Hierarchical Cluster Analysis",
        bullets: [
          "Agglomerative (bottom-up): start with N single-point clusters, merge closest pair iteratively",
          "Divisive (top-down): start with one cluster, split recursively — less common",
          "Result: dendrogram showing all merges; cut at height h to get flat clusters",
          "Linkage methods: Single (min distance), Complete (max), Average, Ward's (minimizes intra-cluster variance)",
          "Ward's linkage usually produces compact, spherical clusters",
          "Pros: no K required, visual output. Cons: O(n²)–O(n³) complexity, cannot scale to millions of points"
        ]
      },
      {
        heading: "K-Means Cluster Analysis",
        bullets: [
          "Algorithm: initialize K centroids → assign points to nearest centroid → recompute centroids → repeat until convergence",
          "K-Means++ initialization: selects initial centroids far apart to improve stability",
          "WCSS (Within-Cluster Sum of Squares): the objective function being minimized",
          "Elbow Method: plot WCSS vs. K; choose K at the 'elbow' of diminishing returns",
          "Silhouette Score: measures how similar a point is to its own cluster vs. the nearest other cluster (range –1 to +1)",
          "Pros: fast, scalable (O(nKt)). Cons: requires K upfront, assumes spherical clusters, sensitive to outliers"
        ]
      },
      {
        heading: "Similarity and Distance Measures",
        bullets: [
          "Euclidean: √(Σ(xᵢ−yᵢ)²) — straight-line distance, most common; sensitive to scale",
          "Manhattan: Σ|xᵢ−yᵢ| — city-block distance; less sensitive to outliers",
          "Jaccard: |A∩B| / |A∪B| — for binary/set data; ignores shared absence",
          "Always standardize (z-score) or normalize (min-max) continuous features before computing distances",
          "Choice of distance metric significantly affects clustering results"
        ]
      },
      {
        heading: "Association Rule Analysis",
        bullets: [
          "Discovers co-occurrence patterns: 'Customers who buy X also buy Y'",
          "Support = P(X ∩ Y): frequency of both items appearing together",
          "Confidence = P(Y|X) = Support / P(X): how often the rule is correct",
          "Lift = Confidence / P(Y): how much more likely Y is given X vs. chance. Lift > 1 = positive association; = 1 = independent; < 1 = negative association",
          "Apriori algorithm: iteratively builds frequent itemsets from size 1 upward; prunes infrequent candidates using the Apriori principle",
          "Setting minimum support and confidence thresholds controls rule generation"
        ]
      },
      {
        heading: "Text Mining",
        bullets: [
          "Goal: extract structured, usable features from unstructured text",
          "Preprocessing pipeline: tokenize → lowercase → remove punctuation/stop words → stem/lemmatize",
          "Stemming: rule-based truncation (running → run). Lemmatization: dictionary-based (better, slower)",
          "Bag-of-Words: represent each document as a vector of word counts — loses word order",
          "TF-IDF: TF × IDF = (word freq in doc) × log(N / #docs with word). Down-weights common words, up-weights discriminative ones",
          "After vectorizing, standard ML algorithms (clustering, classification) can be applied"
        ]
      },
      {
        heading: "Candy Bar Case Study (Unit 7)",
        bullets: [
          "Goal: help a student entrepreneur segment candy bars for optimal vending machine selection",
          "Data: USDA nutritional database — calories, total fat, saturated fat, sodium, sugars, protein per 100g",
          "Method: K-Means clustering on normalized nutritional features",
          "Elbow Method used to determine optimal K",
          "Clusters were labeled with business-meaningful names based on dominant nutritional profile",
          "Outcome: identified distinct 'high-protein', 'high-sugar', 'low-cal' groups for targeted display"
        ]
      }
    ]
  },
  8: {
    title: "Unit 8 — Distributed Data Processing",
    sections: [
      {
        heading: "Motivation for Distributed Systems",
        bullets: [
          "Single-machine limitations: memory cap, compute bottleneck, single point of failure",
          "Data volume doubles roughly every 2 years — traditional systems can't keep up",
          "Distributed advantages: data partitioning across nodes, parallel computation, aggregated results",
          "Horizontal scaling (add more machines) vs. vertical scaling (bigger machine) — horizontal is cheaper and more fault-tolerant"
        ]
      },
      {
        heading: "Big Data Ecosystem Pipeline",
        bullets: [
          "Sources: databases, IoT sensors, social media, clickstreams, files",
          "Ingestion: collect and move data — tools: Apache Kafka, AWS Kinesis, Flume",
          "Storage: distributed file systems or object stores — HDFS, Amazon S3, Google Cloud Storage",
          "Processing: transform and analyze data — MapReduce, Spark, Flink, Dataflow",
          "Consumption: serve results to end users — BI dashboards (Tableau), APIs, ML models, reports"
        ]
      },
      {
        heading: "Distributed File Systems (HDFS)",
        bullets: [
          "HDFS architecture: NameNode (metadata master) + many DataNodes (store blocks)",
          "Default block size: 128 MB. Default replication factor: 3",
          "Rack-awareness: one replica local, two on a different rack — protects against rack failure",
          "Fault tolerance: NameNode detects DataNode failure via heartbeat; re-replicates blocks automatically",
          "Optimized for large sequential reads (batch analytics), NOT small random reads",
          "Amazon S3: cloud object storage alternative; separates storage from compute, used as a data lake"
        ]
      },
      {
        heading: "MapReduce",
        bullets: [
          "Pioneered at Google (2004); open-source implementation in Hadoop",
          "Map phase: each mapper processes its local data partition; emits (key, value) pairs",
          "Shuffle & Sort: framework redistributes pairs so all values for a key land on one reducer",
          "Reduce phase: reducer applies aggregation (sum, count, etc.) per key group",
          "Writes Map output and Reduce input/output to HDFS — causes high disk I/O",
          "Good for: simple batch transforms, joins, word counts. Poor for: iterative ML algorithms"
        ]
      },
      {
        heading: "Apache Spark",
        bullets: [
          "RDD (Resilient Distributed Dataset): immutable, fault-tolerant, in-memory distributed collection",
          "Transformations are lazy (map, filter, groupBy) — build a DAG of operations",
          "Actions (collect, count, saveAsTextFile) trigger actual execution of the DAG",
          "DAG execution engine: Spark optimizes the full plan before running, batching transformations",
          "10–100× faster than MapReduce for iterative algorithms (ML training, graph processing)",
          "Spark Streaming: processes data in micro-batches (e.g., every 1 second) — near-real-time",
          "APIs available in Python (PySpark), Scala, Java, R"
        ]
      },
      {
        heading: "Apache Flink",
        bullets: [
          "True event-streaming engine: processes each event as it arrives, not in batches",
          "Event time semantics: uses the timestamp embedded in the event, not when it was processed — handles out-of-order events correctly",
          "Stateful operators: maintain state across events (e.g., running totals, session windows)",
          "Exactly-once processing guarantees via distributed snapshots (Chandy-Lamport algorithm)",
          "Lower latency than Spark Streaming for real-time use cases (fraud detection, monitoring)",
          "Flink also supports batch processing — treats batch as a special case of streaming"
        ]
      },
      {
        heading: "Serverless SQL & Comparison Summary",
        bullets: [
          "Serverless SQL (Athena, BigQuery, Synapse): query S3/GCS directly with SQL — no cluster to manage",
          "Pay per TB scanned; ideal for ad-hoc, infrequent queries on cold data",
          "MapReduce: highest latency, disk-based, batch only — legacy but simple",
          "Spark: medium latency, in-memory, great for batch + ML + micro-batch streaming",
          "Flink: lowest latency, true streaming, best for real-time continuous pipelines",
          "Choosing a framework: latency requirement + data volume + team expertise drive the decision"
        ]
      }
    ]
  }
};
