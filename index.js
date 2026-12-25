// Cafe Docs: content registry + search, filter and graph view.
// To add a doc: append an entry to DOCS. Categories and topics are derived from it.
// `order` is the reading order inside a category (lower first, prerequisites before what builds on them).
// A doc can sit in more categories: `also: [{ category, topic, order }]` adds it there with its own topic and order.

const DOCS = [
  {
    title: 'Algorithm Complexity',
    path: 'content/datastructure-algorithm/algorithm-complexity/algorithm-complexity.html',
    category: 'Algorithms',
    topic: 'Foundations',
    order: 1,
    level: 'Beginner',
    tags: ['complexity', 'big o', 'time complexity', 'space complexity', 'master theorem', 'recurrence', 'amortized analysis', 'asymptotic'],
    summary: 'How to compute Big O from loops, recursion and measurements. Count real steps as n grows, test a guess with the ratio steps / f(n), and solve recurrences with a live recursion tree.',
    related: ['Quicksort', 'Merge Sort', 'Dynamic Programming', 'Math Notation'],
  },
  {
    title: 'Skip List',
    path: 'content/datastructure-algorithm/skiplist/skiplist.html',
    category: 'Data structures',
    topic: 'Ordered sets',
    order: 7,
    level: 'Intermediate',
    tags: ['probabilistic', 'linked list', 'search', 'insert', 'delete', 'balanced'],
    summary: 'A sorted linked list with express lanes on top. Random coin flips decide who gets promoted, and search takes expected O(log n) steps.',
    related: ['Sparse Table', 'Segment Tree'],
  },
  {
    title: 'Sparse Table',
    path: 'content/datastructure-algorithm/sparse-table/sparse-table.html',
    category: 'Data structures',
    topic: 'Range queries',
    order: 9,
    level: 'Intermediate',
    tags: ['rmq', 'min', 'static', 'precompute', 'idempotent', 'O(1) query'],
    summary: 'Precompute the answer for every block whose length is a power of two. Any range minimum is then two lookups.',
    related: ['Segment Tree', 'Skip List'],
  },
  {
    title: 'Merkle Tree',
    path: 'content/datastructure-algorithm/merkle-tree/merkle-tree.html',
    category: 'Data structures',
    topic: 'Hash trees',
    order: 15,
    level: 'Intermediate',
    tags: ['hash', 'proof', 'blockchain', 'integrity', 'verification', 'O(log n) proof'],
    summary: 'Hash items, then hash the hashes in pairs up to a single root. Any item can be proved with only log n sibling hashes.',
    related: ['Skip List'],
  },
  {
    title: 'Timer Wheel',
    path: 'content/datastructure-algorithm/timer-wheel/timer-wheel.html',
    category: 'Data structures',
    topic: 'Scheduling',
    order: 18,
    level: 'Intermediate',
    tags: ['timer', 'timeout', 'scheduler', 'hashed wheel', 'hierarchical', 'O(1) insert'],
    summary: 'A clock face for timeouts. Each timer drops into the slot where it will expire, one hand sweeps around, and add or cancel costs O(1).',
    related: ['Skip List'],
  },
  {
    title: 'Heap',
    path: 'content/datastructure-algorithm/heap/heap.html',
    category: 'Data structures',
    topic: 'Priority queues',
    order: 1,
    level: 'Beginner',
    tags: ['priority queue', 'binary tree', 'array', 'sift up', 'sift down', 'heapsort', 'O(log n)'],
    summary: 'A complete binary tree stored in an array where every parent is no larger than its children. The minimum is on top, and push and pop cost O(log n).',
    related: ['Skip List', 'A* Search'],
  },
  {
    title: 'Count-Min Sketch',
    path: 'content/datastructure-algorithm/count-min-sketch/count-min-sketch.html',
    category: 'Data structures',
    topic: 'Probabilistic',
    order: 13,
    level: 'Intermediate',
    tags: ['probabilistic', 'frequency', 'streaming', 'hash', 'heavy hitters', 'approximate', 'O(1) update'],
    summary: 'A fixed-size grid of counters that estimates item frequencies in a stream. It may over-count but never under-counts, and the minimum counter is the answer.',
    related: ['Heap', 'Merkle Tree'],
  },
  {
    title: 'Segment Tree',
    path: 'content/datastructure-algorithm/segment-tree/segment-tree.html',
    category: 'Data structures',
    topic: 'Range queries',
    order: 8,
    level: 'Intermediate',
    tags: ['range sum', 'point update', 'divide and conquer', 'O(log n)', 'associative'],
    summary: 'A binary tree where every node stores the answer for one segment. Range queries and point updates both take O(log n).',
    related: ['Sparse Table', 'Skip List'],
  },
  {
    title: 'Bloom Filter',
    path: 'content/datastructure-algorithm/bloom-filter/bloom-filter.html',
    category: 'Data structures',
    topic: 'Probabilistic sets',
    order: 12,
    level: 'Intermediate',
    tags: ['probabilistic', 'hash', 'membership', 'false positive', 'bit array', 'O(k)'],
    summary: 'A bit array and a few hashes answer "seen it before?" in tiny memory. It never misses an added item, but it can say yes to one you never added.',
    related: ['HyperLogLog', 'Merkle Tree'],
  },
  {
    title: 'HyperLogLog',
    path: 'content/datastructure-algorithm/hyperloglog/hyperloglog.html',
    category: 'Data structures',
    topic: 'Probabilistic sets',
    order: 14,
    level: 'Advanced',
    tags: ['probabilistic', 'hash', 'cardinality', 'distinct count', 'sketch', 'O(1) add'],
    summary: 'Count distinct items within a few percent using kilobytes. Each bucket remembers only its rarest hash pattern, and a harmonic mean turns that into a count.',
    related: ['Bloom Filter'],
  },
  {
    title: 'Roaring Bitmap',
    path: 'content/datastructure-algorithm/roaring-bitmap/roaring-bitmap.html',
    category: 'Data structures',
    topic: 'Bitmaps',
    order: 16,
    level: 'Intermediate',
    tags: ['bitmap', 'compression', 'integer set', 'index', 'simd', 'union', 'intersection'],
    summary: 'A compressed set of 32-bit integers. Split values into chunks and store each one as an array, a bitmap, or runs, whichever is smallest.',
    related: ['Sparse Table', 'Skip List'],
  },
  {
    title: 'LSM Tree',
    path: 'content/datastructure-algorithm/lsm-tree/lsm-tree.html',
    category: 'Data structures',
    topic: 'Storage engines',
    order: 17,
    level: 'Advanced',
    tags: ['memtable', 'sstable', 'compaction', 'tombstone', 'write-optimized', 'database', 'O(1) write'],
    summary: 'Buffer writes in memory, flush them as sorted immutable files, and merge in the background. Writes are sequential and fast, and reads check newest data first.',
    related: ['Skip List', 'Bloom Filter'],
  },
  {
    title: 'Quad Tree',
    path: 'content/datastructure-algorithm/quad-tree/quad-tree.html',
    category: 'Data structures',
    topic: 'Spatial indexes',
    order: 10,
    level: 'Intermediate',
    tags: ['spatial', 'geometry', 'range query', 'nearest neighbor', 'collision', '2d', 'recursion'],
    summary: 'Split a square into four quarters whenever it gets crowded. Range queries skip every cell that misses the search box.',
    related: ['Segment Tree', 'Skip List'],
  },
  {
    title: 'Octree',
    path: 'content/datastructure-algorithm/oct-tree/oct-tree.html',
    category: 'Data structures',
    topic: 'Spatial indexes',
    order: 11,
    level: 'Intermediate',
    tags: ['spatial', 'geometry', 'range query', 'nearest neighbor', 'collision', '3d', 'recursion'],
    summary: 'Split a cube into eight octants whenever it gets crowded. Range queries skip every cell that misses the search box.',
    related: ['Quad Tree', 'Segment Tree'],
  },
  {
    title: 'AVL Tree',
    path: 'content/datastructure-algorithm/avl-tree/avl-tree.html',
    category: 'Data structures',
    topic: 'Ordered sets',
    order: 3,
    level: 'Intermediate',
    tags: ['balanced', 'binary search tree', 'rotation', 'self-balancing', 'search', 'insert', 'delete', 'O(log n)'],
    summary: 'A binary search tree that keeps every subtree within one level of its sibling. Rotations after each insert or delete hold the height near log n.',
    related: ['Red-Black Tree', 'Skip List', 'Heap'],
  },
  {
    title: 'Red-Black Tree',
    path: 'content/datastructure-algorithm/red-black-tree/red-black-tree.html',
    category: 'Data structures',
    topic: 'Ordered sets',
    order: 4,
    level: 'Advanced',
    tags: ['balanced', 'binary search tree', 'rotation', 'self-balancing', 'recoloring', 'insert', 'O(log n)'],
    summary: 'A search tree that colors nodes red or black. A few color rules cap the longest path at twice the shortest, with very few rotations per update.',
    related: ['AVL Tree', 'Skip List'],
  },
  {
    title: 'B-Tree',
    path: 'content/datastructure-algorithm/b-tree/b-tree.html',
    category: 'Data structures',
    topic: 'Ordered sets',
    order: 5,
    level: 'Intermediate',
    tags: ['balanced', 'search tree', 'disk', 'database', 'index', 'split', 'file system', 'O(log n)'],
    summary: 'A search tree with wide nodes that hold many sorted keys. It stays very short, so a lookup reads only a handful of disk pages.',
    related: ['B+ Tree', 'AVL Tree', 'LSM Tree'],
  },
  {
    title: 'B+ Tree',
    path: 'content/datastructure-algorithm/b-plus-tree/b-plus-tree.html',
    category: 'Data structures',
    topic: 'Ordered sets',
    order: 6,
    level: 'Intermediate',
    tags: ['balanced', 'search tree', 'range scan', 'database', 'index', 'linked leaves', 'file system', 'O(log n)'],
    summary: 'A B-Tree that keeps every key in linked leaves and uses upper levels only for routing. Lookups stay shallow, and range scans walk the leaf chain.',
    related: ['B-Tree', 'LSM Tree', 'Skip List'],
  },
  {
    title: 'Genetic Algorithm',
    path: 'content/datastructure-algorithm/genetic-algorithm/genetic-algorithm.html',
    category: 'Algorithms',
    topic: 'Optimization',
    order: 69,
    level: 'Beginner',
    tags: ['evolution', 'heuristic', 'crossover', 'mutation', 'selection', 'probabilistic', 'proof', 'convergence', 'schema theorem'],
    summary: 'Search by evolution: select the fittest candidates, cross them over, mutate a little, and repeat. Includes proofs of convergence, the failure without mutation, a running-time bound and the schema theorem.',
    related: ['Particle Swarm Optimization', 'Ant Colony Optimization'],
  },
  {
    title: 'Minimax',
    path: 'content/datastructure-algorithm/minimax/minimax.html',
    category: 'Algorithms',
    topic: 'Game search',
    order: 68,
    level: 'Intermediate',
    tags: ['game tree', 'adversarial search', 'alpha-beta', 'pruning', 'zero-sum', 'recursion'],
    summary: 'Pick the move whose worst case is best. Assume the opponent plays perfectly, search the game tree, and prune branches that cannot matter.',
    related: ['Genetic Algorithm'],
  },
  {
    title: 'A* Search',
    path: 'content/datastructure-algorithm/a-star/a-star.html',
    category: 'Algorithms',
    topic: 'Pathfinding',
    order: 67,
    level: 'Intermediate',
    tags: ['shortest path', 'heuristic', 'graph', 'grid', 'priority queue', 'admissible', 'dijkstra'],
    summary: 'Find the shortest path by expanding the node with the lowest cost so far plus a guess of the cost left. A good heuristic skips most of the map.',
    related: ['Heap'],
  },
  {
    title: 'Particle Swarm Optimization',
    path: 'content/datastructure-algorithm/particle-swarm-optimization/particle-swarm-optimization.html',
    category: 'Algorithms',
    topic: 'Optimization',
    order: 70,
    level: 'Beginner',
    tags: ['swarm', 'optimization', 'heuristic', 'population', 'inertia', 'continuous', 'gradient-free'],
    summary: 'A swarm of particles searches a landscape, pulled toward its own best and the swarm best. Tune inertia and pulls and watch it converge or stall.',
    related: ['Genetic Algorithm', 'Ant Colony Optimization'],
  },
  {
    title: 'Ant Colony Optimization',
    path: 'content/datastructure-algorithm/ant-colony-optimization/ant-colony-optimization.html',
    category: 'Algorithms',
    topic: 'Optimization',
    order: 71,
    level: 'Intermediate',
    tags: ['swarm', 'optimization', 'tsp', 'pheromone', 'stigmergy', 'heuristic', 'routing'],
    summary: 'Virtual ants build tours of 5 to 30 cities (you choose) and leave pheromone on short ones. Tune trail, distance and evaporation and beat the greedy tour.',
    related: ['Genetic Algorithm', 'Particle Swarm Optimization', 'A* Search'],
  },
  {
    title: 'Raft',
    path: 'content/datastructure-algorithm/raft/raft.html',
    category: 'Algorithms',
    topic: 'Distributed systems',
    order: 72,
    level: 'Advanced',
    tags: ['consensus', 'leader election', 'replication', 'replicated log', 'fault tolerance', 'quorum', 'etcd'],
    summary: 'Servers elect one leader, and the leader replicates an ordered log. An entry is committed once a majority stores it, so the cluster survives crashes.',
    related: ['Merkle Tree', 'LSM Tree'],
  },
  {
    title: 'Quicksort',
    path: 'content/datastructure-algorithm/quicksort/quicksort.html',
    category: 'Algorithms',
    topic: 'Sorting',
    order: 2,
    level: 'Beginner',
    tags: ['sorting', 'divide and conquer', 'partition', 'pivot', 'in place', 'O(n log n)'],
    summary: 'Pick a pivot, push smaller items left and larger items right, then sort each side. The pivot lands in its final place after every pass.',
    related: ['Merge Sort', 'Heap'],
  },
  {
    title: 'Merge Sort',
    path: 'content/datastructure-algorithm/merge-sort/merge-sort.html',
    category: 'Algorithms',
    topic: 'Sorting',
    order: 3,
    level: 'Beginner',
    tags: ['sorting', 'divide and conquer', 'merge', 'stable', 'O(n log n)', 'external sort'],
    summary: 'Split the array in half, sort each half, then merge the two sorted halves. It is stable and always runs in O(n log n).',
    related: ['Quicksort', 'Heap'],
  },
  {
    title: 'Dynamic Programming',
    path: 'content/datastructure-algorithm/dynamic-programming/dynamic-programming.html',
    category: 'Algorithms',
    topic: 'Dynamic programming',
    order: 4,
    level: 'Intermediate',
    tags: ['dynamic programming', 'memoization', 'tabulation', 'optimal substructure', 'overlapping subproblems', 'knapsack', 'longest common subsequence', 'edit distance', 'coin change', 'recurrence'],
    summary: 'Solve each repeated subproblem once and store the answer. Fill coin change, 0/1 knapsack, LCS and edit distance tables cell by cell, trace the solution back, and see memoization cut a Fibonacci call tree from exponential to linear.',
    related: ['Burst Balloons', 'Merge Sort', 'A* Search', 'Minimax', 'Segment Tree', 'Sparse Table'],
  },
  {
    title: 'Burst Balloons',
    path: 'content/datastructure-algorithm/interview-practice/burst-balloons/burst-balloons.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 5,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'burst balloons', 'memoization', 'matrix chain', 'O(n^3)'],
    summary: 'LeetCode 312 as interval DP. Burst balloons by hand and against greedy, fill the dp[l][r] table by interval length, rebuild the optimal order from the tree of last bursts, then Java solutions and related interval DP problems.',
    related: ['Dynamic Programming', 'Merge Sort', 'Segment Tree'],
  },
  {
    title: 'Regular Expression Matching',
    path: 'content/datastructure-algorithm/interview-practice/regular-expression-matching/regular-expression-matching.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 6,
    level: 'Advanced',
    tags: ['dynamic programming', 'string matching', 'leetcode', 'java', 'regular expression', 'two sequences'],
    summary: 'LeetCode 10 as a two-sequence DP. Fill dp[i][j] for prefixes of the string and the pattern, watch x* choose between matching nothing and absorbing one more character, and trace which part of the pattern matched which characters. Java bottom-up and memoized solutions.',
    related: ['Dynamic Programming', 'Wildcard Matching', 'Burst Balloons'],
  },
  {
    title: 'Wildcard Matching',
    path: 'content/datastructure-algorithm/interview-practice/wildcard-matching/wildcard-matching.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 7,
    level: 'Advanced',
    tags: ['dynamic programming', 'string matching', 'leetcode', 'java', 'wildcard', 'two sequences', 'greedy'],
    summary: 'LeetCode 44 as a two-sequence DP. Fill dp[i][j] over prefixes, see a star either match nothing or swallow one more character, trace which characters each star covered, then the O(1)-memory greedy with backtracking. Java solutions.',
    related: ['Regular Expression Matching', 'Dynamic Programming', 'Burst Balloons'],
  },
  {
    title: 'Distinct Subsequences',
    path: 'content/datastructure-algorithm/interview-practice/distinct-subsequences/distinct-subsequences.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 8,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'subsequence', 'two sequences'],
    summary: 'LeetCode 115 as a counting DP over prefixes. Fill dp[i][j], the number of ways t[0..j) appears in s[0..i), see each cell add "skip s_i" and "use s_i", trace one concrete occurrence, then the one-row Java solution and why int overflow is harmless here.',
    related: ['Regular Expression Matching', 'Wildcard Matching', 'Dynamic Programming'],
  },
  {
    title: 'Dungeon Game',
    path: 'content/datastructure-algorithm/interview-practice/dungeon-game/dungeon-game.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 9,
    level: 'Advanced',
    tags: ['dynamic programming', 'grid dp', 'leetcode', 'java', 'reverse dp', 'path'],
    summary: 'LeetCode 174 as a reverse grid DP. Fill dp[i][j], the least health needed when entering a room, from the bottom-right corner back to the start, see why the forward direction fails, follow the safest path with its health readings, then a one-row Java solution.',
    related: ['Dynamic Programming', 'Burst Balloons', 'Distinct Subsequences'],
  },
  {
    title: 'Best Time to Buy and Sell Stock III',
    path: 'content/datastructure-algorithm/interview-practice/best-time-to-buy-and-sell-stock-iii/best-time-to-buy-and-sell-stock-iii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 10,
    level: 'Advanced',
    tags: ['dynamic programming', 'state machine', 'leetcode', 'java', 'stock trading', 'greedy'],
    summary: 'LeetCode 123 as a state-machine DP. Fill one row per day with the best profit in each state (bought once, sold once, bought twice, sold twice), see each cell choose between waiting and acting, trace the two trades back, then the O(1) Java solution and its k-transaction generalisation.',
    related: ['Dynamic Programming', 'Dungeon Game', 'Burst Balloons'],
  },
  {
    title: 'Longest Valid Parentheses',
    path: 'content/datastructure-algorithm/interview-practice/longest-valid-parentheses/longest-valid-parentheses.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 11,
    level: 'Advanced',
    tags: ['dynamic programming', 'parentheses', 'leetcode', 'java', 'stack', 'one-dimensional dp'],
    summary: 'LeetCode 32 as a one-dimensional DP. Fill dp[i], the longest valid run ending at i, see a closing bracket jump over the block before it to find its partner and glue on the run before that, then the Java DP, stack and two-counter solutions.',
    related: ['Dynamic Programming', 'Distinct Subsequences', 'Burst Balloons'],
  },
  {
    title: 'Palindrome Partitioning II',
    path: 'content/datastructure-algorithm/interview-practice/palindrome-partitioning-ii/palindrome-partitioning-ii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 12,
    level: 'Advanced',
    tags: ['dynamic programming', 'palindrome', 'leetcode', 'java', 'partition', 'one-dimensional dp'],
    summary: 'LeetCode 132 with two DP tables. Fill cuts[i], the fewest cuts for each prefix, by trying every palindrome that could be the last piece, see the palindrome table it reads, rebuild the actual pieces, then the O(n^2) Java solutions including expand-around-center.',
    related: ['Dynamic Programming', 'Longest Valid Parentheses', 'Burst Balloons'],
  },
  {
    title: 'Minimum Insertion Steps to Make a String Palindrome',
    path: 'content/datastructure-algorithm/interview-practice/minimum-insertion-steps-to-make-a-string-palindrome/minimum-insertion-steps-to-make-a-string-palindrome.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 13,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'palindrome', 'longest palindromic subsequence'],
    summary: 'LeetCode 1312 as interval DP. Fill dp[i][j] for every substring by length, keep matching ends and pay one insertion otherwise, rebuild the palindrome the table describes, and see why the answer is n minus the longest palindromic subsequence. Java solutions with a one-row version.',
    related: ['Burst Balloons', 'Palindrome Partitioning II', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Cost to Cut a Stick',
    path: 'content/datastructure-algorithm/interview-practice/minimum-cost-to-cut-a-stick/minimum-cost-to-cut-a-stick.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 14,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'cutting', 'matrix chain'],
    summary: 'LeetCode 1547 as interval DP over cut positions. Fill dp[l][r] between two neighbouring walls by length, choose the first cut inside each piece, rebuild the cutting order and its cost, compare with greedy, then the Java solution and its link to Burst Balloons.',
    related: ['Burst Balloons', 'Minimum Insertion Steps to Make a String Palindrome', 'Dynamic Programming'],
  },
  {
    title: 'Strange Printer',
    path: 'content/datastructure-algorithm/interview-practice/strange-printer/strange-printer.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 15,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'printer', 'string'],
    summary: 'LeetCode 664 as interval DP. Fill dp[i][j], the fewest turns to print s[i..j], by letting the first letter print alone or share its turn with a later copy of itself, watch the table merge equal letters, and replay an actual printing plan. Java bottom-up and memoized solutions.',
    related: ['Burst Balloons', 'Minimum Cost to Cut a Stick', 'Minimum Insertion Steps to Make a String Palindrome'],
  },
  {
    title: 'Shortest Common Supersequence',
    path: 'content/datastructure-algorithm/interview-practice/shortest-common-supersequence/shortest-common-supersequence.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 16,
    level: 'Advanced',
    tags: ['dynamic programming', 'longest common subsequence', 'leetcode', 'java', 'reconstruction', 'two sequences'],
    summary: 'LeetCode 1092 on top of the LCS table. Fill dp[i][j] for prefixes of both strings, then walk back from the corner and turn every diagonal, up and left step into a character of the answer. Java solution that returns the actual string.',
    related: ['Distinct Subsequences', 'Regular Expression Matching', 'Dynamic Programming'],
  },
  {
    title: 'Max Dot Product of Two Subsequences',
    path: 'content/datastructure-algorithm/interview-practice/max-dot-product-of-two-subsequences/max-dot-product-of-two-subsequences.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 17,
    level: 'Advanced',
    tags: ['dynamic programming', 'two sequences', 'leetcode', 'java', 'subsequence', 'dot product'],
    summary: 'LeetCode 1458 as a two-sequence DP. Fill dp[i][j] with four candidates (pair alone, pair after earlier pairs, skip either side), see why a zero border breaks the non-empty rule when every product is negative, and read the chosen pairs back. Java solution.',
    related: ['Shortest Common Supersequence', 'Distinct Subsequences', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Difficulty of a Job Schedule',
    path: 'content/datastructure-algorithm/interview-practice/minimum-difficulty-of-a-job-schedule/minimum-difficulty-of-a-job-schedule.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 18,
    level: 'Advanced',
    tags: ['dynamic programming', 'partition dp', 'leetcode', 'java', 'scheduling', 'k groups'],
    summary: 'LeetCode 1335 as a partition DP. Fill dp[t][i], the least difficulty for the first i jobs in t days, by trying every start of the last day with a running maximum, read the day-by-day schedule back, and see the bounds that keep every day non-empty. Java solution.',
    related: ['Palindrome Partitioning II', 'Max Dot Product of Two Subsequences', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Cost to Merge Stones',
    path: 'content/datastructure-algorithm/interview-practice/minimum-cost-to-merge-stones/minimum-cost-to-merge-stones.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 19,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'merge stones', 'prefix sums'],
    summary: 'LeetCode 1000 as interval DP. Fill dp[i][j], the cheapest way to shrink stones i..j to as few piles as the rules allow, step splits by K - 1, pay for the final merge only when the interval can become one pile, and replay the plan move by move. Java solution and the feasibility check.',
    related: ['Burst Balloons', 'Minimum Cost to Cut a Stick', 'Strange Printer'],
  },
  {
    title: 'K Inverse Pairs Array',
    path: 'content/datastructure-algorithm/interview-practice/k-inverse-pairs-array/k-inverse-pairs-array.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 20,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'permutations', 'sliding window', 'prefix sums'],
    summary: 'LeetCode 629 as a counting DP. Insert the largest number last, see each position add a known number of inversions, fill dp[i][j] as a window sum over the previous row, turn it into an O(nk) sliding window, and build one example permutation from the table. Java solution.',
    related: ['Distinct Subsequences', 'Minimum Difficulty of a Job Schedule', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Profit in Job Scheduling',
    path: 'content/datastructure-algorithm/interview-practice/maximum-profit-in-job-scheduling/maximum-profit-in-job-scheduling.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 21,
    level: 'Advanced',
    tags: ['dynamic programming', 'binary search', 'leetcode', 'java', 'weighted interval scheduling', 'sorting'],
    summary: 'LeetCode 1235 as weighted interval scheduling. Sort the jobs by end time, let dp[j] be the best profit from the first j jobs, choose between skipping job j and taking it on top of the last job that ends before it starts, find that job by binary search, and trace the chosen jobs back. Java solution in O(n log n).',
    related: ['Minimum Difficulty of a Job Schedule', 'Best Time to Buy and Sell Stock III', 'Dynamic Programming'],
  },
  {
    title: 'Super Egg Drop',
    path: 'content/datastructure-algorithm/interview-practice/super-egg-drop/super-egg-drop.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 22,
    level: 'Advanced',
    tags: ['dynamic programming', 'inverted dp', 'leetcode', 'java', 'math', 'binary search'],
    summary: 'LeetCode 887 with the question turned around. Instead of the fewest moves for n floors, fill f[m][k], the most floors that m moves and k eggs can settle, from f[m-1][k-1] + 1 + f[m-1][k], stop at the first row that reaches n, and read off where to drop the first egg. Java solution in O(k log n).',
    related: ['Burst Balloons', 'Minimum Cost to Cut a Stick', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Falling Path Sum II',
    path: 'content/datastructure-algorithm/interview-practice/minimum-falling-path-sum-ii/minimum-falling-path-sum-ii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 23,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'grid', 'two smallest'],
    summary: 'LeetCode 1289 as a row-by-row grid DP. Fill dp[i][j], the cheapest path that ends at row i column j without using the same column twice in a row, see why only the smallest and second smallest of the previous row matter, trace the path back, then the O(n^2) Java solution with O(1) extra space.',
    related: ['Dungeon Game', 'Max Dot Product of Two Subsequences', 'Dynamic Programming'],
  },
  {
    title: 'Painting the Walls',
    path: 'content/datastructure-algorithm/interview-practice/painting-the-walls/painting-the-walls.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 24,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'reformulation', 'minimum cost'],
    summary: 'LeetCode 2742 turned into a 0/1 knapsack. Each wall given to the paid painter covers itself plus time[i] walls for the free painter, so fill dp[i][j], the cheapest way for the first i walls to cover at least j walls, trace which walls are paid for, then the one-row Java solution.',
    related: ['Maximum Profit in Job Scheduling', 'Minimum Difficulty of a Job Schedule', 'Dynamic Programming'],
  },
  {
    title: 'Frog Jump',
    path: 'content/datastructure-algorithm/interview-practice/frog-jump/frog-jump.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 25,
    level: 'Advanced',
    tags: ['dynamic programming', 'reachability', 'leetcode', 'java', 'state design', 'boolean dp'],
    summary: 'LeetCode 403 as a reachability table. The state is not just the stone but the stone plus the last jump, so fill can[i][k], whether the frog can stand on stone i after a jump of k, from the one stone it must have come from, trace one route across the river, then the O(n^2) Java solution.',
    related: ['Dungeon Game', 'Super Egg Drop', 'Dynamic Programming'],
  },
  {
    title: 'Number of Music Playlists',
    path: 'content/datastructure-algorithm/interview-practice/number-of-music-playlists/number-of-music-playlists.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 26,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'combinatorics', 'modular arithmetic'],
    summary: 'LeetCode 920 as a counting DP. Fill dp[i][j], the playlists of length i that use exactly j different songs, by adding either a new song (n - j + 1 choices) or a replay of one of the j - k songs not played in the last k slots, build one example playlist from the table, then the O(goal * n) Java solution.',
    related: ['K Inverse Pairs Array', 'Distinct Subsequences', 'Dynamic Programming'],
  },
  {
    title: 'Selling Pieces of Wood',
    path: 'content/datastructure-algorithm/interview-practice/selling-pieces-of-wood/selling-pieces-of-wood.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 27,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'cutting', 'memoization'],
    summary: 'LeetCode 2312 as a table over piece sizes. Fill dp[h][w], the most money a piece of h by w can make, by selling it whole or by every horizontal and vertical cut into two smaller pieces, read back the cuts and the pieces sold, then the O(mn(m+n)) Java solution.',
    related: ['Minimum Cost to Cut a Stick', 'Burst Balloons', 'Dynamic Programming'],
  },
  {
    title: 'Tallest Billboard',
    path: 'content/datastructure-algorithm/interview-practice/tallest-billboard/tallest-billboard.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 28,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'difference state', 'subset sum'],
    summary: 'LeetCode 956 with the difference as the state. Each rod goes to the left support, the right one, or nowhere; fill dp[i][d], the tallest shorter side when the two sides differ by d, from the four ways the last rod could have been used, rebuild the two supports, then the O(n * sum) Java solution.',
    related: ['Painting the Walls', 'Number of Music Playlists', 'Dynamic Programming'],
  },
  {
    title: 'Allocate Mailboxes',
    path: 'content/datastructure-algorithm/interview-practice/allocate-mailboxes/allocate-mailboxes.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 29,
    level: 'Advanced',
    tags: ['dynamic programming', 'partition', 'leetcode', 'java', 'median', 'prefix'],
    summary: 'LeetCode 1478 as a partition DP. Sort the houses, see that each mailbox serves a contiguous group and sits best at its median, precompute the cost of every group, fill dp[b][i] by trying every last group for the b-th mailbox, read the groups back, then the O(k n^2) Java solution.',
    related: ['Minimum Difficulty of a Job Schedule', 'Minimum Cost to Merge Stones', 'Dynamic Programming'],
  },
  {
    title: 'Number of Ways to Form a Target String Given a Dictionary',
    path: 'content/datastructure-algorithm/interview-practice/number-of-ways-to-form-a-target-string-given-a-dictionary/number-of-ways-to-form-a-target-string-given-a-dictionary.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 30,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'subsequence', 'two sequences'],
    summary: 'LeetCode 1639 as a weighted Distinct Subsequences. Count each letter per word column, fill dp[i][j] by leaving column j-1 unused or using it once per matching word, read one concrete way back, then the one-row Java solution that updates from high to low.',
    related: ['Distinct Subsequences', 'K Inverse Pairs Array', 'Dynamic Programming'],
  },
  {
    title: 'Jump Game V',
    path: 'content/datastructure-algorithm/interview-practice/jump-game-v/jump-game-v.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 31,
    level: 'Advanced',
    tags: ['dynamic programming', 'sorting', 'leetcode', 'java', 'dag', 'fill order'],
    summary: 'LeetCode 1340 as a DP whose fill order is the lesson. Jumps only go down, so sort the indices by height and fill dp[i], the most indices visited starting at i, from lower neighbours that are not blocked by a taller bar, trace the longest jump chain, then the O(n log n + nd) Java solution.',
    related: ['Frog Jump', 'Maximum Profit in Job Scheduling', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Height by Stacking Cuboids',
    path: 'content/datastructure-algorithm/interview-practice/maximum-height-by-stacking-cuboids/maximum-height-by-stacking-cuboids.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 32,
    level: 'Advanced',
    tags: ['dynamic programming', 'sorting', 'leetcode', 'java', 'longest increasing subsequence', 'geometry'],
    summary: 'LeetCode 1691 as a longest-increasing-subsequence DP. Rotate every cuboid so its longest side points up, sort the cuboids, fill dp[i], the tallest stack with cuboid i at the bottom, from every smaller cuboid that can sit on it, trace the stack, then the O(n^2) Java solution and why the rotation is safe.',
    related: ['Jump Game V', 'Maximum Profit in Job Scheduling', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Value of K Coins From Piles',
    path: 'content/datastructure-algorithm/interview-practice/maximum-value-of-k-coins-from-piles/maximum-value-of-k-coins-from-piles.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 33,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'group knapsack', 'prefix sum'],
    summary: 'LeetCode 2218 as a group knapsack. From each pile you can only take a top prefix, so fill dp[i][j], the most value from the first i piles with j coins, by trying every prefix length of pile i, trace how many coins each pile gives, then top-down and bottom-up Java solutions.',
    related: ['Painting the Walls', 'Tallest Billboard', 'Dynamic Programming'],
  },
  {
    title: 'Split Array Largest Sum',
    path: 'content/datastructure-algorithm/interview-practice/split-array-largest-sum/split-array-largest-sum.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 34,
    level: 'Advanced',
    tags: ['dynamic programming', 'partition', 'leetcode', 'java', 'binary search', 'prefix sum'],
    summary: 'LeetCode 410 as a min-max partition DP. Fill dp[m][i], the smallest possible largest part when the first i numbers are cut into m parts, by trying every last part, read the cuts back, then top-down and bottom-up Java solutions and the binary-search alternative.',
    related: ['Allocate Mailboxes', 'Minimum Difficulty of a Job Schedule', 'Dynamic Programming'],
  },
  {
    title: 'Number of Ways to Earn Points',
    path: 'content/datastructure-algorithm/interview-practice/number-of-ways-to-earn-points/number-of-ways-to-earn-points.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 35,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'counting', 'bounded knapsack'],
    summary: 'LeetCode 2585 as a counting bounded knapsack. Questions of one type are interchangeable, so fill dp[i][t], the ways to score exactly t points with the first i types, by choosing how many questions of type i to solve, trace one way, then top-down and bottom-up Java solutions.',
    related: ['Maximum Value of K Coins From Piles', 'Number of Music Playlists', 'Dynamic Programming'],
  },
  {
    title: 'Cherry Pickup II',
    path: 'content/datastructure-algorithm/interview-practice/cherry-pickup-ii/cherry-pickup-ii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 36,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'grid', 'multiple agents'],
    summary: 'LeetCode 1463 as a DP over both robots at once. Both move down one row per step, so the state is (row, column of robot 1, column of robot 2); fill it from the bottom row up with nine moves per cell, count a shared cell once, use symmetry to halve the table, trace both paths, then top-down and bottom-up Java solutions.',
    related: ['Minimum Falling Path Sum II', 'Dungeon Game', 'Dynamic Programming'],
  },
  {
    title: 'Cherry Pickup',
    path: 'content/datastructure-algorithm/interview-practice/cherry-pickup/cherry-pickup.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 37,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'grid', 'two walkers'],
    summary: 'LeetCode 741 by turning the round trip into two walkers that go from the top-left to the bottom-right together. After t steps both are on the same anti-diagonal, so the state is (t, row of walker 1, row of walker 2); fill it step by step, count a shared cell once, trace both paths, then top-down and bottom-up Java solutions.',
    related: ['Cherry Pickup II', 'Dungeon Game', 'Dynamic Programming'],
  },
  {
    title: 'Maximal Rectangle',
    path: 'content/datastructure-algorithm/interview-practice/maximal-rectangle/maximal-rectangle.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 38,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'histogram', 'monotonic stack'],
    summary: 'LeetCode 85 with the height, left and right DP. For every cell keep how tall the column of ones above it is and how far that column can stretch left and right, carry all three down from the row above, take (right - left) * height, trace the best rectangle, then top-down and bottom-up Java solutions and the histogram-stack alternative.',
    related: ['Dungeon Game', 'Cherry Pickup II', 'Dynamic Programming'],
  },
  {
    title: 'Best Time to Buy and Sell Stock IV',
    path: 'content/datastructure-algorithm/interview-practice/best-time-to-buy-and-sell-stock-iv/best-time-to-buy-and-sell-stock-iv.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 39,
    level: 'Advanced',
    tags: ['dynamic programming', 'state machine', 'leetcode', 'java', 'stock trading', 'k transactions'],
    summary: 'LeetCode 188 as a state machine with 2k states. Fill one row per day with the best cash after the j-th buy and after the j-th sell, each cell choosing between waiting and acting, trace the k trades back, then top-down and bottom-up Java solutions and the shortcut when k is large.',
    related: ['Best Time to Buy and Sell Stock III', 'Maximum Profit in Job Scheduling', 'Dynamic Programming'],
  },
  {
    title: 'Build Array Where You Can Find The Maximum Exactly K Comparisons',
    path: 'content/datastructure-algorithm/interview-practice/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/build-array-where-you-can-find-the-maximum-exactly-k-comparisons.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 40,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'prefix sum', 'combinatorics'],
    summary: 'LeetCode 1420 as a counting DP over (length, current maximum, search cost). Each new element either stays at or below the maximum (max choices) or becomes a new maximum and adds one to the cost, fill the table block by block, build one example array, then top-down and bottom-up Java solutions with the prefix-sum speed-up.',
    related: ['Number of Music Playlists', 'K Inverse Pairs Array', 'Dynamic Programming'],
  },
  {
    title: 'Number of Ways to Rearrange Sticks With K Sticks Visible',
    path: 'content/datastructure-algorithm/interview-practice/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/number-of-ways-to-rearrange-sticks-with-k-sticks-visible.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 41,
    level: 'Advanced',
    tags: ['dynamic programming', 'counting', 'leetcode', 'java', 'combinatorics', 'stirling numbers'],
    summary: 'LeetCode 1866 by placing the shortest stick last. In front it is visible, anywhere else it is hidden and changes nothing, so dp[i][j] = dp[i-1][j-1] + (i-1) dp[i-1][j]: the Stirling numbers of the first kind. Fill the table, build one arrangement, then top-down and bottom-up Java solutions.',
    related: ['Build Array Where You Can Find The Maximum Exactly K Comparisons', 'K Inverse Pairs Array', 'Dynamic Programming'],
  },
  {
    title: 'Profitable Schemes',
    path: 'content/datastructure-algorithm/interview-practice/profitable-schemes/profitable-schemes.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 42,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'counting', 'capped dimension'],
    summary: 'LeetCode 879 as a two-budget counting knapsack. Track members used and profit so far, but cap profit at minProfit because more is no different, fill dp[i][g][p] crime by crime from skipping or committing crime i, build one scheme, then top-down and bottom-up Java solutions.',
    related: ['Number of Ways to Earn Points', 'Painting the Walls', 'Dynamic Programming'],
  },
  {
    title: 'Russian Doll Envelopes',
    path: 'content/datastructure-algorithm/interview-practice/russian-doll-envelopes/russian-doll-envelopes.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 43,
    level: 'Advanced',
    tags: ['dynamic programming', 'longest increasing subsequence', 'leetcode', 'java', 'binary search', 'sorting'],
    summary: 'LeetCode 354 as a two-dimensional LIS. Sort by width, fill dp[i], the longest chain that ends with envelope i, from every strictly smaller envelope, trace the chain, then a memoised top-down Java solution and the bottom-up O(n log n) version that sorts heights in descending order inside equal widths.',
    related: ['Maximum Height by Stacking Cuboids', 'Jump Game V', 'Dynamic Programming'],
  },
  {
    title: 'Longest Increasing Path in a Matrix',
    path: 'content/datastructure-algorithm/interview-practice/longest-increasing-path-in-a-matrix/longest-increasing-path-in-a-matrix.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 44,
    level: 'Advanced',
    tags: ['dynamic programming', 'matrix', 'leetcode', 'java', 'topological sort', 'memoization'],
    summary: 'LeetCode 329 as a DP on a grid whose order comes from the values. Steps only go to larger numbers, so there are no cycles: fill dp[i][j], the longest increasing path ending at a cell, from its smaller neighbours in increasing order of value, trace the path, then a memoised DFS top-down and a sorted bottom-up Java solution.',
    related: ['Jump Game V', 'Russian Doll Envelopes', 'Dynamic Programming'],
  },
  {
    title: 'Binary Tree Cameras',
    path: 'content/datastructure-algorithm/interview-practice/binary-tree-cameras/binary-tree-cameras.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 45,
    level: 'Advanced',
    tags: ['dynamic programming', 'tree dp', 'leetcode', 'java', 'binary tree', 'post-order'],
    summary: 'LeetCode 968 as a tree DP with three states per node: has a camera, covered by a child, or not covered yet (its parent must cover it). Fill the states in post-order from the children, read back where the cameras go, then a recursive top-down and an iterative bottom-up Java solution.',
    related: ['Burst Balloons', 'Maximum Profit in Job Scheduling', 'Dynamic Programming'],
  },
  {
    title: 'Sum of Distances in Tree',
    path: 'content/datastructure-algorithm/interview-practice/sum-of-distances-in-tree/sum-of-distances-in-tree.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 46,
    level: 'Advanced',
    tags: ['dynamic programming', 'tree dp', 'leetcode', 'java', 'rerooting', 'dfs'],
    summary: 'LeetCode 834 with the rerooting technique. A post-order pass computes each subtree size and the distance sum into it, a pre-order pass moves the root one edge at a time with ans[child] = ans[parent] - size[child] + (n - size[child]), giving every answer in O(n). Recursive top-down and iterative bottom-up Java solutions.',
    related: ['Binary Tree Cameras', 'Jump Game V', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Sum BST in Binary Tree',
    path: 'content/datastructure-algorithm/interview-practice/maximum-sum-bst-in-binary-tree/maximum-sum-bst-in-binary-tree.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 47,
    level: 'Advanced',
    tags: ['dynamic programming', 'tree dp', 'leetcode', 'java', 'binary search tree', 'post-order'],
    summary: 'LeetCode 1373 as a post-order tree DP. Every subtree reports whether it is a BST, its smallest and largest key and its sum; a node is a BST exactly when both children are and the keys fit around it. Fill the facts children first, keep the best BST sum, then recursive top-down and iterative bottom-up Java solutions.',
    related: ['Binary Tree Cameras', 'Sum of Distances in Tree', 'Dynamic Programming'],
  },
  {
    title: 'Remove Boxes',
    path: 'content/datastructure-algorithm/interview-practice/remove-boxes/remove-boxes.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 48,
    level: 'Advanced',
    tags: ['dynamic programming', 'interval dp', 'leetcode', 'java', 'memoization', 'extra state'],
    summary: 'LeetCode 546 as an interval DP with one extra index. dp[l][r][k] is the best score for boxes l..r when k boxes of the same colour as box l are waiting to be removed together with it; either remove that group now or clear a middle part to join box l with a later box of its colour. Fill by interval length, then top-down and bottom-up Java solutions.',
    related: ['Strange Printer', 'Burst Balloons', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Sum of 3 Non-Overlapping Subarrays',
    path: 'content/datastructure-algorithm/interview-practice/maximum-sum-of-3-non-overlapping-subarrays/maximum-sum-of-3-non-overlapping-subarrays.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 49,
    level: 'Advanced',
    tags: ['dynamic programming', 'sliding window', 'leetcode', 'java', 'prefix sum', 'lexicographic'],
    summary: 'LeetCode 689 as a suffix DP over window sums. Precompute every length-k window sum, fill best[j][i], the most j windows can earn inside nums[i..], from right to left, then read the start indices greedily from the left so ties give the lexicographically smallest answer. Top-down and bottom-up Java solutions.',
    related: ['Best Time to Buy and Sell Stock IV', 'Split Array Largest Sum', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Swaps To Make Sequences Increasing',
    path: 'content/datastructure-algorithm/interview-practice/minimum-swaps-to-make-sequences-increasing/minimum-swaps-to-make-sequences-increasing.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 50,
    level: 'Advanced',
    tags: ['dynamic programming', 'state machine', 'leetcode', 'java', 'two arrays', 'swap'],
    summary: 'LeetCode 801 as a two-state DP. For each index keep the fewest swaps so far if index i is left alone and if it is swapped; each state can follow the previous ones only when both arrays stay strictly increasing. Fill both rows left to right, trace which indices to swap, then top-down and bottom-up Java solutions.',
    related: ['Best Time to Buy and Sell Stock IV', 'Max Dot Product of Two Subsequences', 'Dynamic Programming'],
  },
  {
    title: 'Split Array With Same Average',
    path: 'content/datastructure-algorithm/interview-practice/split-array-with-same-average/split-array-with-same-average.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 51,
    level: 'Advanced',
    tags: ['dynamic programming', 'subset sum', 'leetcode', 'java', 'math', 'bitmask'],
    summary: 'LeetCode 805 by turning "same average" into a subset-sum question: a part of size k works exactly when its sum is k times the total over n. Fill a reachability table of (count, sum) element by element, check the sizes up to n/2, show one valid split, then top-down and bottom-up Java solutions.',
    related: ['Tallest Billboard', 'Profitable Schemes', 'Dynamic Programming'],
  },
  {
    title: 'Race Car',
    path: 'content/datastructure-algorithm/interview-practice/race-car/race-car.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 52,
    level: 'Advanced',
    tags: ['dynamic programming', 'bit manipulation', 'leetcode', 'java', 'shortest path', 'reflection'],
    summary: 'LeetCode 818 as a DP over the distance still to cover. A run of n accelerations covers exactly 2^n - 1, so to reach t either overshoot with the first run that passes it and come back, or stop one run short, reverse, back up a little and reverse again. Fill dp[t] left to right, build the instruction string, then top-down and bottom-up Java solutions.',
    related: ['Super Egg Drop', 'Frog Jump', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Number of Refueling Stops',
    path: 'content/datastructure-algorithm/interview-practice/minimum-number-of-refueling-stops/minimum-number-of-refueling-stops.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 53,
    level: 'Advanced',
    tags: ['dynamic programming', 'greedy', 'leetcode', 'java', 'heap', 'reach'],
    summary: 'LeetCode 871 by flipping the question: instead of the fewest stops to reach the target, track the farthest you can reach with exactly t stops among the first i stations. Fill that table station by station, read off the smallest t that reaches the target, trace the stations used, then top-down and bottom-up Java solutions and the max-heap greedy.',
    related: ['Super Egg Drop', 'Maximum Profit in Job Scheduling', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Product of Subsequences With an Alternating Sum Equal to K',
    path: 'content/datastructure-algorithm/interview-practice/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 54,
    level: 'Advanced',
    tags: ['dynamic programming', 'subsequence', 'leetcode', 'java', 'set dp', 'product', 'alternating sum'],
    summary: 'LeetCode 3509 as a DP whose value is a set. For each prefix, count parity and alternating sum, keep every reachable product, with all products above the limit merged into one marker because a later 0 can still make them 0. Fill the table number by number, read the best product in the column s = k, trace the subsequence, then top-down and bottom-up (BitSet) Java solutions.',
    related: ['Profitable Schemes', 'Split Array With Same Average', 'Dynamic Programming'],
  },
  {
    title: 'Maximize Cyclic Partition Score',
    path: 'content/datastructure-algorithm/interview-practice/maximize-cyclic-partition-score/maximize-cyclic-partition-score.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 55,
    level: 'Advanced',
    tags: ['dynamic programming', 'partition', 'leetcode', 'java', 'cyclic array', 'state machine'],
    summary: 'LeetCode 3743: split a circular array into at most k pieces to maximise the sum of max minus min. Cut the circle right before or right after its largest element, fill a partition table for both straight arrays, then replace each range by a best signed pair to get an O(nk) state machine, with top-down and bottom-up Java solutions.',
    related: ['Split Array Largest Sum', 'Best Time to Buy and Sell Stock IV', 'Minimum Difficulty of a Job Schedule', 'Dynamic Programming'],
  },
  {
    title: 'Count No-Zero Pairs That Sum to N',
    path: 'content/datastructure-algorithm/interview-practice/count-no-zero-pairs-that-sum-to-n/count-no-zero-pairs-that-sum-to-n.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 56,
    level: 'Advanced',
    tags: ['dynamic programming', 'digit dp', 'leetcode', 'java', 'carry', 'counting'],
    summary: 'LeetCode 3704: count pairs of positive integers without the digit 0 that add up to n (up to 10^15). Add the two numbers column by column from the units digit, keeping only the carry and whether each number has already run out of digits: an 8-state digit DP, with top-down and bottom-up Java solutions.',
    related: ['Number of Ways to Earn Points', 'K Inverse Pairs Array', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Sum of Subsequence With Non-adjacent Elements',
    path: 'content/datastructure-algorithm/interview-practice/maximum-sum-of-subsequence-with-non-adjacent-elements/maximum-sum-of-subsequence-with-non-adjacent-elements.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 57,
    level: 'Advanced',
    tags: ['dynamic programming', 'segment tree', 'leetcode', 'java', 'house robber', 'queries'],
    summary: 'LeetCode 3165: after each point update, report the best sum of non-adjacent elements, and add up all answers. Start from the house-robber DP that the simulator fills row by row after every query, then make it fast with a segment tree whose nodes store four DP values (each end used or not), recursive and iterative Java solutions.',
    related: ['Maximum Sum of 3 Non-Overlapping Subarrays', 'Binary Tree Cameras', 'Dynamic Programming'],
  },
  {
    title: 'Select Cells in Grid With Maximum Score',
    path: 'content/datastructure-algorithm/interview-practice/select-cells-in-grid-with-maximum-score/select-cells-in-grid-with-maximum-score.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 58,
    level: 'Advanced',
    tags: ['dynamic programming', 'bitmask', 'leetcode', 'java', 'matrix', 'assignment'],
    summary: 'LeetCode 3276: pick cells with distinct values, at most one per row, to maximise their sum. Rows are few (10) but values repeat, so iterate over the values and keep a bitmask of the rows already used: a value-by-mask table the simulator fills, with top-down and bottom-up Java solutions.',
    related: ['Number of Ways to Earn Points', 'Cherry Pickup II', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Sum of M Non-Overlapping Subarrays II',
    path: 'content/datastructure-algorithm/interview-practice/maximum-sum-of-m-non-overlapping-subarrays-ii/maximum-sum-of-m-non-overlapping-subarrays-ii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 59,
    level: 'Advanced',
    tags: ['dynamic programming', 'aliens trick', 'leetcode', 'java', 'monotonic queue', 'binary search'],
    summary: 'LeetCode 3957: choose between 1 and m disjoint subarrays with lengths in [l, r] to maximise their total, with n and m up to 10^5. Charge a penalty λ per subarray so the count disappears from the state (the Aliens trick, or WQS binary search), solve each penalised problem with a sliding-window DP, binary search λ, then top-down and bottom-up Java solutions.',
    related: ['Maximum Sum of 3 Non-Overlapping Subarrays', 'Best Time to Buy and Sell Stock IV', 'Maximize Cyclic Partition Score', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Value Sum by Placing Three Rooks I',
    path: 'content/datastructure-algorithm/interview-practice/maximum-value-sum-by-placing-three-rooks-i/maximum-value-sum-by-placing-three-rooks-i.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 60,
    level: 'Advanced',
    tags: ['dynamic programming', 'prefix best', 'leetcode', 'java', 'matrix', 'top k'],
    summary: 'LeetCode 3256 (and 3257): place three non-attacking rooks to maximise the sum of their cells. Fix the middle rook; the other two come from the rows above and below, and only the best three cells (in distinct columns) of every prefix and suffix of rows can ever matter. The simulator tries every middle cell, with top-down and bottom-up Java solutions in O(mn).',
    related: ['Select Cells in Grid With Maximum Score', 'Cherry Pickup II', 'Dynamic Programming'],
  },
  {
    title: 'Find Maximum Non-decreasing Array Length',
    path: 'content/datastructure-algorithm/interview-practice/find-maximum-non-decreasing-array-length/find-maximum-non-decreasing-array-length.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 61,
    level: 'Advanced',
    tags: ['dynamic programming', 'monotonic queue', 'leetcode', 'java', 'prefix sum', 'partition'],
    summary: 'LeetCode 2945: merge subarrays into their sums so the result is non-decreasing and as long as possible, i.e. cut the array into the most pieces with non-decreasing sums. For each prefix keep the most pieces and the smallest possible last piece, take the latest valid cut, and find it with a monotonic queue; top-down and bottom-up Java solutions.',
    related: ['Maximum Sum of M Non-Overlapping Subarrays II', 'Split Array Largest Sum', 'Dynamic Programming'],
  },
  {
    title: 'Maximum Total Reward Using Operations II',
    path: 'content/datastructure-algorithm/interview-practice/maximum-total-reward-using-operations-ii/maximum-total-reward-using-operations-ii.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 62,
    level: 'Advanced',
    tags: ['dynamic programming', 'bitset', 'leetcode', 'java', 'subset sum', 'sorting'],
    summary: 'LeetCode 3181: collect rewards, each only if it exceeds the running total, to make the total as large as possible. Sort the distinct values, then a reachable-totals DP where value v can only be added to totals below v; the bottom-up version does it with a bitset, the top-down one recurses on the largest total below a bound, with Java code for both.',
    related: ['Number of Ways to Earn Points', 'Split Array With Same Average', 'Dynamic Programming'],
  },
  {
    title: 'Find the Maximum Sequence Value of Array',
    path: 'content/datastructure-algorithm/interview-practice/find-the-maximum-sequence-value-of-array/find-the-maximum-sequence-value-of-array.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 63,
    level: 'Advanced',
    tags: ['dynamic programming', 'bit manipulation', 'leetcode', 'java', 'prefix suffix', 'subsequence'],
    summary: 'LeetCode 3287: choose 2k elements in order and maximise (OR of the first k) XOR (OR of the last k). Values are below 128, so for every prefix compute the set of ORs reachable with k picks, do the same for every suffix, and try every split; top-down and bottom-up Java solutions.',
    related: ['Maximum Value Sum by Placing Three Rooks I', 'Maximum Sum of 3 Non-Overlapping Subarrays', 'Dynamic Programming'],
  },
  {
    title: 'Count of Sub-Multisets With Bounded Sum',
    path: 'content/datastructure-algorithm/interview-practice/count-of-sub-multisets-with-bounded-sum/count-of-sub-multisets-with-bounded-sum.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 64,
    level: 'Advanced',
    tags: ['dynamic programming', 'knapsack', 'leetcode', 'java', 'sliding window', 'counting'],
    summary: 'LeetCode 2902: count sub-multisets whose sum lies in [l, r]. Group equal values, run a bounded knapsack over sums where each value may be used up to its count, and make each update O(1) with a sliding window along s, s-v, s-2v; zeros only multiply the answer. Top-down and bottom-up Java solutions.',
    related: ['Number of Ways to Earn Points', 'Maximum Total Reward Using Operations II', 'Dynamic Programming'],
  },
  {
    title: 'Number of Integers With Popcount-Depth Equal to K I',
    path: 'content/datastructure-algorithm/interview-practice/number-of-integers-with-popcount-depth-equal-to-k-i/number-of-integers-with-popcount-depth-equal-to-k-i.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 65,
    level: 'Advanced',
    tags: ['dynamic programming', 'digit dp', 'leetcode', 'java', 'bit manipulation', 'counting'],
    summary: 'LeetCode 3621: count x in [1, n] (n up to 10^15) whose popcount chain x, popcount(x), ... needs exactly k steps to reach 1. After one step every number is at most 50, so only the popcount of x matters: a binary digit DP counts the numbers up to n with each popcount, and a tiny table of depths picks which counts to add. Top-down and bottom-up Java solutions.',
    related: ['Count No-Zero Pairs That Sum to N', 'K Inverse Pairs Array', 'Dynamic Programming'],
  },
  {
    title: 'Minimum Number of Visited Cells in a Grid',
    path: 'content/datastructure-algorithm/interview-practice/minimum-number-of-visited-cells-in-a-grid/minimum-number-of-visited-cells-in-a-grid.html',
    category: 'Algorithms',
    topic: 'Interview practice: dynamic programming',
    order: 66,
    level: 'Advanced',
    tags: ['dynamic programming', 'monotonic stack', 'leetcode', 'java', 'matrix', 'binary search'],
    summary: 'LeetCode 2617: from (0, 0), jump right or down up to grid[i][j] cells; find the fewest cells visited to reach the bottom-right corner. Fill the answer from the corner backwards, where each cell needs the best value in a range of its row and of its column, and answer those range queries with one monotonic stack per row and per column plus a binary search. Top-down and bottom-up Java solutions.',
    related: ['Jump Game V', 'Find Maximum Non-decreasing Array Length', 'Dynamic Programming'],
  },
  {
    title: 'Trie',
    path: 'content/datastructure-algorithm/trie/trie.html',
    category: 'Data structures',
    topic: 'Strings',
    order: 2,
    level: 'Beginner',
    tags: ['prefix tree', 'autocomplete', 'string', 'search', 'insert', 'O(L)'],
    summary: 'A tree where each edge is one character and each path spells a prefix. Words that share a start share nodes, and lookup costs O(L) for a word of length L.',
    related: ['Bloom Filter'],
  },
  {
    title: 'Limits',
    path: 'content/math/limits/limits.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 3,
    level: 'Beginner',
    tags: ['limit', 'continuity', 'epsilon-delta', 'one-sided', 'calculus'],
    summary: 'What value does a function head toward as x approaches a point? Slide x toward a and watch f(x) settle, or fail to agree between sides.',
    related: ['Derivatives', 'Integrals', "L'Hôpital's Rule"],
  },
  {
    title: 'Derivatives',
    path: 'content/math/derivatives/derivatives.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 4,
    level: 'Beginner',
    tags: ['derivative', 'slope', 'tangent', 'secant', 'chain rule', 'calculus'],
    summary: 'The slope of a curve at one point. Shrink the gap h and a secant line turns into the tangent, giving the instant rate of change.',
    related: ['Limits', 'Integrals', "L'Hôpital's Rule", 'Differentials'],
  },
  {
    title: 'Differentials',
    path: 'content/math/differentials/differentials.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 5,
    level: 'Beginner',
    tags: ['differential', 'linear approximation', 'error propagation', 'total differential', 'dy', 'calculus'],
    summary: 'The tangent line\'s prediction of a small change: dy = f\'(x) dx. Shrink the step and watch the gap to the true change vanish faster than the step, then use it to estimate values and propagate measurement errors.',
    related: ['Derivatives', 'Taylor Series', 'Integrals'],
  },
  {
    title: "L'Hôpital's Rule",
    path: 'content/math/lhopital-rule/lhopital-rule.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 6,
    level: 'Intermediate',
    tags: ['lhopital', 'indeterminate form', 'limit', 'derivative', '0/0', 'calculus'],
    summary: 'When plugging in gives 0/0 or infinity over infinity, compare slopes instead. Slide x toward the point and watch f/g and f\'/g\' close in on the same limit.',
    related: ['Limits', 'Derivatives', 'Taylor Series'],
  },
  {
    title: 'Integrals',
    path: 'content/math/integrals/integrals.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 7,
    level: 'Beginner',
    tags: ['integral', 'area', 'riemann sum', 'antiderivative', 'calculus'],
    summary: 'Add up infinitely many thin slices. Riemann sums close in on the area under a curve, and the Fundamental Theorem gives the shortcut.',
    related: ['Limits', 'Derivatives'],
  },
  {
    title: 'Exponential Growth',
    path: 'content/math/exponential-growth/exponential-growth.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 8,
    also: [{ category: 'Quant', topic: 'Markets and derivatives', order: 9 }],
    level: 'Beginner',
    tags: ['exponential growth', 'differential equation', "euler's number", 'continuous compounding', 'separation of variables', 'log returns', 'doubling time', 'calculus'],
    summary: 'Derive P(t) = P₀e^(rt) from one idea: growth speed is proportional to current value. Follow the slope field, find the base that equals its own derivative, and link the result to compounding, log returns and geometric Brownian motion.',
    related: ['Derivatives', 'Integrals', 'Differentials', 'Returns, Compounding and Time Value', 'Random Walks and Brownian Motion', 'Itô\'s Lemma'],
  },
  {
    title: 'Fourier Transform',
    path: 'content/math/fourier-transform/fourier-transform.html',
    category: 'Mathematics',
    topic: 'Signals',
    order: 56,
    level: 'Intermediate',
    tags: ['fourier', 'frequency', 'signal', 'fft', 'dft', 'sine waves', 'spectrum'],
    summary: 'Any signal is a stack of simple waves. Chain turning circles tip to tail, watch them draw a waveform, and read off which frequencies it contains.',
    related: ['Integrals', 'Merge Sort', 'Cross-Correlation'],
  },
  {
    title: 'Laplace Transform',
    path: 'content/math/laplace-transform/laplace-transform.html',
    category: 'Mathematics',
    topic: 'Signals',
    order: 57,
    level: 'Intermediate',
    tags: ['laplace', 'transform', 's-domain', 'differential equation', 'transfer function', 'integral'],
    summary: 'Weight a signal by a fading exponential and measure the area. The result turns derivatives into multiplication and differential equations into algebra.',
    related: ['Fourier Transform', 'Integrals', 'Derivatives'],
  },
  {
    title: 'Complex Analysis',
    path: 'content/math/complex-analysis/complex-analysis.html',
    category: 'Mathematics',
    topic: 'Complex numbers',
    order: 55,
    level: 'Advanced',
    tags: ['complex', 'analytic', 'conformal', 'cauchy-riemann', 'contour integral', 'residue', 'pole'],
    summary: 'Calculus on the complex plane. Watch a grid bend under z², 1/z, eᶻ and sin z while keeping right angles, then count poles to evaluate loop integrals.',
    related: ['Derivatives', 'Integrals', 'Laplace Transform', 'Fourier Transform'],
  },
  {
    title: 'Taylor Series',
    path: 'content/math/taylor-series/taylor-series.html',
    category: 'Mathematics',
    topic: 'Calculus',
    order: 9,
    level: 'Intermediate',
    tags: ['taylor', 'maclaurin', 'series', 'polynomial', 'approximation', 'convergence', 'calculus'],
    summary: 'Near one point, a smooth function looks like a polynomial. Add one derivative-matched term at a time and watch the polynomial hug the curve.',
    related: ['Derivatives', 'Limits', 'Fourier Transform'],
  },
  {
    title: "Euler's Formula",
    path: 'content/math/euler-formula/euler-formula.html',
    category: 'Mathematics',
    topic: 'Complex numbers',
    order: 54,
    level: 'Intermediate',
    tags: ['euler', 'complex', 'exponential', 'unit circle', 'sine', 'cosine', 'series', 'identity'],
    summary: 'Raise e to an imaginary power and you walk around a circle. See cosine and sine as shadows of one spinning point, and build it from the exponential series.',
    related: ['Complex Analysis', 'Taylor Series', 'Fourier Transform', 'Laplace Transform'],
  },
  {
    title: 'Jacobian Determinant',
    path: 'content/math/jacobian-determinant/jacobian-determinant.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 35,
    level: 'Intermediate',
    tags: ['jacobian', 'determinant', 'change of variables', 'multivariable calculus', 'polar coordinates', 'integration', 'density'],
    summary: 'Zoom in on a curved map and it looks linear. The determinant of that local linear map scales area point by point: it is the r in r dr dθ and the factor in every change of variables.',
    related: ['Determinants', 'Derivatives', 'Integrals', 'Gaussian Distribution'],
  },
  {
    title: 'Functions of Several Variables',
    path: 'content/math/functions-of-several-variables/functions-of-several-variables.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 26,
    level: 'Beginner',
    tags: ['multivariable function', 'domain', 'level curve', 'contour map', 'surface', 'graph', 'multivariable calculus'],
    summary: 'A rule that takes a point (x, y) and returns one number. Find its domain, see its graph as a surface, and read it from above as a contour map of level curves.',
    related: ['Limits', 'Jacobian Determinant', 'Derivatives'],
  },
  {
    title: 'Limits of Multivariable Functions',
    path: 'content/math/multivariable-limits/multivariable-limits.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 27,
    level: 'Intermediate',
    tags: ['multivariable limit', 'two-path test', 'polar coordinates', 'epsilon-delta', 'iterated limit', 'squeeze theorem', 'multivariable calculus'],
    summary: 'In the plane a point can be approached from infinitely many directions. Walk toward the origin along lines and parabolas, watch different paths give different answers, and prove a limit with polar coordinates.',
    related: ['Functions of Several Variables', 'Limits'],
  },
  {
    title: 'Continuity of Multivariable Functions',
    path: 'content/math/multivariable-continuity/multivariable-continuity.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 28,
    level: 'Intermediate',
    tags: ['continuity', 'epsilon-delta', 'removable discontinuity', 'separate continuity', 'extreme value theorem', 'compact set', 'multivariable calculus'],
    summary: 'A function is continuous at a point when its limit there equals its value. Pick an epsilon, shrink a delta disk around the origin, and see which functions pass, which have a removable hole, and why being continuous in x and in y separately is not enough.',
    related: ['Limits of Multivariable Functions', 'Functions of Several Variables', 'Limits'],
  },
  {
    title: 'Partial Derivatives',
    path: 'content/math/partial-derivatives/partial-derivatives.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 29,
    level: 'Beginner',
    tags: ['partial derivative', 'slope', 'tangent line', 'gradient', 'finite difference', 'multivariable calculus'],
    summary: 'Freeze every input but one and take an ordinary derivative. Slice a surface along x and along y, see each partial derivative as the slope of a tangent line, and learn the rules for computing them.',
    related: ['Derivatives', 'Functions of Several Variables', 'Continuity of Multivariable Functions'],
  },
  {
    title: 'Total Differential',
    path: 'content/math/total-differential/total-differential.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 30,
    level: 'Intermediate',
    tags: ['total differential', 'differentiability', 'tangent plane', 'linear approximation', 'chain rule', 'implicit differentiation', 'error propagation', 'multivariable calculus'],
    summary: 'Near a point, a differentiable surface is almost a plane. Take a step (dx, dy), compare the true change with df = f_x dx + f_y dy, and watch the gap shrink faster than the step. Then use it for estimates, error propagation, the chain rule and implicit functions.',
    related: ['Partial Derivatives', 'Differentials', 'Taylor Series', 'Jacobian Determinant'],
  },
  {
    title: 'Higher-Order Derivatives and Differentials',
    path: 'content/math/higher-order-partial-derivatives/higher-order-partial-derivatives.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 31,
    level: 'Intermediate',
    tags: ['second partial derivative', 'mixed partial', 'schwarz theorem', 'hessian', 'second differential', 'multivariable taylor', 'multivariable calculus'],
    summary: 'Differentiate a partial derivative again and you get f_xx, f_xy, f_yx and f_yy. See why the mixed ones usually agree, collect them in the Hessian, and watch the second-order Taylor polynomial hug a surface far better than the tangent plane.',
    related: ['Partial Derivatives', 'Total Differential', 'Taylor Series', 'Matrices'],
  },
  {
    title: 'Directional Derivatives',
    path: 'content/math/directional-derivatives/directional-derivatives.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 32,
    level: 'Intermediate',
    tags: ['directional derivative', 'gradient', 'steepest ascent', 'level curve', 'normal vector', 'gradient descent', 'multivariable calculus'],
    summary: 'The slope of a surface in any direction you choose. Spin a unit vector around a point, watch the slope trace a cosine, and see why the gradient points straight uphill and crosses every level curve at a right angle.',
    related: ['Partial Derivatives', 'Total Differential', 'Functions of Several Variables'],
  },
  {
    title: 'Extrema of Multivariable Functions',
    path: 'content/math/multivariable-extrema/multivariable-extrema.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 33,
    level: 'Intermediate',
    tags: ['local extremum', 'critical point', 'saddle point', 'second derivative test', 'hessian', 'global extremum', 'optimization', 'multivariable calculus'],
    summary: 'Peaks, pits and saddles. Find where the gradient vanishes, classify each critical point with the Hessian test D = f_xx f_yy − f_xy², and find the largest and smallest values on a closed region by checking the boundary too.',
    related: ['Directional Derivatives', 'Higher-Order Derivatives and Differentials', 'Eigenvalues and Eigenvectors', 'Continuity of Multivariable Functions'],
  },
  {
    title: 'Constrained Extrema',
    path: 'content/math/constrained-extrema/constrained-extrema.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 34,
    level: 'Intermediate',
    tags: ['lagrange multiplier', 'constrained optimization', 'constraint', 'gradient', 'bordered hessian', 'shadow price', 'multivariable calculus'],
    summary: 'Maximize f while staying on a curve g = 0. Slide a point along the constraint, watch the gradients of f and g swing into line exactly at the best points, and solve such problems with Lagrange multipliers.',
    related: ['Extrema of Multivariable Functions', 'Directional Derivatives', 'Partial Derivatives'],
  },
  {
    title: 'Multiple Integrals',
    path: 'content/math/multiple-integrals/multiple-integrals.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 36,
    level: 'Intermediate',
    tags: ['double integral', 'triple integral', 'fubini', 'iterated integral', 'polar coordinates', 'spherical coordinates', 'volume', 'multivariable calculus'],
    summary: 'Add up a function over a region of the plane or of space. Fill a region with columns and watch the Riemann sum close in on the volume, compute it as an iterated integral with Fubini, and switch to polar, cylindrical or spherical coordinates when the region is round.',
    related: ['Integrals', 'Jacobian Determinant', 'Functions of Several Variables', 'Gaussian Distribution'],
  },
  {
    title: 'Line Integrals',
    path: 'content/math/line-integrals/line-integrals.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 37,
    level: 'Advanced',
    tags: ['line integral', 'vector field', 'work', 'arc length', 'conservative field', 'potential', 'green theorem', 'multivariable calculus'],
    summary: 'Integrate along a curve instead of over an interval. Walk a path through a vector field, add up F · dr to get the work, see why a gradient field gives the same answer on every path, and turn a loop integral into a double integral with Green\'s theorem.',
    related: ['Multiple Integrals', 'Directional Derivatives', 'Integrals', 'Complex Analysis'],
  },
  {
    title: 'Surface Integrals',
    path: 'content/math/surface-integrals/surface-integrals.html',
    category: 'Mathematics',
    topic: 'Multivariable calculus',
    order: 38,
    level: 'Advanced',
    tags: ['surface integral', 'flux', 'surface area', 'parametric surface', 'normal vector', 'divergence theorem', 'stokes theorem', 'multivariable calculus'],
    summary: 'Integrate over a curved surface in space. Tile a hemisphere, paraboloid, cylinder or plane with small patches, add up their areas, a scalar function, or the flux of a vector field through them, and connect it all with the divergence and Stokes theorems.',
    related: ['Multiple Integrals', 'Line Integrals', 'Jacobian Determinant'],
  },
  {
    title: "Bayes' Theorem",
    path: 'content/math/bayes-theorem/bayes-theorem.html',
    category: 'Mathematics',
    topic: 'Probability',
    order: 39,
    level: 'Beginner',
    tags: ['probability', 'bayes', 'prior', 'posterior', 'conditional probability', 'base rate', 'inference'],
    summary: 'Update a belief when evidence arrives. Count 1000 people and see why a positive test for a rare condition is usually a false alarm.',
    related: ['Bloom Filter', 'Integrals', 'Skill or Luck: The Two-Headed Coin', 'Quoting Against Informed Traders'],
  },
  {
    title: 'Gaussian Distribution',
    path: 'content/math/gaussian-distribution/gaussian-distribution.html',
    category: 'Mathematics',
    topic: 'Probability',
    order: 40,
    level: 'Beginner',
    tags: ['probability', 'gaussian', 'normal distribution', 'bell curve', 'standard deviation', 'z-score', 'central limit theorem', 'statistics'],
    summary: 'The bell curve from two numbers, center and spread. Slide them, shade a band to see the 68-95-99.7 rule, and draw samples to watch sums of random numbers form a bell.',
    related: ["Bayes' Theorem", 'Integrals', 'Fourier Transform'],
  },
  {
    title: 'Standard Deviation and Standard Error',
    path: 'content/math/standard-deviation-standard-error/standard-deviation-standard-error.html',
    category: 'Mathematics',
    topic: 'Probability',
    order: 42,
    also: [{ category: 'Quant', topic: 'Probability and statistics', order: 4 }],
    level: 'Beginner',
    tags: ['standard deviation', 'standard error', 'confidence interval', 'sampling', 'variance', 'error bars', 't-statistic', 'statistics'],
    summary: 'Standard deviation describes how much people differ, standard error how far your average may be off. Survey a city 1000 times, watch one bar stay put while the other shrinks with the square root of n, and test which error bars really catch the true mean.',
    related: ['Expectation, Variance and Covariance', 'Gaussian Distribution', 'Law of Large Numbers and the CLT', 'Hypothesis Tests and p-values'],
  },
  {
    title: 'Polynomial Interpolation',
    path: 'content/math/polynomial-interpolation/polynomial-interpolation.html',
    category: 'Mathematics',
    topic: 'Numerical analysis',
    order: 58,
    level: 'Intermediate',
    tags: ['interpolation', 'polynomial', 'lagrange', 'newton', 'runge', 'chebyshev', 'numerical', 'approximation'],
    summary: 'Find the one polynomial that passes through every data point. Add points, compare equal and Chebyshev spacing, and watch Runge\'s phenomenon appear.',
    related: ['Taylor Series', 'Derivatives', 'Integrals'],
  },
  {
    title: 'Math Notation',
    path: 'content/math/math-notation/math-notation.html',
    category: 'Mathematics',
    topic: 'Reference',
    order: 1,
    also: [
      { category: 'AI', topic: 'Reference', order: 1 },
      { category: 'Quant', topic: 'Reference', order: 1 },
    ],
    level: 'Beginner',
    tags: ['notation', 'symbols', 'latex', 'cheat sheet', 'reference', 'greek letters', 'calculus', 'linear algebra', 'probability', 'machine learning', 'deep learning', 'reinforcement learning'],
    summary: 'A searchable reference of the symbols used in calculus, linear algebra, probability, quant finance, machine learning, deep learning and AI, with LaTeX you can copy.',
    related: ['Limits', 'Matrices', 'Expectation, Variance and Covariance', 'Black-Scholes and the Greeks', 'Backpropagation', 'Sequence Models and Transformers'],
  },
  {
    title: 'Binomial Theorem',
    path: 'content/math/binomial-theorem/binomial-theorem.html',
    category: 'Mathematics',
    topic: 'Algebra',
    order: 2,
    level: 'Beginner',
    tags: ['binomial', 'newton', 'pascal', 'combinations', 'expansion', 'series', 'counting', 'algebra'],
    summary: 'Expand (a+b)^n without multiplying out brackets. Coefficients come from counting choices and line up in Pascal\'s triangle, and Newton extended the rule to any exponent.',
    related: ['Taylor Series', 'Bayes\' Theorem', 'Limits'],
  },
  {
    title: 'Matrices',
    path: 'content/math/matrices/matrices.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 10,
    level: 'Beginner',
    tags: ['matrix', 'matrices', 'linear algebra', 'matrix multiplication', 'transpose', 'identity', 'inverse', 'vectors', 'change of basis', 'similar matrices'],
    summary: 'A matrix is a grid of numbers that acts on vectors. Edit two small matrices, add, scale, transpose and multiply them, see why AB and BA differ, and change basis with P⁻¹AP.',
    related: ['Tensors', 'Determinants', 'Linear Maps', 'Matrix Rank', 'Matrix of a Linear Map', 'Matrix Diagonalization', 'Change of Basis and Geometric Transformations', 'Hadamard Product', 'Outer Product'],
  },
  {
    title: 'Determinants',
    path: 'content/math/determinants/determinants.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 11,
    level: 'Beginner',
    tags: ['determinant', 'area', 'volume', 'invertible', 'cofactor', 'cramer', 'orientation', 'linear algebra'],
    summary: 'One number that tells how a matrix scales area and whether it flips space. Drag a 2x2 matrix, watch the unit square become a parallelogram, and expand a 3x3 by cofactors.',
    related: ['Matrices', 'Matrix Rank', 'Eigenvalues and Eigenvectors', 'Jacobian Determinant', 'Cross Product'],
  },
  {
    title: 'Matrix Rank',
    path: 'content/math/matrix-rank/matrix-rank.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 12,
    level: 'Intermediate',
    tags: ['rank', 'row reduction', 'gaussian elimination', 'null space', 'rank-nullity', 'column space', 'independence', 'linear algebra'],
    summary: 'Rank counts the independent directions in a matrix. Edit a 3x3 matrix, watch row reduction find the pivots, and see rank plus nullity always add up to the number of columns.',
    related: ['Matrices', 'Determinants', 'Vector Spaces'],
  },
  {
    title: 'Vector Spaces',
    path: 'content/math/vector-spaces/vector-spaces.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 13,
    level: 'Intermediate',
    tags: ['vector space', 'subspace', 'span', 'basis', 'dimension', 'linear independence', 'coordinates', 'linear algebra'],
    summary: 'The abstract setting where vectors can be added and scaled. Move two vectors, see their span fill a plane or collapse to a line, and read off the coordinates of a third vector in that basis.',
    related: ['Matrix Rank', 'Linear Maps', 'Matrices'],
  },
  {
    title: 'Linear Maps',
    path: 'content/math/linear-maps/linear-maps.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 14,
    level: 'Intermediate',
    tags: ['linear map', 'linear transformation', 'kernel', 'image', 'rank-nullity', 'injective', 'surjective', 'linear algebra'],
    summary: 'Functions that respect addition and scaling. Pick a map, test additivity and homogeneity on two vectors, and see why shifts and squaring fail while rotations, shears and projections pass.',
    related: ['Matrix of a Linear Map', 'Vector Spaces', 'Matrices'],
  },
  {
    title: 'Matrix of a Linear Map',
    path: 'content/math/matrix-of-linear-map/matrix-of-linear-map.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 15,
    level: 'Intermediate',
    tags: ['matrix of linear map', 'change of basis', 'coordinates', 'similar matrices', 'basis', 'linear transformation', 'linear algebra'],
    summary: 'Every linear map becomes a matrix once you pick a basis. Change the basis, watch the same map get a different matrix, and see how P inverse A P translates between the two.',
    related: ['Linear Maps', 'Vector Spaces', 'Matrix Diagonalization', 'Change of Basis and Geometric Transformations'],
  },
  {
    title: 'Change of Basis and Geometric Transformations',
    path: 'content/math/change-of-basis-transformations/change-of-basis-transformations.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 16,
    level: 'Intermediate',
    tags: ['change of basis', 'rotation matrix', 'geometric transformations', 'similar matrices', 'reflection', 'projection', 'shear', 'homogeneous coordinates', 'linear algebra'],
    summary: 'Coordinates depend on the basis, and so do matrices. Rotate, reflect, project, stretch, shear and squeeze the plane, switch to any basis and watch P inverse A P turn the map diagonal when it can. Covers 2D and 3D rotations, Rodrigues, building maps as P D P inverse, the SVD view and homogeneous coordinates.',
    related: ['Matrices', 'Matrix of a Linear Map', 'Eigenvalues and Eigenvectors', 'Matrix Diagonalization', 'Singular Value Decomposition'],
  },
  {
    title: 'Eigenvalues and Eigenvectors',
    path: 'content/math/eigenvalues-eigenvectors/eigenvalues-eigenvectors.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 17,
    level: 'Intermediate',
    tags: ['eigenvalue', 'eigenvector', 'characteristic polynomial', 'trace', 'determinant', 'spectrum', 'invariant direction', 'linear algebra'],
    summary: 'The special directions a matrix only stretches. Sweep a vector around the circle, spot where A v lines up with v, and find the eigenvalues from the characteristic polynomial.',
    related: ['Matrix Diagonalization', 'Determinants', 'Complex Analysis'],
  },
  {
    title: 'Matrix Diagonalization',
    path: 'content/math/matrix-diagonalization/matrix-diagonalization.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 18,
    level: 'Advanced',
    tags: ['diagonalization', 'eigenvalue', 'eigenvector', 'matrix power', 'similar matrices', 'spectral theorem', 'defective matrix', 'linear algebra'],
    summary: 'Write a matrix as P D P inverse and powers become easy. Raise a 2x2 matrix to a power both ways, see the ellipse align with the dominant eigenvector, and learn when diagonalization fails.',
    related: ['Eigenvalues and Eigenvectors', 'Matrix of a Linear Map', 'Matrices'],
  },
  {
    title: 'Machine Learning Algorithm Groups',
    path: 'content/AI/machine-learning/ml-algorithm-groups/ml-algorithm-groups.html',
    category: 'AI',
    topic: 'Overview',
    order: 2,
    level: 'Beginner',
    tags: ['taxonomy', 'supervised', 'unsupervised', 'reinforcement', 'classification', 'regression', 'clustering', 'overview'],
    summary: 'A map of machine learning. Sort algorithms by the feedback they learn from and the job they do, then explore the tree and jump to a doc.',
    related: ['Linear Regression', 'Logistic Regression', 'Perceptron Learning Algorithm', 'K-means Clustering', 'Gradient Descent'],
  },
  {
    title: 'Linear Regression',
    path: 'content/AI/machine-learning/linear-regression/linear-regression.html',
    category: 'AI',
    topic: 'Regression',
    order: 3,
    level: 'Beginner',
    tags: ['supervised', 'regression', 'least squares', 'mse', 'normal equation', 'residual', 'line fitting'],
    summary: 'Fit the straight line that sits closest to a cloud of points. Drag the line, watch the squared errors, and compare with the exact least squares answer.',
    related: ['Logistic Regression', 'Gradient Descent', 'Machine Learning Algorithm Groups', 'Polynomial Interpolation'],
  },
  {
    title: 'k-Nearest Neighbors',
    path: 'content/AI/machine-learning/k-nearest-neighbors/k-nearest-neighbors.html',
    category: 'AI',
    topic: 'Classification',
    order: 10,
    level: 'Beginner',
    tags: ['supervised','classification','distance','lazy learning','instance based','voting','knn'],
    summary: 'Classify a point by letting its k closest neighbors vote. Move the query, change k, and see the decision regions smooth out.',
    related: ['Logistic Regression','Decision Tree','Principal Component Analysis','Quad Tree','Machine Learning Algorithm Groups'],
  },
  {
    title: 'Naive Bayes',
    path: 'content/AI/machine-learning/naive-bayes/naive-bayes.html',
    category: 'AI',
    topic: 'Classification',
    order: 11,
    level: 'Beginner',
    tags: ['supervised','classification','bayes','probability','spam filter','log-odds','laplace smoothing'],
    summary: 'Build a spam filter from counts. Tick the words in an email and watch each one push the log-odds toward spam or normal mail.',
    related: ['Logistic Regression',"Bayes' Theorem",'Machine Learning Algorithm Groups'],
  },
  {
    title: 'Decision Tree',
    path: 'content/AI/machine-learning/decision-tree/decision-tree.html',
    category: 'AI',
    topic: 'Classification',
    order: 12,
    level: 'Beginner',
    tags: ['supervised','classification','gini','split','overfitting','cart','interpretable'],
    summary: 'Learn a flowchart of yes or no questions. Grow the tree one level at a time and see overfitting appear in held-out accuracy.',
    related: ['k-Nearest Neighbors','Logistic Regression','Machine Learning Algorithm Groups','AVL Tree'],
  },
  {
    title: 'K-means Clustering',
    path: 'content/AI/machine-learning/k-means-clustering/k-means-clustering.html',
    category: 'AI',
    topic: 'Clustering',
    order: 16,
    level: 'Beginner',
    tags: ['unsupervised', 'clustering', 'centroid', 'inertia', 'lloyd', 'elbow method', 'iterative'],
    summary: 'Find groups without labels. Assign each point to its nearest center, move each center to its group mean, and repeat until nothing changes.',
    related: ['Machine Learning Algorithm Groups', 'Gradient Descent', 'Quad Tree'],
  },
  {
    title: 'Gradient Descent',
    path: 'content/AI/machine-learning/gradient-descent/gradient-descent.html',
    category: 'AI',
    topic: 'Optimization',
    order: 6,
    level: 'Beginner',
    tags: ['optimization', 'gradient', 'learning rate', 'momentum', 'loss', 'sgd', 'convergence'],
    summary: 'Step downhill against the gradient of the loss. See slow, good and diverging learning rates on a contour map, and how momentum helps in a narrow valley.',
    related: ['Linear Regression', 'Logistic Regression', 'Perceptron Learning Algorithm', 'Derivatives'],
  },
  {
    title: 'Perceptron Learning Algorithm',
    path: 'content/AI/machine-learning/perceptron-learning-algorithm/perceptron-learning-algorithm.html',
    category: 'AI',
    topic: 'Classification',
    order: 9,
    level: 'Beginner',
    tags: ['supervised', 'classification', 'linear classifier', 'neuron', 'online learning', 'xor', 'separable'],
    summary: 'A line that learns from its mistakes. Each misclassified point tilts the boundary toward it, which converges on separable data and fails on XOR.',
    related: ['Logistic Regression', 'Gradient Descent', 'Machine Learning Algorithm Groups'],
  },
  {
    title: 'Logistic Regression',
    path: 'content/AI/machine-learning/logistic-regression/logistic-regression.html',
    category: 'AI',
    topic: 'Classification',
    order: 8,
    level: 'Intermediate',
    tags: ['supervised', 'classification', 'sigmoid', 'log loss', 'probability', 'threshold', 'log-odds'],
    summary: 'Turn a linear score into a probability with the sigmoid. Fit the curve by gradient descent and move the threshold to trade false alarms for misses.',
    related: ['Linear Regression', 'Perceptron Learning Algorithm', 'Gradient Descent', "Bayes' Theorem"],
  },
  {
    title: 'Principal Component Analysis',
    path: 'content/AI/machine-learning/principal-component-analysis/principal-component-analysis.html',
    category: 'AI',
    topic: 'Dimensionality reduction',
    order: 20,
    level: 'Beginner',
    tags: ['unsupervised','dimensionality reduction','variance','eigenvector','covariance','projection','pca'],
    summary: 'Find the direction of greatest spread. Turn a line through a cloud, compare variance kept with distance dropped, and snap to the best axis.',
    related: ['Eigenvalues and Eigenvectors','Matrix Diagonalization','K-means Clustering','k-Nearest Neighbors','Machine Learning Algorithm Groups'],
  },
  {
    title: 'Ridge and Lasso Regression',
    path: 'content/AI/machine-learning/ridge-lasso-regression/ridge-lasso-regression.html',
    category: 'AI',
    topic: 'Regression',
    order: 4,
    level: 'Intermediate',
    tags: ['regression', 'regularization', 'ridge', 'lasso', 'l1', 'l2', 'overfitting', 'feature selection'],
    summary: 'Add a penalty on weight size. Slide lambda and watch coefficients shrink or hit zero while test error dips and rises.',
    related: ['Linear Regression', 'Overfitting and Regularization'],
  },
  {
    title: 'Underfitting vs Overfitting',
    path: 'content/AI/machine-learning/underfitting-overfitting/underfitting-overfitting.html',
    category: 'AI',
    topic: 'Model evaluation',
    order: 5,
    level: 'Beginner',
    tags: ['underfitting', 'overfitting', 'bias-variance', 'generalization', 'model capacity', 'validation', 'learning curve', 'early stopping'],
    summary: 'Fit thirty training sets at once and see bias and variance pull in opposite directions. Compare underfitting, a good fit and overfitting in regression, classification and deep learning, then split test error into bias squared, variance and noise.',
    related: ['Linear Regression', 'Ridge and Lasso Regression', 'Overfitting and Regularization', 'Random Forest', 'k-Nearest Neighbors'],
  },
  {
    title: 'Optimizers: SGD, Adam and Newton\'s Method',
    path: 'content/AI/machine-learning/optimizers-sgd-adam-newton/optimizers-sgd-adam-newton.html',
    category: 'AI',
    topic: 'Optimization',
    order: 7,
    level: 'Intermediate',
    tags: ['optimization', 'sgd', 'adam', 'newton', 'momentum', 'learning rate', 'hessian'],
    summary: 'Race four optimizers down a narrow valley. See zigzags, noise, adaptive steps and one-step Newton.',
    related: ['Gradient Descent', 'Backpropagation'],
  },
  {
    title: 'Random Forest',
    path: 'content/AI/machine-learning/random-forest/random-forest.html',
    category: 'AI',
    topic: 'Classification',
    order: 13,
    level: 'Intermediate',
    tags: ['supervised', 'ensemble', 'bagging', 'decision tree', 'variance', 'random forest'],
    summary: 'Add trees and watch a jagged single-tree boundary smooth out as the votes average.',
    related: ['Decision Tree', 'Support Vector Machine'],
  },
  {
    title: 'Support Vector Machine',
    path: 'content/AI/machine-learning/support-vector-machine/support-vector-machine.html',
    category: 'AI',
    topic: 'Classification',
    order: 15,
    level: 'Intermediate',
    tags: ['supervised', 'svm', 'margin', 'kernel', 'support vectors', 'hinge loss', 'svr'],
    summary: 'The widest street between classes. Tune C, spot the support vectors, and bend the boundary with an extra feature.',
    related: ['Logistic Regression', 'Perceptron Learning Algorithm'],
  },
  {
    title: 'Hierarchical Clustering',
    path: 'content/AI/machine-learning/hierarchical-clustering/hierarchical-clustering.html',
    category: 'AI',
    topic: 'Clustering',
    order: 17,
    level: 'Beginner',
    tags: ['unsupervised', 'clustering', 'dendrogram', 'linkage', 'agglomerative'],
    summary: 'Merge the closest clusters into a tree and cut it anywhere. Compare single, complete and average linkage.',
    related: ['K-means Clustering', 'DBSCAN'],
  },
  {
    title: 'DBSCAN',
    path: 'content/AI/machine-learning/dbscan/dbscan.html',
    category: 'AI',
    topic: 'Clustering',
    order: 18,
    level: 'Intermediate',
    tags: ['unsupervised', 'clustering', 'density', 'noise', 'outliers', 'epsilon'],
    summary: 'Grow clusters from dense crowds. Tune the radius and neighbor count and click a point to see its neighborhood.',
    related: ['K-means Clustering', 'Hierarchical Clustering'],
  },
  {
    title: 'Gaussian Mixture Models',
    path: 'content/AI/machine-learning/gaussian-mixture-models/gaussian-mixture-models.html',
    category: 'AI',
    topic: 'Clustering',
    order: 19,
    level: 'Intermediate',
    tags: ['unsupervised', 'clustering', 'em', 'expectation maximization', 'soft clustering', 'density estimation'],
    summary: 'Step through Expectation-Maximization and watch tilted ellipses and soft memberships settle.',
    related: ['K-means Clustering', 'DBSCAN'],
  },
  {
    title: 't-SNE',
    path: 'content/AI/machine-learning/t-sne/t-sne.html',
    category: 'AI',
    topic: 'Dimensionality reduction',
    order: 21,
    level: 'Intermediate',
    tags: ['unsupervised', 'visualization', 'embedding', 'perplexity', 'manifold', 'neighbors'],
    summary: 'Run a real t-SNE on 5D data and watch three groups separate on a plane. Change the perplexity.',
    related: ['Principal Component Analysis', 'Autoencoder'],
  },
  {
    title: 'Autoencoder',
    path: 'content/AI/machine-learning/autoencoder/autoencoder.html',
    category: 'AI',
    topic: 'Dimensionality reduction',
    order: 22,
    level: 'Intermediate',
    tags: ['unsupervised', 'neural network', 'bottleneck', 'reconstruction', 'self-supervised', 'manifold', 'latent space', 'denoising', 'vae', 'encoder decoder'],
    summary: 'Train a tiny autoencoder to squeeze a curve to one number: linear layers find a line, nonlinear ones bend. Then stack a deep encoder and decoder, denoise 8 × 8 glyphs through a k-number code, and see how a VAE makes the latent space something you can sample.',
    related: ['Principal Component Analysis', 't-SNE', 'Backpropagation', 'Feedforward Neural Network', 'Generative Adversarial Network', 'Diffusion Model'],
  },
  {
    title: 'Apriori',
    path: 'content/AI/machine-learning/apriori/apriori.html',
    category: 'AI',
    topic: 'Association rules',
    order: 23,
    level: 'Beginner',
    tags: ['unsupervised', 'association rules', 'market basket', 'support', 'confidence', 'lift', 'frequent itemsets'],
    summary: 'Mine twelve shopping baskets for frequent itemsets and rules, with live support and confidence thresholds.',
    related: ['K-means Clustering'],
  },
  {
    title: 'Semi-Supervised Learning',
    path: 'content/AI/machine-learning/semi-supervised-learning/semi-supervised-learning.html',
    category: 'AI',
    topic: 'Semi-supervised',
    order: 24,
    level: 'Intermediate',
    tags: ['semi-supervised', 'self-training', 'co-training', 'label propagation', 'unlabeled data'],
    summary: 'Four labels on two moons. Compare self-training, which reinforces its mistakes, with label propagation, which follows the shape.',
    related: ['k-Nearest Neighbors', 'DBSCAN'],
  },
  {
    title: 'Q-learning and Dyna-Q',
    path: 'content/AI/machine-learning/q-learning/q-learning.html',
    category: 'AI',
    topic: 'Reinforcement learning',
    order: 25,
    level: 'Intermediate',
    tags: ['reinforcement learning', 'q-learning', 'dyna-q', 'temporal difference', 'epsilon-greedy', 'model-based'],
    summary: 'Teach an agent to cross a grid. Tune alpha, gamma and epsilon, then add planning steps for Dyna-Q.',
    related: ['Deep Q-Network', 'Policy Gradients: REINFORCE and PPO'],
  },
  {
    title: 'Deep Q-Network',
    path: 'content/AI/machine-learning/deep-q-network/deep-q-network.html',
    category: 'AI',
    topic: 'Reinforcement learning',
    order: 26,
    level: 'Advanced',
    tags: ['reinforcement learning', 'dqn', 'experience replay', 'target network', 'neural network'],
    summary: 'Train a small Q-network on a corridor. Switch replay and the target network on and off.',
    related: ['Q-learning and Dyna-Q', 'Backpropagation'],
  },
  {
    title: 'Policy Gradients: REINFORCE and PPO',
    path: 'content/AI/machine-learning/policy-gradient/policy-gradient.html',
    category: 'AI',
    topic: 'Reinforcement learning',
    order: 27,
    level: 'Advanced',
    tags: ['reinforcement learning', 'policy gradient', 'reinforce', 'ppo', 'baseline', 'advantage', 'bandit'],
    summary: 'Learn a policy on a four-armed bandit. Compare REINFORCE, a baseline and PPO clipping.',
    related: ['Q-learning and Dyna-Q', 'Deep Q-Network'],
  },
  {
    title: 'Monte Carlo Tree Search',
    path: 'content/AI/machine-learning/monte-carlo-tree-search/monte-carlo-tree-search.html',
    category: 'AI',
    topic: 'Reinforcement learning',
    order: 28,
    level: 'Advanced',
    tags: ['reinforcement learning', 'mcts', 'uct', 'tree search', 'planning', 'tic-tac-toe', 'simulation'],
    summary: 'Run MCTS on tic-tac-toe positions and see visit counts and win rates concentrate on the best move.',
    related: ['Q-learning and Dyna-Q', 'Policy Gradients: REINFORCE and PPO'],
  },
  {
    title: 'Deep Learning Overview',
    path: 'content/AI/deep-learning/deep-learning-overview/deep-learning-overview.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 29,
    level: 'Beginner',
    tags: ['deep learning', 'neural network', 'layers', 'activation', 'backpropagation', 'gradient descent', 'architectures', 'overview'],
    summary: 'From one neuron to modern architectures. Train a tiny network on four datasets, add hidden layers, and watch the decision boundary bend where a single neuron only draws a line.',
    related: ['Machine Learning Algorithm Groups', 'Gradient Descent', 'Logistic Regression', 'Perceptron Learning Algorithm', 'Matrices', 'Derivatives'],
  },
  {
    title: 'Activation Functions',
    path: 'content/AI/deep-learning/activation-functions/activation-functions.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 33,
    level: 'Beginner',
    tags: ['activation', 'sigmoid', 'tanh', 'relu', 'leaky relu', 'elu', 'selu', 'gelu', 'swish', 'silu', 'mish', 'swiglu', 'glu', 'softmax', 'temperature', 'vanishing gradient', 'dying relu', 'initialization', 'nonlinearity'],
    summary: 'The nonlinear bend after every layer. Plot fourteen activations, from sigmoid and ReLU to GELU, Swish and Mish, with their slopes and see gradients vanish or explode with depth. Then cover SwiGLU in LLMs, softmax with temperature, initialization pairs and which models use what.',
    related: ['Deep Learning Overview', 'Backpropagation', 'Gradient Descent', 'Sequence Models and Transformers', 'Logistic Regression', 'Derivatives'],
  },
  {
    title: 'Backpropagation',
    path: 'content/AI/deep-learning/backpropagation/backpropagation.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 34,
    level: 'Intermediate',
    tags: ['backpropagation', 'chain rule', 'gradient', 'computation graph', 'forward pass', 'backward pass', 'loss', 'training'],
    summary: 'Run a forward and backward pass through a tiny network. See every weight get its gradient from the chain rule, check it against a numeric estimate, and step downhill.',
    related: ['Deep Learning Overview', 'Activation Functions', 'Gradient Descent', 'Derivatives'],
  },
  {
    title: 'Feedforward Neural Network',
    path: 'content/AI/deep-learning/feedforward-neural-network/feedforward-neural-network.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 35,
    level: 'Beginner',
    tags: ['feedforward', 'mlp', 'neural network', 'universal approximation', 'fully connected', 'hidden layer', 'parameters'],
    summary: 'Data flows one way through fully connected layers. Watch a hidden layer of ReLU or tanh neurons add up to fit a curve, and count where the parameters of an MLP live.',
    related: ['Deep Learning Overview', 'Activation Functions', 'Backpropagation', 'Perceptron Learning Algorithm', 'Matrices'],
  },
  {
    title: 'Convolution and CNNs',
    path: 'content/AI/deep-learning/convolution/convolution.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 37,
    level: 'Intermediate',
    tags: ['convolution', 'cnn', 'kernel', 'filter', 'feature map', 'stride', 'padding', 'pooling', 'weight sharing'],
    summary: 'Slide a small filter over an image and see which patch makes each output. Edit the kernel, change stride and padding, and add ReLU and max pooling.',
    related: ['Deep Learning Overview', 'Activation Functions', 'Backpropagation', 'Matrices', 'Cross-Correlation'],
  },
  {
    title: 'Convolutional Neural Network',
    path: 'content/AI/deep-learning/convolutional-neural-network/convolutional-neural-network.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 38,
    level: 'Intermediate',
    tags: ['cnn', 'convolutional neural network', 'feature map', 'pooling', 'receptive field', 'image classification', 'lenet', 'resnet'],
    summary: 'Draw a digit and follow it through edge filters, ReLU, max pooling and a dense classifier. Then trace shapes, parameters and receptive fields through a small CNN for 28 × 28 images.',
    related: ['Convolution and CNNs', 'Feedforward Neural Network', 'Backpropagation', 'Overfitting and Regularization'],
  },
  {
    title: 'Overfitting and Regularization',
    path: 'content/AI/deep-learning/overfitting-regularization/overfitting-regularization.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 39,
    level: 'Beginner',
    tags: ['overfitting', 'underfitting', 'regularization', 'weight decay', 'ridge', 'validation', 'generalization', 'dropout', 'early stopping'],
    summary: 'Raise the model size and watch training error fall while validation error climbs. Add an L2 penalty to tame the fit, and learn dropout, augmentation and early stopping.',
    related: ['Deep Learning Overview', 'Linear Regression', 'Gradient Descent', 'Backpropagation'],
  },
  {
    title: 'Recurrent Neural Network',
    path: 'content/AI/deep-learning/recurrent-neural-network/recurrent-neural-network.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 40,
    level: 'Intermediate',
    tags: ['rnn', 'recurrent neural network', 'hidden state', 'bptt', 'vanishing gradient', 'exploding gradient', 'sequence model', 'gradient clipping'],
    summary: 'Unroll a one-number RNN over twelve steps. Change the recurrent weight and watch the memory of a pulse fade or saturate, and the gradient to early steps vanish or explode.',
    related: ['Feedforward Neural Network', 'Backpropagation', 'Activation Functions', 'Sequence Models and Transformers'],
  },
  {
    title: 'LSTM Network',
    path: 'content/AI/deep-learning/lstm-network/lstm-network.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 41,
    level: 'Intermediate',
    tags: ['lstm', 'gates', 'cell state', 'vanishing gradient', 'forget gate', 'recurrent neural network', 'sequence model', 'long short-term memory'],
    summary: 'Look inside one LSTM cell as it stores a value, ignores nine distractors and reads it back. Tune the forget gate and input leak and see why an additive cell state keeps gradients alive.',
    related: ['Recurrent Neural Network', 'Backpropagation', 'Activation Functions', 'Sequence Models and Transformers'],
  },
  {
    title: 'GRU Network',
    path: 'content/AI/deep-learning/gru-network/gru-network.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 42,
    level: 'Intermediate',
    tags: ['gru', 'gates', 'update gate', 'reset gate', 'recurrent neural network', 'lstm', 'sequence model', 'gated recurrent unit'],
    summary: 'A slimmer LSTM with one state and two gates. Track a noisy signal with a fixed or a gated update and see why letting the input set the gate beats any single moving average.',
    related: ['LSTM Network', 'Recurrent Neural Network', 'Sequence Models and Transformers', 'Activation Functions'],
  },
  {
    title: 'Sequence Models and Transformers',
    path: 'content/AI/deep-learning/sequence-models-transformers/sequence-models-transformers.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 43,
    also: [{ category: 'Quant', topic: 'Deep learning and RL', order: 31 }],
    level: 'Intermediate',
    tags: ['transformer', 'attention', 'rnn', 'lstm', 'sequence model', 'self-attention', 'positional encoding', 'time series'],
    summary: 'Pick a word and watch one attention head weigh every other word, with and without a causal mask. Compare how far gradients reach in an RNN, an LSTM and attention, then see what it takes to use these models on market data.',
    related: ['Backpropagation', 'Convolution and CNNs', 'Deep Learning Overview', 'Walk-Forward and Purged Cross-Validation', 'Feature Engineering and Leakage'],
  },
  {
    title: 'Transformer',
    path: 'content/AI/deep-learning/transformer/transformer.html',
    category: 'AI',
    topic: 'Deep learning',
    order: 44,
    level: 'Advanced',
    tags: ['transformer', 'self-attention', 'multi-head attention', 'positional encoding', 'layer norm', 'residual connection', 'causal mask', 'llm'],
    summary: 'Click a token and watch two attention heads track word order and grammar, with and without a causal mask. Then build the full block: positional encoding, residuals, LayerNorm and the feed-forward network, and count GPT-2’s 124 million parameters.',
    related: ['Sequence Models and Transformers', 'From a Line to an LLM', 'LSTM Network', 'Feedforward Neural Network', 'Matrices'],
  },
  {
    title: 'Generative Adversarial Network',
    path: 'content/AI/deep-learning/generative-adversarial-network/generative-adversarial-network.html',
    category: 'AI',
    topic: 'Generative models',
    order: 45,
    level: 'Advanced',
    tags: ['gan', 'generative model', 'generator', 'discriminator', 'minimax', 'mode collapse', 'adversarial training', 'wgan'],
    summary: 'Train a real GAN in the browser on 1D data. Watch the generator histogram slide onto the real one while the discriminator curve flattens to one half, then push the settings until it collapses.',
    related: ['Autoencoder', 'Diffusion Model', 'Convolutional Neural Network', 'Logistic Regression', 'Backpropagation'],
  },
  {
    title: 'Diffusion Model',
    path: 'content/AI/deep-learning/diffusion-model/diffusion-model.html',
    category: 'AI',
    topic: 'Generative models',
    order: 46,
    level: 'Advanced',
    tags: ['diffusion model', 'denoising', 'generative model', 'ddpm', 'ddim', 'noise schedule', 'score', 'stable diffusion', 'classifier-free guidance'],
    summary: 'Generate a digit from pure noise, one denoising step at a time, with DDPM or DDIM. Watch a 2D spiral dissolve under the forward process and re-form from fresh noise, then see how latents, text and guidance make Stable Diffusion.',
    related: ['Generative Adversarial Network', 'Autoencoder', 'Transformer', 'Convolutional Neural Network', 'Gaussian Distribution'],
  },
  {
    title: 'From a Line to an LLM',
    path: 'content/AI/deep-learning/line-to-llm/line-to-llm.html',
    category: 'AI',
    topic: 'Language models',
    order: 47,
    level: 'Beginner',
    tags: ['llm', 'neural network', 'embeddings', 'attention', 'linear regression', 'logistic regression', 'neuron', 'deep learning', 'language model', 'scaling laws', 'overview'],
    summary: 'Climb nine small steps from y = wx + b to a large language model. Fit a line, squeeze it into a probability, bend it into a neuron, add and stack neurons, embed words, let them attend to earlier words, score the next word, and scale it all up.',
    related: ['Linear Regression', 'Logistic Regression', 'Activation Functions', 'Deep Learning Overview', 'Backpropagation', 'Sequence Models and Transformers'],
  },
  {
    title: 'Network Protocols',
    path: 'content/engineering/protocols/network-protocols/network-protocols.html',
    category: 'Engineering',
    topic: 'Protocols',
    order: 1,
    level: 'Intermediate',
    tags: ['protocols', 'tcp', 'udp', 'http', 'http2', 'http3', 'quic', 'tls', 'websocket', 'sse', 'webtransport', 'grpc', 'mqtt', 'amqp', 'webrtc', 'fix', 'head-of-line blocking', 'networking'],
    summary: 'TCP, UDP, TLS, HTTP/1.1, HTTP/2, QUIC, HTTP/3, SSE, WebSocket, WebTransport, gRPC, MQTT, AMQP, WebRTC and FIX on one page. Count handshake round trips, lose packets to see head-of-line blocking, and build a WebSocket frame and a FIX order byte by byte.',
    related: ['Aeron Transport', 'Kubernetes Networking', 'AWS Networking', 'AWS Messaging and Streaming', 'Kafka Use Cases', 'FIX 4.4 Messages and Tags'],
  },
  {
    title: 'Aeron Transport',
    path: 'content/engineering/aeron/aeron-transport/aeron-transport.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 14,
    level: 'Intermediate',
    tags: ['aeron', 'messaging', 'low latency', 'log buffer', 'media driver', 'shared memory', 'udp', 'ipc', 'back-pressure'],
    summary: 'Publishers write into a three-term log buffer in shared memory, a media driver moves it over UDP or IPC, and subscribers read by position. Offer, send and poll to see back-pressure.',
    related: ['Aeron Channels and Streams', 'Aeron Reliability and Flow Control', 'Inside Aeron: Log Buffers and Loss Recovery', 'Running the Aeron Media Driver'],
  },
  {
    title: 'Aeron Channels and Streams',
    path: 'content/engineering/aeron/aeron-channels/aeron-channels.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 15,
    level: 'Beginner',
    tags: ['aeron', 'channel', 'stream', 'session', 'uri', 'multicast', 'mdc', 'ipc', 'spy', 'kafka'],
    summary: 'How publishers and subscribers find each other. Route frames to images by stream and session id, see why order holds only inside a session and how a slow consumer stays contained, compare each idea with Kafka topics, partitions and consumer groups, and build channel URIs for unicast, multicast, multi-destination-cast and IPC.',
    related: ['Aeron Transport', 'Aeron Reliability and Flow Control', 'Aeron Publications: offer and tryClaim', 'Aeron to Kafka Bridge'],
  },
  {
    title: 'Aeron Reliability and Flow Control',
    path: 'content/engineering/aeron/aeron-reliability/aeron-reliability.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 16,
    level: 'Intermediate',
    tags: ['aeron', 'nak', 'loss', 'flow control', 'back-pressure', 'status message', 'reliable', 'multicast'],
    summary: 'Drop packets on a simulated link and watch NAKs repair the gap, or fill it with padding on an unreliable stream. Then see how windows and status messages hold a publisher back.',
    related: ['Aeron Transport', 'Aeron Channels and Streams', 'Aeron Archive', 'Aeron Back Pressure', 'Troubleshooting Aeron'],
  },
  {
    title: 'Aeron Archive',
    path: 'content/engineering/aeron/aeron-archive/aeron-archive.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 17,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'recording', 'replay', 'replay merge', 'catalog', 'durability', 'checksum'],
    summary: 'Record a live stream to disk and replay it. Watch a late subscriber replay history, catch up with the live stream, and merge into it with no gap.',
    related: ['Aeron Transport', 'Aeron Cluster', 'Aeron Cluster Backup', 'Aeron Archive: Crash Recovery', 'Aeron to Kafka Bridge'],
  },
  {
    title: 'Logical Clocks',
    path: 'content/engineering/aeron/logical-clocks/logical-clocks.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 18,
    level: 'Intermediate',
    tags: ['logical clock', 'lamport clock', 'vector clock', 'happened-before', 'causality', 'concurrency', 'partial order', 'total ordering', 'version vector', 'hybrid logical clock', 'distributed systems', 'aeron'],
    summary: 'Why wall clocks cannot order events across machines, and the counters that can. Draw your own message diagrams with Lamport timestamps and vector clocks on every event, see each event\'s causal past, future and concurrent events, and compare vectors to tell causality from concurrency.',
    related: ['Total Ordering Architectures', 'Aeron Cluster', 'CAP Theorem', 'Aeron Transport'],
  },
  {
    title: 'Total Ordering Architectures',
    path: 'content/engineering/aeron/total-ordering/total-ordering.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 19,
    level: 'Intermediate',
    tags: ['total ordering', 'sequencer', 'replicated state machine', 'hot account', 'atomic broadcast', 'consensus', 'raft', 'determinism', 'single-threaded', 'disruptor', 'ledger', 'row lock contention', 'cqrs', 'binance', 'aeron'],
    summary: 'Send two non-commuting commands to three replicas and watch them diverge until a sequencer puts them in one order. Then atomic broadcast, consensus and ordered queues compared, the hot account problem that row locks cause in a ledger with a throughput explorer, and how Binance replaced it with a single-threaded, Raft-replicated state machine.',
    related: ['Logical Clocks', 'Aeron Cluster', 'Database Locking', 'Aeron Archive', 'Kafka Use Cases', 'False Sharing'],
  },
  {
    title: 'Aeron Cluster',
    path: 'content/engineering/aeron/aeron/aeron.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 20,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'raft', 'consensus', 'replicated state machine', 'leader election', 'snapshot', 'determinism', 'low latency'],
    summary: 'Fault-tolerant services as replicated state machines. Send bids to a three-node cluster, crash nodes, and watch Raft commit by majority and elect a new leader.',
    related: ['Aeron Transport', 'Aeron Archive', 'Aeron Reliability and Flow Control', 'Aeron Cluster Backup', 'Aeron Cluster: Failover in Practice'],
  },
  {
    title: 'Aeron Cluster Backup',
    path: 'content/engineering/aeron/aeron-cluster-backup/aeron-cluster-backup.html',
    category: 'Engineering',
    topic: 'Messaging',
    order: 21,
    level: 'Intermediate',
    tags: ['aeron', 'cluster backup', 'disaster recovery', 'snapshot', 'recording log', 'replication', 'rpo', 'rto', 'cluster'],
    summary: 'Keep a copy of a cluster in another data centre and rebuild from it. Destroy a cluster and restore it, step through the backup state machine, estimate the worst case, then launch, monitor and restore with steps tested on Aeron 1.54.4.',
    related: ['Aeron Cluster', 'Aeron Archive', 'Total Ordering Architectures', 'Aeron Archive: Crash Recovery', 'Aeron Cluster: Failover in Practice'],
  },
  {
    title: 'Inside Aeron: Log Buffers and Loss Recovery',
    path: 'content/engineering/aeron/aeron-internals/aeron-internals.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 22,
    level: 'Advanced',
    tags: ['aeron', 'log buffer', 'flow control', 'retransmit', 'position', 'nak', 'low latency'],
    summary: 'Follow a message from offer to poll through terms, positions, status messages and NAKs. Split a position into term and offset, then drop packets on purpose with runnable Java and prove that nothing is lost.',
    related: ['Aeron Transport', 'Aeron Reliability and Flow Control', 'Aeron Publications: offer and tryClaim', 'Aeron Back Pressure', 'Troubleshooting Aeron'],
  },
  {
    title: 'Aeron Publications: offer and tryClaim',
    path: 'content/engineering/aeron/aeron-publications/aeron-publications.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 23,
    level: 'Advanced',
    tags: ['aeron', 'publication', 'tryclaim', 'fragmentation', 'sbe', 'zero copy', 'low latency'],
    summary: 'Publication or ExclusivePublication, offer or tryClaim, one packet or many fragments. Runnable code that shows each choice, SBE written straight into the log buffer, and the mistakes that block every subscriber.',
    related: ['Inside Aeron: Log Buffers and Loss Recovery', 'Aeron Back Pressure', 'Aeron Channels and Streams', 'Aeron to Kafka Bridge'],
  },
  {
    title: 'Aeron Back Pressure',
    path: 'content/engineering/aeron/aeron-back-pressure/aeron-back-pressure.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 24,
    level: 'Advanced',
    tags: ['aeron', 'back pressure', 'flow control', 'offer', 'error handling', 'slow consumer', 'low latency'],
    summary: 'What every negative result of offer means and what to do about it. A lab that produces all five codes on purpose, one helper that handles them, and policies for a consumer that is too slow.',
    related: ['Inside Aeron: Log Buffers and Loss Recovery', 'Aeron Publications: offer and tryClaim', 'Aeron Reliability and Flow Control', 'Troubleshooting Aeron'],
  },
  {
    title: 'Running the Aeron Media Driver',
    path: 'content/engineering/aeron/aeron-media-driver/aeron-media-driver.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 25,
    level: 'Advanced',
    tags: ['aeron', 'media driver', 'threading mode', 'idle strategy', 'embedded', 'cpu', 'low latency'],
    summary: 'Embedded or standalone driver, threading modes and idle strategies, with the price of each. Includes a standalone driver in Java and a ping-pong lab to compare the options on your own machine.',
    related: ['Aeron Transport', 'Tuning Aeron', 'Troubleshooting Aeron', 'Java Server Benchmarking'],
  },
  {
    title: 'Tuning Aeron',
    path: 'content/engineering/aeron/aeron-tuning/aeron-tuning.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 26,
    level: 'Advanced',
    tags: ['aeron', 'tuning', 'mtu', 'socket buffer', 'cpu pinning', 'bdp', 'dev shm'],
    summary: 'Work out the window that your link needs, then set MTU, term length, socket buffers, /dev/shm and CPU pinning so that they fit together. With a calculator and a Java check of what the machine allows.',
    related: ['Running the Aeron Media Driver', 'Inside Aeron: Log Buffers and Loss Recovery', 'Troubleshooting Aeron', 'Java Server Benchmarking'],
  },
  {
    title: 'Aeron Archive: Crash Recovery',
    path: 'content/engineering/aeron/aeron-archive-recovery/aeron-archive-recovery.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 27,
    level: 'Advanced',
    tags: ['aeron', 'archive', 'replay', 'crash recovery', 'recording', 'durability', 'fsync'],
    summary: 'Kill the publisher and the Archive, then continue the same recording without a gap. When an event is really safe, how to extend a recording, and how to move from replay to live, with runnable Java.',
    related: ['Aeron Archive', 'Aeron to Kafka Bridge', 'Aeron Cluster: Failover in Practice', 'Aeron Cluster Backup'],
  },
  {
    title: 'Aeron Cluster: Failover in Practice',
    path: 'content/engineering/aeron/aeron-cluster-failover/aeron-cluster-failover.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 28,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'raft', 'failover', 'snapshot', 'idempotency', 'high availability'],
    summary: 'Run three cluster members in one JVM, take a snapshot, kill the leader while a client is sending, and check that every total is exact. What the client notices, how long it takes, and why request ids matter.',
    related: ['Aeron Cluster', 'Aeron Cluster Backup', 'Aeron Archive: Crash Recovery', 'Total Ordering Architectures'],
  },
  {
    title: 'Troubleshooting Aeron',
    path: 'content/engineering/aeron/aeron-troubleshooting/aeron-troubleshooting.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 29,
    level: 'Advanced',
    tags: ['aeron', 'monitoring', 'troubleshooting', 'counters', 'loss report', 'error log', 'aeronstat'],
    summary: 'From symptom to cause with AeronStat, counters, the loss report and the error log. A decision tree for the first five minutes, a Java health check, and a sick driver to practise on.',
    related: ['Inside Aeron: Log Buffers and Loss Recovery', 'Aeron Back Pressure', 'Running the Aeron Media Driver', 'Tuning Aeron', 'Aeron Reliability and Flow Control'],
  },
  {
    title: 'Aeron to Kafka Bridge',
    path: 'content/engineering/aeron/aeron-kafka-bridge/aeron-kafka-bridge.html',
    category: 'Engineering',
    topic: 'Advanced Aeron',
    order: 30,
    level: 'Advanced',
    tags: ['aeron', 'kafka', 'exactly once', 'transactional outbox', 'sbe', 'archive', 'crash recovery', 'bridge'],
    summary: 'A complete case study: carry every event from an Aeron hot path to Kafka once and in order. Design diagrams, commented Java, a crash simulator, and a chaos test that kills every process while one million trades flow.',
    related: ['Aeron Archive: Crash Recovery', 'Aeron Publications: offer and tryClaim', 'Kafka Use Cases', 'Aeron Cluster: Failover in Practice', 'Aeron Archive'],
  },
  {
    title: 'Aeron Transport Files',
    path: 'content/engineering/aeron-files/aeron-transport-files/aeron-transport-files.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 31,
    level: 'Intermediate',
    tags: ['aeron', 'media driver', 'cnc.dat', 'shared memory', 'counters', 'log buffer', 'error log'],
    summary: 'What each file in the driver directory holds. Follow one addPublication through cnc.dat, read its header byte by byte, and see how the counters section sets the file size.',
    related: ['Aeron Log Buffers', 'Running the Aeron Media Driver', 'Troubleshooting Aeron'],
  },
  {
    title: 'Aeron Log Buffers',
    path: 'content/engineering/aeron-files/aeron-log-buffers/aeron-log-buffers.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 32,
    level: 'Intermediate',
    tags: ['aeron', 'log buffer', 'position', 'term', 'frame header', 'padding', 'fragmentation'],
    summary: 'Decode two real frames from a hex dump, turn a position into a term id and offset with a calculator, and see how a frame is claimed, written and committed without a lock.',
    related: ['Aeron Transport Files', 'Aeron Network Publications', 'Inside Aeron: Log Buffers and Loss Recovery'],
  },
  {
    title: 'Aeron Network Publications',
    path: 'content/engineering/aeron-files/aeron-network-publications/aeron-network-publications.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 33,
    level: 'Advanced',
    tags: ['aeron', 'publication', 'flow control', 'back-pressure', 'setup', 'status message', 'image'],
    summary: 'How two drivers connect with SETUP and Status Messages, and the six counters a message passes. Drive the counters by hand and find out which one is holding a publisher back.',
    related: ['Aeron Log Buffers', 'Aeron Reliability and Flow Control', 'Aeron Back Pressure'],
  },
  {
    title: 'Aeron Archive Files',
    path: 'content/engineering/aeron-files/aeron-archive-files/aeron-archive-files.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 34,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'recording', 'segment file', 'catalog', 'mark file', 'checksum'],
    summary: 'Segments, the catalog and the mark file. Read a segment file name, find the file that holds any position, and see what the Archive repairs after a crash.',
    related: ['Aeron Archive', 'Aeron Archive Operations', 'Aeron Archive: Crash Recovery'],
  },
  {
    title: 'Aeron Archive Operations',
    path: 'content/engineering/aeron-files/aeron-archive-operations/aeron-archive-operations.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 35,
    level: 'Advanced',
    tags: ['aeron', 'archive', 'purge', 'truncate', 'replay', 'replay merge', 'extend recording'],
    summary: 'Detach, purge, attach and truncate a model recording and meet the real error messages. Then extend a recording, and step through a replay merge in numbers.',
    related: ['Aeron Archive Files', 'Aeron Archive', 'Aeron Archive: Crash Recovery'],
  },
  {
    title: 'Aeron Cluster Files',
    path: 'content/engineering/aeron-files/aeron-cluster-files/aeron-cluster-files.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 36,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'recording.log', 'snapshot', 'recovery', 'leadership term', 'mark file'],
    summary: 'What a cluster node keeps on disk. Follow a real recording.log through a snapshot and a restart, and see why votes must be written down before they are sent.',
    related: ['Aeron Archive Files', 'Aeron Cluster', 'Aeron Cluster Backup'],
  },
  {
    title: 'Aeron Cluster: Consensus Module and Clustered Service',
    path: 'content/engineering/aeron-files/aeron-cluster-consensus/aeron-cluster-consensus.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 37,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'consensus module', 'clustered service', 'commit position', 'quorum', 'snapshot'],
    summary: 'Follow a message from ingress to egress through both agents, work out the commit position from what each member has recorded, and see how every node takes its snapshot at the same point.',
    related: ['Aeron Cluster', 'Aeron Cluster Files', 'Aeron Cluster Elections', 'Total Ordering Architectures'],
  },
  {
    title: 'Aeron Cluster Elections',
    path: 'content/engineering/aeron-files/aeron-cluster-elections/aeron-cluster-elections.html',
    category: 'Engineering',
    topic: 'The Aeron Files',
    order: 38,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'election', 'raft', 'leader election', 'catchup', 'log replication'],
    summary: 'Step through the election states for the winner and for a node that comes back late, and cast votes with the real rules.',
    related: ['Aeron Cluster: Consensus Module and Clustered Service', 'Aeron Cluster: Failover in Practice', 'Aeron Cluster'],
  },
  {
    title: 'Aeron Transport Overview',
    path: 'content/engineering/main-aeron-docs/aeron-transport-overview/aeron-transport-overview.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 39,
    level: 'Beginner',
    tags: ['aeron', 'transport', 'media driver', 'publication', 'subscription', 'ipc', 'udp'],
    summary: 'The whole of Aeron Transport on one page: who writes, who reads, and what the media driver does in between. Follow one reading from a sensor process to a dashboard, over IPC and over UDP.',
  },
  {
    title: 'Your First Aeron Program',
    path: 'content/engineering/main-aeron-docs/aeron-first-program/aeron-first-program.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 40,
    level: 'Beginner',
    tags: ['aeron', 'java', 'ipc', 'offer', 'poll', 'tutorial'],
    summary: 'Write, run and understand a complete Aeron program in 30 lines of Java, then read what each return code means with the real output of our run.',
    related: ['Aeron Transport Overview'],
  },
  {
    title: 'Aeron Media Driver Guide',
    path: 'content/engineering/main-aeron-docs/aeron-media-driver-guide/aeron-media-driver-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 41,
    level: 'Intermediate',
    tags: ['aeron', 'media driver', 'threading mode', 'conductor', 'sender', 'receiver', 'configuration'],
    summary: 'Meet the conductor, sender and receiver, choose a threading mode by the cores you can spare, and set the few options that matter. Includes the real contents of the driver directory.',
    related: ['Aeron Transport Overview', 'Your First Aeron Program'],
  },
  {
    title: 'Aeron Channels, Streams and Sessions',
    path: 'content/engineering/main-aeron-docs/aeron-channels-streams-sessions/aeron-channels-streams-sessions.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 42,
    level: 'Beginner',
    tags: ['aeron', 'channel', 'stream', 'session', 'ordering', 'uri'],
    summary: 'Three numbers decide who hears whom. Match publications to subscriptions in a small lab, and learn exactly where Aeron keeps order and where it does not.',
    related: ['Aeron Transport Overview', 'Your First Aeron Program'],
  },
  {
    title: 'Aeron Publications and Subscriptions',
    path: 'content/engineering/main-aeron-docs/aeron-publications-subscriptions/aeron-publications-subscriptions.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 43,
    level: 'Intermediate',
    tags: ['aeron', 'publication', 'subscription', 'offer', 'tryclaim', 'fragmentation', 'back-pressure', 'controlled poll'],
    summary: 'Choose between shared and exclusive publications, offer and tryClaim, poll and controlledPoll. A calculator shows how a message becomes frames, and four answers to back pressure.',
    related: ['Your First Aeron Program', 'Aeron Channels, Streams and Sessions'],
  },
  {
    title: 'Aeron Log Buffers and Images',
    path: 'content/engineering/main-aeron-docs/aeron-log-buffers-images/aeron-log-buffers-images.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 44,
    level: 'Intermediate',
    tags: ['aeron', 'log buffer', 'term', 'image', 'gap', 'high-water mark', 'dev shm'],
    summary: 'One file, three terms, no garbage. Size a term with a calculator, then deliver packets out of order and watch the receiver rebuild the stream.',
    related: ['Aeron Publications and Subscriptions', 'Aeron Media Driver Guide'],
  },
  {
    title: 'Aeron Position Guide',
    path: 'content/engineering/main-aeron-docs/aeron-position-guide/aeron-position-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 45,
    level: 'Intermediate',
    tags: ['aeron', 'position', 'term id', 'counters', 'pub-pos', 'rcv-pos', 'backlog'],
    summary: 'A position is a byte address in the life of a stream. Compute one by hand, follow it through seven counters, and use the gaps between them to find the slow part.',
    related: ['Aeron Log Buffers and Images', 'Aeron Publications and Subscriptions'],
  },
  {
    title: 'Aeron Multi-Destination-Cast',
    path: 'content/engineering/main-aeron-docs/aeron-multi-destination-cast/aeron-multi-destination-cast.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 46,
    level: 'Intermediate',
    tags: ['aeron', 'mdc', 'multi-destination-cast', 'flow control', 'multicast', 'min', 'tagged'],
    summary: 'One publication, many receivers, no multicast needed. Wire a dynamic MDC channel, then let a slow receiver fall behind and see what max, min and tagged flow control do about it.',
    related: ['Aeron Channels, Streams and Sessions', 'Aeron Position Guide'],
  },
  {
    title: 'Aeron Tooling Guide',
    path: 'content/engineering/main-aeron-docs/aeron-tooling-guide/aeron-tooling-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 47,
    level: 'Intermediate',
    tags: ['aeron', 'aeronstat', 'lossstat', 'backlogstat', 'streamstat', 'monitoring', 'tools'],
    summary: 'Six small programs come with Aeron. Learn which one answers which question, on a driver that we made lose two percent of its packets.',
    related: ['Aeron Position Guide', 'Aeron Log Buffers and Images'],
  },
  {
    title: 'Common Aeron Errors',
    path: 'content/engineering/main-aeron-docs/aeron-common-errors/aeron-common-errors.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 48,
    level: 'Intermediate',
    tags: ['aeron', 'errors', 'timeout', 'troubleshooting', 'driver timeout', 'counters'],
    summary: 'Pick the message you see and get its cause and its cure. Then see how the timeouts depend on each other, and why raising them is rarely the real fix.',
    related: ['Aeron Tooling Guide', 'Aeron Media Driver Guide'],
  },
  {
    title: 'Two Agents over Aeron IPC',
    path: 'content/engineering/main-aeron-docs/aeron-two-agents-ipc/aeron-two-agents-ipc.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 49,
    level: 'Intermediate',
    tags: ['aeron', 'ipc', 'agrona', 'agent', 'duty cycle', 'idle strategy', 'java'],
    summary: 'The shape of nearly every Aeron application: two single-threaded agents and a stream between them. Full code, a clean shutdown, and measured speed with four idle strategies.',
    related: ['Your First Aeron Program', 'Aeron Publications and Subscriptions'],
  },
  {
    title: 'Aeron Learning Resources',
    path: 'content/engineering/main-aeron-docs/aeron-transport-resources/aeron-transport-resources.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 50,
    level: 'Beginner',
    tags: ['aeron', 'learning', 'resources', 'wiki', 'talks'],
    summary: 'Where to go after these pages: official docs, the wiki, the source code and a few talks, with a suggested order for each kind of reader.',
    related: ['Aeron Transport Overview', 'Your First Aeron Program'],
  },
  {
    title: 'The Aeron Event Log and Agent',
    path: 'content/engineering/main-aeron-docs/aeron-event-log/aeron-event-log.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 51,
    level: 'Advanced',
    tags: ['aeron', 'aeron agent', 'event log', 'logging', 'debugging', 'frames'],
    summary: 'Turn on a flight recorder for Transport, Archive and Cluster. Since the agent jar has gone in recent versions, learn both the old way and the new one, and decode a real log line by line.',
    related: ['Aeron Tooling Guide', 'Common Aeron Errors'],
  },
  {
    title: 'Troubleshooting Aeron on Linux',
    path: 'content/engineering/main-aeron-docs/aeron-linux-troubleshooting/aeron-linux-troubleshooting.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 52,
    level: 'Advanced',
    tags: ['aeron', 'linux', 'troubleshooting', 'vmstat', 'pidstat', 'jstack', 'iostat', 'psi'],
    summary: 'A ten-minute routine for a sick Aeron host. Check the process, then CPU, disk, memory and network, with one Linux command for each and the number that should worry you.',
    related: ['Common Aeron Errors', 'Aeron Tooling Guide', 'The Aeron Event Log and Agent'],
  },
  {
    title: 'Aeron Archive Overview',
    path: 'content/engineering/main-aeron-docs/aeron-archive-overview-guide/aeron-archive-overview-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 53,
    level: 'Beginner',
    tags: ['aeron', 'archive', 'recording', 'replay', 'control channel', 'durability'],
    summary: 'Archive is a tape recorder for Aeron streams. Learn its four channels, which side listens on each, and follow one request from connect to replay.',
    related: ['Aeron Transport Overview', 'Aeron Publications and Subscriptions'],
  },
  {
    title: 'Your First Aeron Archive Program',
    path: 'content/engineering/main-aeron-docs/aeron-archive-first-program/aeron-archive-first-program.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 54,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'java', 'recording', 'replay', 'tutorial'],
    summary: 'Record a thousand readings, then replay only the second half. Complete Java steps with the output of our run, and the three waits that beginners forget.',
    related: ['Aeron Archive Overview', 'Your First Aeron Program'],
  },
  {
    title: 'Working with Aeron Recordings',
    path: 'content/engineering/main-aeron-docs/aeron-archive-recordings-guide/aeron-archive-recordings-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 55,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'recording', 'catalog', 'position', 'replay', 'descriptor'],
    summary: 'List recordings, read their start, current and stop positions, and check a replay request before you send it. The lab answers with the real Archive error texts.',
    related: ['Your First Aeron Archive Program', 'Aeron Position Guide'],
  },
  {
    title: 'Aeron Archive Across Hosts',
    path: 'content/engineering/main-aeron-docs/aeron-archive-multi-host/aeron-archive-multi-host.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 56,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'multi-host', 'docker', 'replay', 'control channel', 'async connect'],
    summary: 'Move the client to a second machine. See which four addresses change, connect without blocking, and use a checker to find the wrong one before you deploy.',
    related: ['Working with Aeron Recordings', 'Aeron Archive Overview'],
  },
  {
    title: 'Aeron Archive Replication',
    path: 'content/engineering/main-aeron-docs/aeron-archive-replication-guide/aeron-archive-replication-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 57,
    level: 'Advanced',
    tags: ['aeron', 'archive', 'replication', 'backup', 'failover', 'recording signal'],
    summary: 'Keep a second copy of a recording on another host while it is still being written. Watch the signals in a real run, then fail over a reader without losing or repeating a message.',
    related: ['Aeron Archive Across Hosts', 'Working with Aeron Recordings'],
  },
  {
    title: 'Purging Aeron Recordings',
    path: 'content/engineering/main-aeron-docs/aeron-archive-purging-guide/aeron-archive-purging-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 58,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'purge', 'truncate', 'segment file', 'retention', 'disk'],
    summary: 'Recordings grow until the disk is full. Learn why data leaves in whole segments, compute a valid purge position, and write a small retention job that is safe for running replays.',
    related: ['Working with Aeron Recordings', 'Aeron Log Buffers and Images'],
  },
  {
    title: 'Aeron Archive Tooling',
    path: 'content/engineering/main-aeron-docs/aeron-archive-tooling-guide/aeron-archive-tooling-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 59,
    level: 'Intermediate',
    tags: ['aeron', 'archive', 'archivetool', 'catalog', 'verify', 'checksum', 'operations'],
    summary: 'ArchiveTool reads an archive directory from the outside. Know which commands are safe on a live system, which ones change files, and how to check recordings after a crash.',
    related: ['Purging Aeron Recordings', 'Aeron Tooling Guide'],
  },
  {
    title: 'Aeron Cluster Overview',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-overview-guide/aeron-cluster-overview-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 60,
    level: 'Beginner',
    tags: ['aeron', 'cluster', 'raft', 'replicated state machine', 'fault tolerance', 'consensus'],
    summary: 'Three machines run the same program on the same messages in the same order, so one can die and nothing is lost. Step a booking through the cluster, then stop nodes and see when it halts.',
    related: ['Aeron Transport Overview', 'Aeron Archive Overview', 'Aeron Archive Replication'],
  },
  {
    title: 'Your First Aeron Cluster Program',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-first-program/aeron-cluster-first-program.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 61,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'clustered service', 'java', 'snapshot', 'tutorial'],
    summary: 'Write a seat booking service, run three nodes on one computer, and send requests to it. Complete Java with the output of our run, including what happens after a restart.',
    related: ['Aeron Cluster Overview', 'Your First Aeron Archive Program'],
  },
  {
    title: 'Gateway Design for Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-gateway-design/aeron-cluster-gateway-design.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 62,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'gateway', 'architecture', 'fan-out', 'protocol'],
    summary: 'Put a gateway between your users and the cluster. See what it takes off the cluster, follow a leader change that users never notice, and compute how much work fan-out moves away.',
    related: ['Aeron Cluster Overview', 'Your First Aeron Cluster Program'],
  },
  {
    title: 'Efficient Business Logic in Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-efficient-logic/aeron-cluster-efficient-logic.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 63,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'determinism', 'business logic', 'performance', 'sbe'],
    summary: 'One rule you can never break, and seven habits that keep the single service thread fast. Spot the line that makes nodes disagree, and split a long job into small steps.',
    related: ['Gateway Design for Aeron Cluster', 'Your First Aeron Cluster Program'],
  },
  {
    title: 'Databases and Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-databases/aeron-cluster-databases.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 64,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'database', 'gateway', 'high-water mark', 'recovery'],
    summary: 'The cluster keeps its state in memory, so where does the database fit? Decide who owns the truth, load data at start, and survive a database outage without losing a booking.',
    related: ['Gateway Design for Aeron Cluster', 'Aeron Archive Replication'],
  },
  {
    title: 'Reference Data in Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-reference-data/aeron-cluster-reference-data.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 65,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'reference data', 'snapshot', 'back pressure', 'chunking'],
    summary: 'Halls, prices and opening hours must be inside the cluster before the first booking. Load a big set in chunks that the cluster asks for, store it well, and share it with gateways.',
    related: ['Databases and Aeron Cluster', 'Efficient Business Logic in Aeron Cluster'],
  },
  {
    title: 'Aeron Cluster Timers',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-timers-guide/aeron-cluster-timers-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 66,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'timer', 'determinism', 'correlation id', 'scheduling'],
    summary: 'A timer in a cluster is a message in the log. See why it can be late but never early, survive the cancel race, and use the simulator to find the bug that comes from reusing an id.',
    related: ['Efficient Business Logic in Aeron Cluster', 'Your First Aeron Cluster Program'],
  },
  {
    title: 'Aeron Cluster Clients',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-clients-guide/aeron-cluster-clients-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 67,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'client', 'ingress', 'egress', 'session', 'back pressure'],
    summary: 'A client session has a life of its own. Keep it alive, follow it through a leader change, stay under the session limit, and read streams 101 and 102 to see who is slow.',
    related: ['Gateway Design for Aeron Cluster', 'Your First Aeron Cluster Program'],
  },
  {
    title: 'Aeron Cluster Gateway Patterns',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-gateway-patterns/aeron-cluster-gateway-patterns.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 68,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'gateway', 'active-passive', 'active-active', 'deduplication'],
    summary: 'The cluster survives a dead node, but what about a dead gateway? Let the service pick the active one of a pair, or run both and drop the duplicates. Try both patterns with real failures.',
    related: ['Gateway Design for Aeron Cluster', 'Aeron Cluster Clients'],
  },
  {
    title: 'Aeron Cluster Backup Guide',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-backup-guide/aeron-cluster-backup-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 69,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'backup', 'disaster recovery', 'snapshot', 'operations'],
    summary: 'ClusterBackup copies the log and snapshots of a running cluster to another machine. Set it up, check that it keeps up, and use the copy to rebuild a node that lost its disk.',
    related: ['Aeron Cluster Overview', 'Aeron Archive Replication'],
  },
  {
    title: 'Performance Limits of Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-performance-limits/aeron-cluster-performance-limits.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 70,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'performance', 'little\'s law', 'latency', 'throughput'],
    summary: 'Two numbers decide what a cluster can do: the time your code needs per message and the network round trip. Compute your ceiling, your best latency, and the queue that builds up in between.',
    related: ['Efficient Business Logic in Aeron Cluster', 'Aeron Cluster Overview'],
  },
  {
    title: 'Client Consistency in Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-client-consistency/aeron-cluster-client-consistency.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 71,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'consistency', 'linearizability', 'stale read', 'gateway'],
    summary: 'A gateway that answers from its own copy is fast but may be out of date. Watch a stale read happen, fix it by sending the question through the log, and choose per request.',
    related: ['Aeron Cluster Clients', 'Gateway Design for Aeron Cluster'],
  },
  {
    title: 'On Sharding Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-on-sharding/aeron-cluster-on-sharding.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 72,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'sharding', 'scalability', 'multiple services', 'architecture'],
    summary: 'When one cluster is full, you split the work, and one rule always refuses to be split. Compare four ways to deal with it, and check your numbers before you start.',
    related: ['Performance Limits of Aeron Cluster', 'Efficient Business Logic in Aeron Cluster'],
  },
  {
    title: 'Aeron Cluster Election States',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-election-states/aeron-cluster-election-states.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 73,
    level: 'Advanced',
    tags: ['aeron', 'cluster', 'election', 'raft', 'leader', 'follower', 'state machine'],
    summary: 'The election counter shows a number from 0 to 17. Learn the path a new leader takes, the path of a follower, and what a node is waiting for when the number stops moving.',
    related: ['Aeron Cluster Overview', 'Aeron Cluster Clients'],
  },
  {
    title: 'Understanding Aeron Cluster Counters',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-counters-guide/aeron-cluster-counters-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 74,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'counters', 'aeronstat', 'monitoring', 'streams'],
    summary: 'AeronStat prints over a hundred lines for a cluster node, and five of them tell you if it is healthy. Learn those, the stream numbers, and let the checker judge a set of values.',
    related: ['Aeron Cluster Election States', 'Aeron Tooling Guide'],
  },
  {
    title: 'Operating Aeron Cluster',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-operating-guide/aeron-cluster-operating-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 75,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'clustertool', 'operations', 'snapshot', 'shutdown'],
    summary: 'ClusterTool is the remote control of a cluster. Look at a node, take a snapshot, stop the cluster cleanly, and follow a safe order for a rolling restart.',
    related: ['Understanding Aeron Cluster Counters', 'Aeron Cluster Backup Guide'],
  },
  {
    title: 'Aeron Cluster Errors',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-errors-guide/aeron-cluster-errors-guide.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 76,
    level: 'Intermediate',
    tags: ['aeron', 'cluster', 'errors', 'troubleshooting', 'heartbeat', 'quorum'],
    summary: 'Most cluster messages are symptoms: a node was too slow or could not be reached. Look up the five common warnings, find the cause behind them, and learn which errors end the process.',
    related: ['Aeron Cluster Election States', 'Operating Aeron Cluster'],
  },
  {
    title: 'Aeron Cluster Learning Resources',
    path: 'content/engineering/main-aeron-docs/aeron-cluster-resources/aeron-cluster-resources.html',
    category: 'Engineering',
    topic: 'Main Aeron Docs',
    order: 77,
    level: 'Beginner',
    tags: ['aeron', 'cluster', 'learning', 'raft', 'talks', 'resources'],
    summary: 'Two talks by Martin Thompson, the Raft paper and the source code. What each one gives you, what to know before, and an order that fits your goal.',
    related: ['Aeron Cluster Overview', 'Aeron Learning Resources'],
  },
  {
    title: 'Kubernetes Fundamentals',
    path: 'content/engineering/k8s/k8s-fundamentals/k8s-fundamentals.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 78,
    level: 'Beginner',
    tags: ['kubernetes', 'k8s', 'cluster', 'pod', 'namespace', 'labels', 'kubectl', 'yaml', 'reconciliation'],
    summary: 'Cluster architecture, control plane and nodes, Pods and Namespaces, labels, kubectl, manifests and the reconcile loop. Step one kubectl apply through every component.',
    related: ['Kubernetes Workloads', 'Kubernetes Networking'],
  },
  {
    title: 'Kubernetes Workloads',
    path: 'content/engineering/k8s/k8s-workloads/k8s-workloads.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 79,
    level: 'Beginner',
    tags: ['kubernetes', 'k8s', 'replicaset', 'deployment', 'statefulset', 'daemonset', 'job', 'cronjob', 'rolling update'],
    summary: 'ReplicaSet, Deployment, StatefulSet, DaemonSet, Job and sidecars. Step through a rolling update, break the image on purpose, and roll back.',
    related: ['Kubernetes Fundamentals', 'Kubernetes Scheduling and Scaling'],
  },
  {
    title: 'Kubernetes Networking',
    path: 'content/engineering/k8s/k8s-networking/k8s-networking.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 80,
    level: 'Intermediate',
    tags: ['kubernetes', 'k8s', 'service', 'coredns', 'ingress', 'gateway api', 'cni', 'networkpolicy', 'kube-proxy'],
    summary: 'Pod networking, Services, DNS, Ingress, Gateway API, CNI, NetworkPolicy and kube-proxy. Flip Pod readiness and watch a Service rebuild its endpoints.',
    related: ['Kubernetes Workloads', 'Kubernetes Configuration and Security'],
  },
  {
    title: 'Kubernetes Storage',
    path: 'content/engineering/k8s/k8s-storage/k8s-storage.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 81,
    level: 'Intermediate',
    tags: ['kubernetes', 'k8s', 'volume', 'pv', 'pvc', 'storageclass', 'csi', 'access modes', 'statefulset'],
    summary: 'Volumes, PV and PVC, StorageClass, CSI and access modes. Make a claim and see it bind to a volume or trigger dynamic provisioning.',
    related: ['Kubernetes Workloads', 'Kubernetes Scheduling and Scaling'],
  },
  {
    title: 'Kubernetes Configuration and Security',
    path: 'content/engineering/k8s/k8s-security/k8s-security.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 82,
    level: 'Intermediate',
    tags: ['kubernetes', 'k8s', 'configmap', 'secret', 'rbac', 'serviceaccount', 'securitycontext', 'pod security', 'admission', 'oidc', 'tls'],
    summary: 'ConfigMap and Secret, RBAC, ServiceAccount, SecurityContext, Pod Security Standards, admission and OIDC. Check who may do what.',
    related: ['Kubernetes Networking', 'Kubernetes DevOps and Advanced'],
  },
  {
    title: 'Kubernetes Scheduling and Scaling',
    path: 'content/engineering/k8s/k8s-scheduling-scaling/k8s-scheduling-scaling.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 83,
    level: 'Intermediate',
    tags: ['kubernetes', 'k8s', 'requests', 'limits', 'qos', 'affinity', 'taints', 'probes', 'hpa', 'vpa', 'keda', 'pdb'],
    summary: 'Requests and limits, QoS, affinity, taints, probes, HPA, VPA, KEDA and PDB. See how the scheduler filters and scores nodes.',
    related: ['Kubernetes Workloads', 'Kubernetes Observability'],
  },
  {
    title: 'Kubernetes Observability',
    path: 'content/engineering/k8s/k8s-observability/k8s-observability.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 84,
    level: 'Intermediate',
    tags: ['kubernetes', 'k8s', 'prometheus', 'grafana', 'logging', 'opentelemetry', 'tracing', 'alertmanager', 'sli', 'slo'],
    summary: 'Prometheus, Grafana, logging, OpenTelemetry, tracing, Alertmanager and SLOs. Spend an error budget and see what is left.',
    related: ['Kubernetes Scheduling and Scaling', 'Kubernetes DevOps and Advanced'],
  },
  {
    title: 'Kubernetes DevOps and Advanced',
    path: 'content/engineering/k8s/k8s-devops-advanced/k8s-devops-advanced.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 85,
    level: 'Advanced',
    tags: ['kubernetes', 'k8s', 'helm', 'kustomize', 'argo cd', 'gitops', 'etcd', 'informer', 'crd', 'operator', 'webhook', 'troubleshooting', 'disaster recovery'],
    summary: 'Helm, Kustomize, GitOps, etcd, scheduler internals, informers, CRDs and operators, webhooks, troubleshooting and HA. Watch GitOps catch drift.',
    related: ['Helm Charts', 'Kubernetes Observability', 'Kubernetes Configuration and Security'],
  },
  {
    title: 'Helm Charts',
    path: 'content/engineering/k8s/k8s-helm/k8s-helm.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 86,
    level: 'Intermediate',
    tags: ['helm', 'kubernetes', 'k8s', 'spring boot', 'chart', 'values', 'template', 'release', 'rollback', 'hooks', 'oci', 'actuator', 'docker', 'ci/cd'],
    summary: 'Charts, values, templates, releases, hooks and dependencies, then a step-by-step lab that takes a Spring Boot API from source code to a published chart. Render the chart live, break an upgrade and roll it back.',
    related: ['Kubernetes DevOps and Advanced', 'Kubernetes Workloads', 'Kubernetes Scheduling and Scaling', 'Kubernetes Configuration and Security'],
  },
  {
    title: 'K9s Terminal UI',
    path: 'content/engineering/k8s/k8s-k9s/k8s-k9s.html',
    category: 'Engineering',
    topic: 'Kubernetes',
    order: 87,
    level: 'Beginner',
    tags: ['kubernetes', 'k8s', 'k9s', 'tui', 'kubectl', 'terminal', 'debugging', 'logs'],
    summary: 'Navigate, filter, describe, read logs and delete from a terminal UI. Drive a simulated K9s with commands, filters and key actions.',
    related: ['Kubernetes Fundamentals', 'Kubernetes DevOps and Advanced'],
  },
  {
    title: 'AWS Fundamentals',
    path: 'content/engineering/aws/aws-fundamentals/aws-fundamentals.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 88,
    level: 'Beginner',
    tags: ['aws', 'regions', 'availability zones', 'global infrastructure', 'iam', 'shared responsibility'],
    summary: 'Global infrastructure, Regions, Availability Zones and IAM basics. Fail a zone and see how much capacity survives.',
    related: ['AWS Compute', 'AWS Security'],
  },
  {
    title: 'AWS Compute',
    path: 'content/engineering/aws/aws-compute/aws-compute.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 89,
    level: 'Beginner',
    tags: ['aws', 'ec2', 'auto scaling', 'lambda', 'ecs', 'eks', 'fargate'],
    summary: 'EC2, Auto Scaling, Lambda, ECS and EKS. Move the load and watch target tracking add and remove instances.',
    related: ['AWS Fundamentals', 'AWS Networking'],
  },
  {
    title: 'AWS Networking',
    path: 'content/engineering/aws/aws-networking/aws-networking.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 90,
    level: 'Intermediate',
    tags: ['aws', 'vpc', 'subnet', 'route table', 'nat gateway', 'alb', 'nlb', 'load balancer'],
    summary: 'VPC, subnets, route tables, NAT, ALB and NLB. Change routes and addresses to see when traffic gets through.',
    related: ['AWS Compute', 'AWS Security'],
  },
  {
    title: 'AWS Storage',
    path: 'content/engineering/aws/aws-storage/aws-storage.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 91,
    level: 'Beginner',
    tags: ['aws', 's3', 'ebs', 'efs', 'fsx', 'object storage', 'block storage'],
    summary: 'S3, EBS, EFS and FSx. Describe how data is used and see which service fits.',
    related: ['AWS Compute', 'AWS Databases'],
  },
  {
    title: 'AWS Databases',
    path: 'content/engineering/aws/aws-database/aws-database.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 92,
    level: 'Intermediate',
    tags: ['aws', 'rds', 'aurora', 'dynamodb', 'elasticache', 'database', 'cache'],
    summary: 'RDS, Aurora, DynamoDB and ElastiCache. Match a workload to the right managed database.',
    related: ['AWS Storage', 'AWS Messaging and Streaming', 'Database Types and Use Cases', 'CAP Theorem'],
  },
  {
    title: 'AWS Messaging and Streaming',
    path: 'content/engineering/aws/aws-messaging/aws-messaging.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 93,
    level: 'Intermediate',
    tags: ['aws', 'sqs', 'sns', 'eventbridge', 'msk', 'kinesis', 'fan-out', 'queue'],
    summary: 'SQS, SNS, EventBridge, MSK and Kinesis. Publish to a queue and to a topic and see who gets the message.',
    related: ['AWS Databases', 'AWS Monitoring'],
  },
  {
    title: 'AWS Security',
    path: 'content/engineering/aws/aws-security/aws-security.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 94,
    level: 'Intermediate',
    tags: ['aws', 'iam', 'kms', 'secrets manager', 'waf', 'encryption', 'least privilege'],
    summary: 'IAM, KMS, Secrets Manager and WAF. Attach allow and deny policies and see why an explicit deny wins.',
    related: ['AWS Fundamentals', 'AWS Networking'],
  },
  {
    title: 'AWS Monitoring',
    path: 'content/engineering/aws/aws-monitoring/aws-monitoring.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 95,
    level: 'Intermediate',
    tags: ['aws', 'cloudwatch', 'cloudtrail', 'x-ray', 'alarm', 'observability'],
    summary: 'CloudWatch, CloudTrail and X-Ray. Add data points and see when an M of N alarm fires.',
    related: ['AWS Messaging and Streaming', 'AWS DevOps and IaC'],
  },
  {
    title: 'AWS DevOps and IaC',
    path: 'content/engineering/aws/aws-devops-iac/aws-devops-iac.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 96,
    level: 'Intermediate',
    tags: ['aws', 'terraform', 'cloudformation', 'codepipeline', 'iac', 'drift', 'ci/cd'],
    summary: 'Terraform, CloudFormation and CodePipeline. Edit config, cause drift and read the plan.',
    related: ['AWS Monitoring', 'AWS Advanced Architecture'],
  },
  {
    title: 'AWS Advanced Architecture',
    path: 'content/engineering/aws/aws-advanced-architecture/aws-advanced-architecture.html',
    category: 'Engineering',
    topic: 'AWS',
    order: 97,
    level: 'Advanced',
    tags: ['aws', 'high availability', 'disaster recovery', 'multi-region', 'cost optimization', 'rto', 'rpo'],
    summary: 'HA, disaster recovery, multi-region and cost optimization. Pick a recovery time and see the cheapest strategy.',
    related: ['AWS DevOps and IaC', 'AWS Fundamentals'],
  },
  {
    title: 'Kafka Use Cases',
    path: 'content/engineering/kafka/kafka-use-cases/kafka-use-cases.html',
    category: 'Engineering',
    topic: 'Kafka',
    order: 98,
    level: 'Beginner',
    tags: ['kafka', 'event streaming', 'event-driven', 'cdc', 'stream processing', 'kafka connect', 'debezium', 'logging'],
    summary: 'Step an event through five Kafka use cases: data pipelines, event-driven services, stream processing, centralized logs and change data capture.',
    related: ['Aeron Transport', 'AWS Compute', 'Apache Flink', 'Aeron to Kafka Bridge'],
  },
  {
    title: 'HDFS (Hadoop Distributed File System)',
    path: 'content/engineering/big-data/hdfs/hdfs.html',
    category: 'Engineering',
    topic: 'Big data',
    order: 99,
    level: 'Intermediate',
    tags: ['hdfs', 'hadoop', 'distributed file system', 'replication', 'namenode', 'datanode', 'rack awareness', 'erasure coding', 'high availability', 'big data', 'storage', 'zookeeper', 'quorum'],
    summary: 'Break an eight-node cluster and watch the NameNode notice and re-replicate, with 3 replicas, 2 replicas or RS-3-2 erasure coding. Then the architecture, blocks and why they are 128 MB, the write pipeline and read path, rack-aware placement, fsimage and edit log, the small files problem, NameNode HA with JournalNodes and ZooKeeper, federation, erasure coding, everyday commands and HDFS versus object storage.',
    related: ['Apache Flink', 'Apache Spark', 'Apache Iceberg', 'CAP Theorem', 'AWS Storage', 'Kafka Use Cases'],
  },
  {
    title: 'Apache Flink',
    path: 'content/engineering/big-data/apache-flink/apache-flink.html',
    category: 'Engineering',
    topic: 'Big data',
    order: 100,
    level: 'Intermediate',
    tags: ['flink', 'stream processing', 'watermark', 'exactly-once', 'event time', 'windowing', 'checkpoint', 'stateful processing', 'backpressure', 'rocksdb', 'kafka', 'flink sql', 'savepoint', 'operators', 'stream join', 'timers', 'async i/o', 'triggers', 'big data'],
    summary: 'Step out-of-order events through a watermark and window simulator, then learn the Flink runtime: JobManager, TaskManagers and slots, parallel dataflows and keyBy. Covers the DataStream operators in depth: partitioning and chaining, window assigners, functions, triggers and evictors, window and interval joins, process functions with timers, and async I/O, with two more simulators. Then keyed state and state backends, checkpoint barriers, savepoints, end-to-end exactly-once with a transactional Kafka sink, backpressure, Flink SQL and the usual pitfalls.',
    related: ['Kafka Use Cases', 'HDFS (Hadoop Distributed File System)', 'Apache Spark', 'Logical Clocks', 'Total Ordering Architectures', 'AWS Messaging and Streaming'],
  },
  {
    title: 'Apache Spark',
    path: 'content/engineering/big-data/apache-spark/apache-spark.html',
    category: 'Engineering',
    topic: 'Big data',
    order: 101,
    level: 'Intermediate',
    tags: ['spark', 'distributed computing', 'shuffle', 'dag', 'catalyst', 'adaptive query execution', 'data skew', 'broadcast join', 'sort-merge join', 'partitioning', 'caching', 'structured streaming', 'pyspark', 'big data'],
    summary: 'Run a filter, a groupBy and a join on a four-core cluster and watch stages, shuffle sizes and tasks line up, with key skew and AQE to toggle. Then the driver and executors, lazy evaluation, narrow and wide dependencies, the shuffle and how many partitions to use, Catalyst and whole-stage codegen, join strategies, adaptive query execution and skew, unified memory, caching, lineage and fault tolerance, Structured Streaming, sizing a job and the usual pitfalls.',
    related: ['HDFS (Hadoop Distributed File System)', 'Apache Flink', 'Apache Iceberg', 'Kafka Use Cases'],
  },
  {
    title: 'Apache Iceberg',
    path: 'content/engineering/big-data/apache-iceberg/apache-iceberg.html',
    category: 'Engineering',
    topic: 'Big data',
    order: 102,
    level: 'Intermediate',
    tags: ['iceberg', 'table format', 'data lakehouse', 'snapshot', 'time travel', 'manifest', 'schema evolution', 'hidden partitioning', 'merge-on-read', 'copy-on-write', 'optimistic concurrency', 'compaction', 'object storage', 'big data'],
    summary: 'Append, delete, compact and expire snapshots on a small table and watch the metadata tree change, from the catalog pointer to manifests and data files, then time travel and race two writers. Then why table formats exist, metadata files, manifest lists and manifests, atomic commits and optimistic concurrency, scan planning with partition and column statistics, hidden partitioning and partition evolution, schema evolution by field id, copy-on-write versus merge-on-read with position, equality deletes and deletion vectors, branches and tags, maintenance, catalogs, Spark SQL examples, Iceberg versus Delta Lake and Hudi, and the usual pitfalls.',
    related: ['Apache Spark', 'Apache Flink', 'HDFS (Hadoop Distributed File System)', 'Roaring Bitmap'],
  },
  {
    title: 'Rust Common Concepts',
    path: 'content/engineering/rust/rust-common-concepts/rust-common-concepts.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 103,
    level: 'Beginner',
    tags: ['rust', 'variables', 'mutability', 'shadowing', 'data types', 'functions', 'control flow', 'loops', 'expressions'],
    summary: 'Variables and mutability, constants, shadowing, scalar and compound types, functions, statements versus expressions, if, loop, while and for. Step through shadowing and a labeled loop.',
    related: ['Rust Ownership', 'Rust Structs'],
  },
  {
    title: 'Rust Ownership',
    path: 'content/engineering/rust/rust-ownership/rust-ownership.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 104,
    level: 'Beginner',
    tags: ['rust', 'ownership', 'borrowing', 'references', 'move semantics', 'slices', 'stack and heap', 'borrow checker', 'drop'],
    summary: 'The three ownership rules, moves versus copies, clone, shared and mutable references, the borrowing rules, dangling references and slices. Step a String through a move, a clone and two borrows on the stack and heap.',
    related: ['Rust Common Concepts', 'Rust Structs', 'Rust Smart Pointers', 'Rust Generics, Traits and Lifetimes'],
  },
  {
    title: 'Rust Structs',
    path: 'content/engineering/rust/rust-structs/rust-structs.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 105,
    level: 'Beginner',
    tags: ['rust', 'structs', 'methods', 'impl', 'associated functions', 'tuple structs', 'derive', 'debug'],
    summary: 'Define and instantiate structs, field init shorthand, struct update syntax, tuple and unit-like structs, ownership of fields, derive(Debug), methods with self, &self and &mut self, and associated functions.',
    related: ['Rust Ownership', 'Rust Enums and Pattern Matching', 'Rust Generics, Traits and Lifetimes'],
  },
  {
    title: 'Rust Enums and Pattern Matching',
    path: 'content/engineering/rust/rust-enums-match/rust-enums-match.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 106,
    level: 'Beginner',
    tags: ['rust', 'enums', 'match', 'option', 'pattern matching', 'if let', 'let else', 'exhaustiveness'],
    summary: 'Enums whose variants carry data, Option<T> instead of null, match and its exhaustiveness check, binding values in patterns, the catch-all and _ placeholder, if let and let else.',
    related: ['Rust Structs', 'Rust Patterns and Matching', 'Rust Error Handling'],
  },
  {
    title: 'Rust Packages, Crates and Modules',
    path: 'content/engineering/rust/rust-modules/rust-modules.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 107,
    level: 'Beginner',
    tags: ['rust', 'modules', 'crates', 'packages', 'visibility', 'pub', 'use', 'paths', 'cargo'],
    summary: 'Packages, binary and library crates, the module tree, absolute and relative paths, pub and privacy rules for structs and enums, use and re-exports with pub use, external crates, and splitting modules into files.',
    related: ['Rust Cargo and Crates.io', 'Rust Structs', 'Rust Testing'],
  },
  {
    title: 'Rust Collections',
    path: 'content/engineering/rust/rust-collections/rust-collections.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 108,
    level: 'Beginner',
    tags: ['rust', 'vec', 'string', 'hashmap', 'collections', 'utf-8', 'entry api', 'iteration'],
    summary: 'Vec<T>, String and HashMap<K, V>: creating, reading, updating and iterating them, why a push invalidates references, UTF-8 and why strings cannot be indexed, and the entry API. Watch a Vec grow its capacity.',
    related: ['Rust Ownership', 'Rust Closures and Iterators', 'Rust Error Handling'],
  },
  {
    title: 'Rust Error Handling',
    path: 'content/engineering/rust/rust-error-handling/rust-error-handling.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 109,
    level: 'Beginner',
    tags: ['rust', 'error handling', 'result', 'panic', 'question mark operator', 'unwrap', 'error propagation', 'custom errors'],
    summary: 'Unrecoverable errors with panic! and backtraces, recoverable errors with Result<T, E>, matching on error kinds, unwrap and expect, propagating with ?, From conversions, Box<dyn Error>, and when to panic versus return an error.',
    related: ['Rust Enums and Pattern Matching', 'Rust CLI Project: minigrep', 'Rust Generics, Traits and Lifetimes'],
  },
  {
    title: 'Rust Generics, Traits and Lifetimes',
    path: 'content/engineering/rust/rust-generics-traits-lifetimes/rust-generics-traits-lifetimes.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 110,
    level: 'Intermediate',
    tags: ['rust', 'generics', 'traits', 'lifetimes', 'trait bounds', 'monomorphization', 'impl trait', 'where clause', 'lifetime elision'],
    summary: 'Generic functions, structs, enums and methods, monomorphization, defining and implementing traits, default methods, the orphan rule, trait bounds, impl Trait and where clauses, blanket impls, lifetime annotations, the elision rules and \'static.',
    related: ['Rust Ownership', 'Rust Structs', 'Rust OOP Features', 'Rust Advanced Features'],
  },
  {
    title: 'Rust Testing',
    path: 'content/engineering/rust/rust-testing/rust-testing.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 111,
    level: 'Beginner',
    tags: ['rust', 'testing', 'unit tests', 'integration tests', 'cargo test', 'assert', 'should_panic', 'doc tests'],
    summary: 'Write tests with #[test], assert!, assert_eq! and custom messages, check panics with should_panic, return Result from tests, control cargo test (threads, output, filters, ignored tests), and organize unit tests, integration tests and doc tests.',
    related: ['Rust Packages, Crates and Modules', 'Rust CLI Project: minigrep', 'Rust Cargo and Crates.io'],
  },
  {
    title: 'Rust CLI Project: minigrep',
    path: 'content/engineering/rust/rust-cli-project/rust-cli-project.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 112,
    level: 'Intermediate',
    tags: ['rust', 'cli', 'project', 'std::env', 'file io', 'refactoring', 'tdd', 'environment variables', 'stderr'],
    summary: 'Build minigrep, a small grep: read arguments with std::env::args, read a file, move logic into lib.rs, parse into a Config struct, return Result instead of panicking, drive search with tests first, add case-insensitive search through an environment variable, and print errors to stderr.',
    related: ['Rust Error Handling', 'Rust Testing', 'Rust Closures and Iterators'],
  },
  {
    title: 'Rust Closures and Iterators',
    path: 'content/engineering/rust/rust-closures-iterators/rust-closures-iterators.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 113,
    level: 'Intermediate',
    tags: ['rust', 'closures', 'iterators', 'fn traits', 'fnmut', 'fnonce', 'move', 'lazy evaluation', 'zero-cost abstractions'],
    summary: 'Closures that capture by reference, by mutable reference or by move, the Fn, FnMut and FnOnce traits, the Iterator trait and next, consuming and adapter methods, lazy evaluation, writing your own iterator, improving minigrep, and why iterators compile to the same code as loops.',
    related: ['Rust CLI Project: minigrep', 'Rust Collections', 'Rust Fearless Concurrency', 'Rust Advanced Features'],
  },
  {
    title: 'Rust Cargo and Crates.io',
    path: 'content/engineering/rust/rust-cargo-crates/rust-cargo-crates.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 114,
    level: 'Intermediate',
    tags: ['rust', 'cargo', 'crates.io', 'release profiles', 'documentation', 'workspaces', 'publishing', 'semver'],
    summary: 'Release profiles and opt-level, documentation comments and doc tests, a friendly public API with pub use, publishing to crates.io with metadata, yanking versions, Cargo workspaces with a shared lock file, cargo install, and custom cargo subcommands.',
    related: ['Rust Packages, Crates and Modules', 'Rust Testing'],
  },
  {
    title: 'Rust Smart Pointers',
    path: 'content/engineering/rust/rust-smart-pointers/rust-smart-pointers.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 115,
    level: 'Intermediate',
    tags: ['rust', 'smart pointers', 'box', 'rc', 'refcell', 'weak', 'deref', 'drop', 'interior mutability', 'reference cycles'],
    summary: 'Box<T> for heap data and recursive types, the Deref trait and deref coercion, Drop and std::mem::drop, Rc<T> for shared ownership, RefCell<T> and interior mutability, Rc<RefCell<T>>, reference cycles and leaks, and Weak<T> for trees. Step through Rc and Weak counts.',
    related: ['Rust Ownership', 'Rust Fearless Concurrency', 'Rust Advanced Features'],
  },
  {
    title: 'Rust Fearless Concurrency',
    path: 'content/engineering/rust/rust-concurrency/rust-concurrency.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 116,
    level: 'Intermediate',
    tags: ['rust', 'concurrency', 'threads', 'channels', 'mutex', 'arc', 'send', 'sync', 'data races', 'scoped threads'],
    summary: 'Spawn threads and join them, move data into closures, scoped threads, message passing with mpsc channels, shared state with Mutex<T> and Arc<T>, deadlocks, atomics, and the Send and Sync traits that let the compiler rule out data races.',
    related: ['Rust Smart Pointers', 'Rust Async and Await', 'Rust Ownership', 'Java Memory Model', 'Memory Fence'],
  },
  {
    title: 'Rust Async and Await',
    path: 'content/engineering/rust/rust-async/rust-async.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 117,
    level: 'Advanced',
    tags: ['rust', 'async', 'await', 'futures', 'streams', 'tokio', 'concurrency', 'pin', 'executor'],
    summary: 'Futures, async fn and .await, runtimes and executors, concurrency with join and spawn_task, message passing over async channels, racing futures with select and timeouts, yielding, streams, the Future and Stream traits, Pin and Unpin, and when to use threads versus async.',
    related: ['Rust Fearless Concurrency', 'Rust Closures and Iterators', 'Rust Advanced Features'],
  },
  {
    title: 'Rust OOP Features',
    path: 'content/engineering/rust/rust-oop/rust-oop.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 118,
    level: 'Intermediate',
    tags: ['rust', 'oop', 'trait objects', 'dyn trait', 'dynamic dispatch', 'encapsulation', 'state pattern', 'polymorphism', 'dyn compatibility'],
    summary: 'How Rust covers objects, encapsulation, inheritance and polymorphism, trait objects with Box<dyn Trait>, static versus dynamic dispatch and vtables, dyn compatibility rules, and the state pattern written two ways: with trait objects and with types.',
    related: ['Rust Generics, Traits and Lifetimes', 'Rust Smart Pointers', 'Rust Advanced Features'],
  },
  {
    title: 'Rust Patterns and Matching',
    path: 'content/engineering/rust/rust-patterns/rust-patterns.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 119,
    level: 'Intermediate',
    tags: ['rust', 'patterns', 'match', 'destructuring', 'refutability', 'match guards', 'bindings', 'if let', 'while let'],
    summary: 'Every place patterns appear (match, if let, while let, for, let, parameters), refutable versus irrefutable patterns, and the full syntax: literals, named variables, | and ranges, destructuring structs, enums, tuples and references, ignoring with _ and .., match guards, and @ bindings.',
    related: ['Rust Enums and Pattern Matching', 'Rust Structs', 'Rust Advanced Features'],
  },
  {
    title: 'Rust Advanced Features',
    path: 'content/engineering/rust/rust-advanced/rust-advanced.html',
    category: 'Engineering',
    topic: 'Rust',
    order: 120,
    level: 'Advanced',
    tags: ['rust', 'unsafe', 'raw pointers', 'ffi', 'associated types', 'operator overloading', 'newtype', 'macros', 'function pointers', 'never type'],
    summary: 'Unsafe Rust (raw pointers, unsafe functions, safe abstractions like split_at_mut, extern and FFI, static mut, unsafe traits, Miri), advanced traits (associated types, default type parameters, operator overloading, disambiguation, supertraits, newtype), advanced types (aliases, !, DSTs and Sized), function pointers and returning closures, and declarative and procedural macros.',
    related: ['Rust Smart Pointers', 'Rust Generics, Traits and Lifetimes', 'Rust OOP Features', 'Rust Patterns and Matching'],
  },
  {
    title: 'Java Server Benchmarking',
    path: 'content/engineering/performance/java-server-benchmarking/java-server-benchmarking.html',
    category: 'Engineering',
    topic: 'JVM performance',
    order: 121,
    level: 'Beginner',
    tags: ['benchmark', 'java', 'jfr', 'flame graph', 'wrk2', 'latency', 'p99', 'gc log', 'pidstat', 'rss', 'heap', 'intellij profiler', 'jvm', 'performance'],
    summary: 'A first guide to measuring a Java server. Which tool answers which question, load testing with wrk2, recording with JFR, the GC log, IntelliJ Profiler, and an interactive flame graph next to a flame chart of the same samples.',
    related: ['JVM Diagnostics with jcmd and jmap', 'Instruction-Level Profiling', 'Running the Aeron Media Driver', 'Tuning Aeron'],
  },
  {
    title: 'Instruction-Level Profiling',
    path: 'content/engineering/performance/instruction-level-profiling/instruction-level-profiling.html',
    category: 'Engineering',
    topic: 'JVM performance',
    order: 122,
    level: 'Advanced',
    tags: ['profiling', 'jvm', 'jit', 'performance', 'java', 'c2', 'assembly', 'vectorization', 'pointer chasing', 'branch prediction', 'dependency chain', 'instructive', 'jvmti', 'low latency'],
    summary: 'A stack profiler stops at the hot method. Read six real C2 loops with samples per instruction and find what each one waits for, then simulate a pipeline to see when the chain, the width or one unit sets the pace. Covers how the instructive agent samples, skid, its analysis rules and the command line.',
    related: ['Java Memory Model', 'False Sharing', 'Memory Fence', 'NUMA (Non-Uniform Memory Access)', 'Java Server Benchmarking'],
  },
  {
    title: 'JVM Diagnostics with jcmd and jmap',
    path: 'content/engineering/performance/jvm-diagnostics/jvm-diagnostics.html',
    category: 'Engineering',
    topic: 'JVM performance',
    order: 123,
    level: 'Intermediate',
    tags: ['jcmd', 'jvm', 'memory leak', 'deadlock', 'java', 'jmap', 'jstack', 'jstat', 'heap dump', 'thread dump', 'native memory tracking', 'outofmemoryerror', 'troubleshooting', 'jfr'],
    summary: 'Attach to a running JVM and ask it what is wrong. A simulator with six production incidents (heap leak, deadlock, hot thread, thread leak, Metaspace leak, direct memory and exit 137), how the attach handshake works, the jcmd commands and their jmap and jstack equivalents, histogram diffs and heap dumps, deadlock dumps, Native Memory Tracking, OutOfMemoryError messages, tool pitfalls, Kubernetes and the flags to set before the incident.',
    related: ['Instruction-Level Profiling', 'Java Memory Model', 'Kubernetes Observability', 'Database Locking', 'Java Server Benchmarking'],
  },
  {
    title: 'FIX 4.4 Messages and Tags',
    path: 'content/engineering/trading-systems/fix-protocol-4-4/fix-protocol-4-4.html',
    category: 'Engineering',
    topic: 'Trading systems',
    order: 124,
    level: 'Intermediate',
    tags: ['fix protocol', 'fix 4.4', 'tag value', 'execution report', 'new order single', 'message format', 'session', 'sequence number', 'checksum', 'repeating group', 'market data', 'order management', 'trading', 'quickfix', 'hnx', 'put-through', 'vietnam'],
    summary: 'Read FIX messages like sentences. Decode and check any message in the browser, see the header, body and trailer, the session rules and the life of an order, browse the structure of all 92 message types, and search all 916 tags of FIX 4.4 with their types and values. Includes how the Hanoi Stock Exchange (HNX) uses FIX: its messages, tags, order flows and error codes.',
    related: ['Inside a Securities Trading System: From Order Execution to Settlement and Accounting', 'Network Protocols', 'Total Ordering Architectures'],
  },
  {
    title: 'Inside a Securities Trading System: From Order Execution to Settlement and Accounting',
    path: 'content/engineering/trading-systems/securities-trading-system/securities-trading-system.html',
    category: 'Engineering',
    topic: 'Trading systems',
    order: 125,
    level: 'Intermediate',
    tags: ['trading', 'settlement', 'ledger', 'event-driven', 'order management', 'matching engine', 'order book', 'execution report', 'fix protocol', 'double-entry', 'clearing', 'accounting', 'idempotency', 'transactional outbox', 'saga', 'reconciliation', 'hose', 'vsdc'],
    summary: 'Follow one order for 1,000 shares through a broker: order checks and cash holds, matching, executions, cash and securities ledgers, T+2 settlement and journal entries. Includes the architecture and sequence diagrams, data ownership, and a lab that breaks the ledger in four ways, with Vietnamese market rules and sources.',
    related: ['Database Locking', 'Transaction Isolation Levels', 'Total Ordering Architectures', 'Kafka Use Cases', 'FIX 4.4 Messages and Tags'],
  },
  {
    title: 'Quant Roadmap',
    path: 'content/quant/quant-roadmap/quant-roadmap.html',
    category: 'Quant',
    topic: 'Roadmap',
    order: 2,
    level: 'Beginner',
    tags: ['quant', 'roadmap', 'finance', 'machine learning', 'probability', 'derivatives', 'backtesting', 'career'],
    summary: 'An eight-phase study path into quantitative finance: calculus and linear algebra, probability, derivatives pricing, time series, machine learning, engineering, and research engineering with MLOps, with a project for each phase.',
    related: ['Bayes\' Theorem', 'Gaussian Distribution', 'Linear Regression', 'Overfitting and Regularization', 'Machine Learning Algorithm Groups'],
  },
  {
    title: 'False Sharing',
    path: 'content/engineering/concurrency/false-sharing/false-sharing.html',
    category: 'Engineering',
    topic: 'Concurrency',
    order: 2,
    level: 'Intermediate',
    tags: ['false sharing', 'cache line', 'concurrency', 'performance', 'mesi', 'cache coherence', 'padding', 'low latency'],
    summary: 'Two threads write two different variables and still slow each other down, because they share one 64-byte cache line. Step through the MESI ping-pong, then pad the fields apart.',
    related: ['Memory Fence', 'Java Memory Model', 'Aeron Transport'],
  },
  {
    title: 'Memory Fence',
    path: 'content/engineering/concurrency/memory-fence/memory-fence.html',
    category: 'Engineering',
    topic: 'Concurrency',
    order: 3,
    level: 'Advanced',
    tags: ['memory fence', 'memory ordering', 'concurrency', 'atomics', 'store buffer', 'acquire release', 'memory barrier', 'lock-free'],
    summary: 'CPUs buffer stores and let later loads run first. Drive the store buffering test on two cores, get r0 = r1 = 0, then add a fence and see that outcome disappear. Covers acquire and release too.',
    related: ['False Sharing', 'Java Memory Model', 'Aeron Transport'],
  },
  {
    title: 'Java Memory Model',
    path: 'content/engineering/concurrency/java-memory-model/java-memory-model.html',
    category: 'Engineering',
    topic: 'Concurrency',
    order: 4,
    level: 'Intermediate',
    tags: ['java memory model', 'happens-before', 'volatile', 'synchronized', 'java', 'concurrency', 'data race', 'final field', 'safe publication', 'double-checked locking', 'varhandle', 'jcstress', 'memory ordering'],
    summary: 'What one thread is allowed to see of another thread\'s writes. Run message passing, store buffering, safe publication and stop-flag litmus tests with plain, volatile, release/acquire, final and synchronized fields, see the happens-before edges, then cover safe publication, double-checked locking, VarHandle modes and jcstress.',
    related: ['Memory Fence', 'False Sharing', 'Aeron Transport'],
  },
  {
    title: 'NUMA (Non-Uniform Memory Access)',
    path: 'content/engineering/concurrency/numa/numa.html',
    category: 'Engineering',
    topic: 'Concurrency',
    order: 5,
    level: 'Advanced',
    tags: ['numa', 'memory', 'performance', 'concurrency', 'first touch', 'numactl', 'cpu affinity', 'memory bandwidth', 'multi-socket', 'interleave', 'libnuma', 'low latency'],
    summary: 'Each socket has its own memory, and the other socket\'s memory is slower. Place four threads and sixteen pages on a two-node machine, compare first touch, interleave and bind, then cover distances, numactl, libnuma, affinity, NUMA balancing and how to measure it.',
    related: ['False Sharing', 'Memory Fence', 'Java Memory Model', 'Rust Fearless Concurrency', 'Aeron Transport'],
  },
  {
    title: 'Caching Strategies',
    path: 'content/engineering/caching/caching-strategies/caching-strategies.html',
    category: 'Engineering',
    topic: 'Caching',
    order: 6,
    level: 'Intermediate',
    tags: ['caching', 'cache-aside', 'write-through', 'write-behind', 'read-through', 'refresh-ahead', 'cache invalidation', 'eviction', 'lru', 'cache stampede', 'redis', 'ttl'],
    summary: 'Run cache-aside, read-through, write-through, write-behind, write-around, refresh-ahead, request coalescing and stale-while-revalidate on one key. Count DB queries and stale reads, crash the cache, then compare LRU, LFU and FIFO eviction.',
    related: ['AWS Databases', 'Kafka Use Cases', 'Network Protocols', 'False Sharing', 'Rate Limiter Strategies'],
  },
  {
    title: 'Rate Limiter Strategies',
    path: 'content/engineering/rate-limiting/rate-limiter-strategies/rate-limiter-strategies.html',
    category: 'Engineering',
    topic: 'Rate limiting',
    order: 7,
    level: 'Intermediate',
    tags: ['rate limiting', 'token bucket', 'leaky bucket', 'sliding window', 'fixed window', 'gcra', 'throttling', 'concurrency limit', 'redis', 'http 429', 'retry-after', 'backoff', 'api gateway'],
    summary: 'Run fixed window, sliding log, sliding window counter, token bucket, leaky bucket and GCRA on the same traffic and see who lets a boundary burst through. Then drive a live token bucket, and cover concurrency limits, distributed counters in Redis, 429 and RateLimit headers, and backoff with jitter.',
    related: ['Caching Strategies', 'Network Protocols', 'AWS Security', 'Kubernetes Networking', 'Aeron Reliability and Flow Control'],
  },
  {
    title: 'Database Types and Use Cases',
    path: 'content/engineering/databases/database-types/database-types.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 8,
    level: 'Beginner',
    tags: ['database', 'sql', 'nosql', 'key-value', 'document', 'wide-column', 'graph', 'time-series', 'search', 'vector', 'olap', 'oltp', 'b-tree', 'lsm-tree', 'append-only', 'event store', 'ledger', 'event sourcing', 'polyglot persistence'],
    summary: 'Relational, key-value, document, wide-column, graph, time-series, search, vector, columnar, distributed SQL and append-only stores on one page, with real product names for each. Describe a workload and see which family fits, compare row and column layouts, B-trees and LSM-trees, and match each store to real use cases.',
    related: ['CAP Theorem', 'AWS Databases', 'Caching Strategies', 'Kafka Use Cases', 'Bloom Filter'],
  },
  {
    title: 'CAP Theorem',
    path: 'content/engineering/databases/cap-theorem/cap-theorem.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 9,
    level: 'Intermediate',
    tags: ['cap theorem', 'consistency', 'availability', 'partition tolerance', 'pacelc', 'quorum', 'replication', 'linearizability', 'eventual consistency', 'distributed systems'],
    summary: 'Cut the network between three replicas and watch a CP system refuse requests while an AP system serves stale reads and loses a write to last-write-wins. Then tune N, W and R for quorums, and see the latency side of the trade with PACELC.',
    related: ['Database Types and Use Cases', 'Aeron Cluster', 'AWS Databases', 'Merkle Tree', 'Caching Strategies'],
  },
  {
    title: 'Database Locking',
    path: 'content/engineering/databases/database-locking/database-locking.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 10,
    level: 'Intermediate',
    tags: ['locking', 'concurrency control', 'deadlock', 'pessimistic locking', 'optimistic locking', 'row lock', 'shared lock', 'exclusive lock', 'intention lock', 'two-phase locking', 'mvcc', 'select for update', 'skip locked', 'gap lock', 'lost update', 'advisory lock', 'fencing token', 'postgresql', 'mysql', 'mongodb'],
    summary: 'Step two transactions by hand and watch the lock manager: a lost update, a FOR SHARE upgrade deadlock, FOR UPDATE, optimistic versions, an atomic UPDATE and a transfer deadlock fixed by lock ordering. Then shared, exclusive and intention locks, 2PL, MVCC, SKIP LOCKED, gap locks, DDL lock queues, advisory locks and fencing tokens, with PostgreSQL, MySQL and MongoDB side by side.',
    related: ['Transaction Isolation Levels', 'CAP Theorem', 'Database Types and Use Cases', 'Java Memory Model', 'AWS Databases'],
  },
  {
    title: 'Transaction Isolation Levels',
    path: 'content/engineering/databases/isolation-levels/isolation-levels.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 11,
    level: 'Intermediate',
    tags: ['isolation level', 'transactions', 'snapshot isolation', 'serializable', 'read committed', 'repeatable read', 'read uncommitted', 'mvcc', 'ssi', 'dirty read', 'phantom', 'lost update', 'write skew', 'read concern', 'acid', 'postgresql', 'mysql', 'mongodb'],
    summary: 'Run dirty reads, non-repeatable reads, phantoms, lost updates and write skew against PostgreSQL, MySQL and MongoDB at every level and see what each one really returns, waits on or rejects. Then the SQL-92 levels and their gaps, snapshot timing, SSI, InnoDB consistent versus current reads, MongoDB read concerns and transactions, and how to retry.',
    related: ['Database Locking', 'CAP Theorem', 'Database Types and Use Cases', 'AWS Databases'],
  },
  {
    title: 'Oracle TimesTen',
    path: 'content/engineering/databases/oracle-timesten/oracle-timesten.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 12,
    level: 'Intermediate',
    tags: ['timesten', 'oracle', 'in-memory database', 'low latency', 'database', 'sql', 'caching', 'cache group', 'write-behind', 'durability', 'checkpoint', 'replication', 'high availability', 'xla', 'telecom', 'trading', 'order book', 'sharding', 'k-safety', 'redis'],
    summary: 'An in-memory SQL database that runs inside your process and answers in microseconds. Use cases from prepaid charging to trading, and when not to use it. Commit, crash and recover in a simulator to see what DurableCommits and a twosafe standby protect, then cover direct connections, cache groups over Oracle (read-only, AWT, SWT), active standby pairs, a JDBC example, an order book case study with price-time matching in SQL, how Scaleout sharded the database and what its benchmark really shows, Redis and Oracle In-Memory compared, and what version 26.1 dropped.',
    related: ['Caching Strategies', 'Database Types and Use Cases', 'Transaction Isolation Levels', 'Inside a Securities Trading System: From Order Execution to Settlement and Accounting'],
  },
  {
    title: 'Oracle TxEventQ',
    path: 'content/engineering/databases/oracle-txeventq/oracle-txeventq.html',
    category: 'Engineering',
    topic: 'Databases',
    order: 13,
    level: 'Intermediate',
    tags: ['txeventq', 'oracle', 'message queue', 'event-driven', 'advanced queuing', 'transactional outbox', 'dual write', 'exactly once', 'kafka', 'okafka', 'pub/sub', 'event streaming', 'ordering', 'dead-letter queue', 'pl/sql', 'rac', 'database'],
    summary: 'Message queues inside Oracle Database that commit together with your tables. Break a dual write, an outbox and TxEventQ in a simulator to see which ones lose, invent or repeat a shipment, then trade order against speed with event streams and keys. Covers use cases, retries and the exception queue, retention and replay, PL/SQL and Kafka-client (OKafka) examples, what exactly-once really covers, sizing and monitoring, and when Kafka or classic AQ is the better choice.',
    related: ['Kafka Use Cases', 'Oracle TimesTen', 'Transaction Isolation Levels', 'Inside a Securities Trading System: From Order Execution to Settlement and Accounting'],
  },
  {
    title: 'Expectation, Variance and Covariance',
    path: 'content/quant/expectation-variance/expectation-variance.html',
    category: 'Quant',
    topic: 'Probability and statistics',
    order: 3,
    also: [{ category: 'Mathematics', topic: 'Probability', order: 41 }],
    level: 'Beginner',
    tags: ['expectation', 'variance', 'covariance', 'correlation', 'diversification', 'portfolio risk', 'probability', 'statistics'],
    summary: 'The three numbers behind every risk model. Draw returns for two assets, change their correlation, and watch how covariance decides the risk of a mix.',
    related: ['Standard Deviation and Standard Error', 'Gaussian Distribution', 'Law of Large Numbers and the CLT', 'Mean-Variance Portfolios'],
  },
  {
    title: 'Law of Large Numbers and the CLT',
    path: 'content/quant/law-of-large-numbers-clt/law-of-large-numbers-clt.html',
    category: 'Quant',
    topic: 'Probability and statistics',
    order: 5,
    also: [{ category: 'Mathematics', topic: 'Probability', order: 43 }],
    level: 'Beginner',
    tags: ['law of large numbers', 'central limit theorem', 'sampling', 'standard error', 'probability', 'statistics', 'normal distribution', 'monte carlo'],
    summary: 'Average more and more draws from any distribution. The running mean settles on the true mean, and the spread of many averages turns into a bell curve of width sigma over root n.',
    related: ['Standard Deviation and Standard Error', 'Expectation, Variance and Covariance', 'Gaussian Distribution', 'Hypothesis Tests and p-values', 'Monte Carlo Pricing'],
  },
  {
    title: 'Maximum Likelihood Estimation',
    path: 'content/quant/maximum-likelihood/maximum-likelihood.html',
    category: 'Quant',
    topic: 'Probability and statistics',
    order: 6,
    also: [{ category: 'Mathematics', topic: 'Probability', order: 44 }],
    level: 'Intermediate',
    tags: ['maximum likelihood', 'mle', 'estimation', 'log-likelihood', 'statistics', 'fisher information', 'normal distribution', 'model fitting'],
    summary: 'Guess the mean and volatility behind a set of returns and watch the log-likelihood score your guess. The best guess is the peak, and the curvature at the peak says how sure you can be.',
    related: ['Expectation, Variance and Covariance', 'Gaussian Distribution', 'Hypothesis Tests and p-values', 'ARMA and GARCH'],
  },
  {
    title: 'Hypothesis Tests and p-values',
    path: 'content/quant/hypothesis-testing/hypothesis-testing.html',
    category: 'Quant',
    topic: 'Probability and statistics',
    order: 7,
    also: [{ category: 'Mathematics', topic: 'Probability', order: 45 }],
    level: 'Intermediate',
    tags: ['hypothesis test', 'p-value', 't-test', 'multiple testing', 'statistics', 'significance', 'bonferroni', 'data snooping'],
    summary: 'Test whether a strategy\'s mean return is really above zero with a t-test, then run hundreds of strategies with no edge at all and watch five percent of them pass by luck.',
    related: ['Law of Large Numbers and the CLT', 'Maximum Likelihood Estimation', 'Backtesting Without Look-Ahead', 'Walk-Forward and Purged Cross-Validation'],
  },
  {
    title: 'Returns, Compounding and Time Value',
    path: 'content/quant/returns-compounding/returns-compounding.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 10,
    level: 'Beginner',
    tags: ['returns', 'compounding', 'log returns', 'time value of money', 'discounting', 'present value', 'volatility drag', 'finance'],
    summary: 'Grow one dollar with yearly, monthly and continuous compounding, discount future cash back to today, and see why +50% then -50% leaves you down 25%: the volatility drag on compounded returns.',
    related: ['Exponential Growth', 'Expectation, Variance and Covariance', 'No-Arbitrage and Put-Call Parity', 'Random Walks and Brownian Motion', 'Itô\'s Lemma'],
  },
  {
    title: 'Futures, Forwards and Option Payoffs',
    path: 'content/quant/option-payoffs/option-payoffs.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 11,
    level: 'Beginner',
    tags: ['options', 'futures', 'forwards', 'payoff', 'call', 'put', 'option strategies', 'derivatives'],
    summary: 'Build positions from calls, puts, forwards and stock, and read the payoff at expiry. Load spreads, straddles and covered calls, then edit the legs and watch the breakevens move.',
    related: ['Returns, Compounding and Time Value', 'No-Arbitrage and Put-Call Parity', 'Black-Scholes and the Greeks'],
  },
  {
    title: 'No-Arbitrage and Put-Call Parity',
    path: 'content/quant/put-call-parity/put-call-parity.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 12,
    level: 'Intermediate',
    tags: ['no-arbitrage', 'put-call parity', 'arbitrage', 'replication', 'forward price', 'options', 'derivatives', 'law of one price'],
    summary: 'Two portfolios with the same payoff must cost the same. Misprice a call or a put, and the simulator builds the trade that locks in a riskless profit whatever the stock does.',
    related: ['Futures, Forwards and Option Payoffs', 'Returns, Compounding and Time Value', 'Black-Scholes and the Greeks', 'Binomial Trees'],
  },
  {
    title: 'Random Walks and Brownian Motion',
    path: 'content/quant/brownian-motion/brownian-motion.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 13,
    also: [{ category: 'Mathematics', topic: 'Stochastic processes', order: 47 }],
    level: 'Intermediate',
    tags: ['brownian motion', 'random walk', 'wiener process', 'stochastic process', 'quadratic variation', 'diffusion', 'square root of time', 'gbm'],
    summary: 'Shrink the steps of a coin-flip walk until it becomes Brownian motion. See the spread grow like the square root of time and the sum of squared steps settle on exactly t.',
    related: ['Law of Large Numbers and the CLT', 'Itô\'s Lemma', 'Black-Scholes and the Greeks', 'Monte Carlo Pricing'],
  },
  {
    title: 'Itô\'s Lemma',
    path: 'content/quant/ito-lemma/ito-lemma.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 14,
    also: [{ category: 'Mathematics', topic: 'Stochastic processes', order: 48 }],
    level: 'Advanced',
    tags: ['ito\'s lemma', 'stochastic calculus', 'chain rule', 'brownian motion', 'gbm', 'quadratic variation', 'log price', 'derivatives pricing'],
    summary: 'The chain rule for random paths. Follow a function of a simulated stock price step by step and see that the ordinary first-order term misses a second-order piece that never averages away.',
    related: ['Random Walks and Brownian Motion', 'Black-Scholes and the Greeks', 'Returns, Compounding and Time Value', 'Monte Carlo Pricing'],
  },
  {
    title: 'Black-Scholes and the Greeks',
    path: 'content/quant/black-scholes/black-scholes.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 16,
    level: 'Intermediate',
    tags: ['black-scholes', 'greeks', 'delta', 'gamma', 'vega', 'theta', 'option pricing', 'hedging'],
    summary: 'Price a European call or put with the Black-Scholes formula. Move spot, volatility and time, watch the price curve bend toward the payoff, and read delta, gamma, vega and theta off the chart.',
    related: ['Itô\'s Lemma', 'No-Arbitrage and Put-Call Parity', 'Binomial Trees', 'Monte Carlo Pricing', 'Futures, Forwards and Option Payoffs'],
  },
  {
    title: 'Binomial Trees',
    path: 'content/quant/binomial-tree/binomial-tree.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 17,
    level: 'Intermediate',
    tags: ['binomial tree', 'cox-ross-rubinstein', 'option pricing', 'risk-neutral', 'american option', 'early exercise', 'backward induction', 'derivatives'],
    summary: 'Let the stock move up or down in each step, price the option at the leaves, and roll back with risk-neutral probabilities. See early exercise of an American put and watch the price converge to Black-Scholes.',
    related: ['Black-Scholes and the Greeks', 'No-Arbitrage and Put-Call Parity', 'Monte Carlo Pricing', 'Random Walks and Brownian Motion'],
  },
  {
    title: 'Monte Carlo Pricing',
    path: 'content/quant/monte-carlo-pricing/monte-carlo-pricing.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 18,
    also: [{ category: 'Mathematics', topic: 'Numerical analysis', order: 59 }],
    level: 'Intermediate',
    tags: ['monte carlo', 'simulation', 'option pricing', 'variance reduction', 'antithetic variates', 'asian option', 'standard error', 'risk-neutral'],
    summary: 'Simulate thousands of risk-neutral stock paths, average the discounted payoffs, and watch the estimate close in on Black-Scholes with an error band that shrinks like one over root N. Then price an Asian option that has no simple formula.',
    related: ['Law of Large Numbers and the CLT', 'Black-Scholes and the Greeks', 'Binomial Trees', 'Random Walks and Brownian Motion'],
  },
  {
    title: 'Stationarity and Autocorrelation',
    path: 'content/quant/stationarity-autocorrelation/stationarity-autocorrelation.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 19,
    also: [{ category: 'Mathematics', topic: 'Time series', order: 50 }],
    level: 'Intermediate',
    tags: ['stationarity', 'autocorrelation', 'acf', 'ar(1)', 'unit root', 'mean reversion', 'time series', 'random walk'],
    summary: 'Turn one dial from white noise to a mean-reverting AR(1) to a random walk. Watch the autocorrelation bars, the half-life, and why prices need differencing before most statistics make sense.',
    related: ['Random Walks and Brownian Motion', 'ARMA and GARCH', 'Hypothesis Tests and p-values', 'Backtesting Without Look-Ahead'],
  },
  {
    title: 'ARMA and GARCH',
    path: 'content/quant/arma-garch/arma-garch.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 20,
    also: [{ category: 'Mathematics', topic: 'Time series', order: 51 }],
    level: 'Advanced',
    tags: ['garch', 'arma', 'volatility clustering', 'time series', 'conditional variance', 'fat tails', 'forecasting', 'volatility'],
    summary: 'ARMA models the predictable part of returns, GARCH the predictable part of their size. Tune alpha and beta, watch calm and stormy periods form, and see why squared returns are autocorrelated when returns are not.',
    related: ['Stationarity and Autocorrelation', 'Maximum Likelihood Estimation', 'Value at Risk and Drawdown', 'Black-Scholes and the Greeks'],
  },
  {
    title: 'Mean-Variance Portfolios',
    path: 'content/quant/mean-variance-portfolio/mean-variance-portfolio.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 23,
    level: 'Intermediate',
    tags: ['portfolio optimization', 'markowitz', 'efficient frontier', 'sharpe ratio', 'diversification', 'tangency portfolio', 'capital market line', 'covariance matrix'],
    summary: 'Mix three assets and see every possible portfolio as a point of risk and return. Trace the efficient frontier, find the minimum-variance and maximum-Sharpe portfolios, and watch correlation reshape them.',
    related: ['Expectation, Variance and Covariance', 'CAPM and Factor Models', 'Value at Risk and Drawdown', 'Principal Component Analysis'],
  },
  {
    title: 'CAPM and Factor Models',
    path: 'content/quant/capm-factor-models/capm-factor-models.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 24,
    level: 'Intermediate',
    tags: ['capm', 'beta', 'alpha', 'factor model', 'fama-french', 'regression', 'systematic risk', 'security market line'],
    summary: 'Regress a stock on the market to split its return into beta times the market plus alpha plus noise. See how hard alpha is to detect, then plot assets against the security market line.',
    related: ['Mean-Variance Portfolios', 'Linear Regression', 'Hypothesis Tests and p-values', 'Principal Component Analysis'],
  },
  {
    title: 'Value at Risk and Drawdown',
    path: 'content/quant/value-at-risk-drawdown/value-at-risk-drawdown.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 25,
    level: 'Intermediate',
    tags: ['value at risk', 'expected shortfall', 'drawdown', 'risk management', 'fat tails', 'var backtest', 'tail risk', 'volatility'],
    summary: 'Measure how much a portfolio can lose: one-day Value at Risk, the expected shortfall beyond it, and the worst peak-to-trough drawdown of the equity curve. Switch to fat tails and see the normal model underestimate the damage.',
    related: ['ARMA and GARCH', 'Mean-Variance Portfolios', 'Expectation, Variance and Covariance', 'Backtesting Without Look-Ahead'],
  },
  {
    title: 'Backtesting Without Look-Ahead',
    path: 'content/quant/backtesting/backtesting.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 26,
    level: 'Intermediate',
    tags: ['backtesting', 'look-ahead bias', 'overfitting', 'out-of-sample', 'trading strategy', 'data snooping', 'moving average', 'sharpe ratio'],
    summary: 'Backtest a moving-average strategy on prices with no edge at all. Use today\'s close to trade today\'s return and it looks brilliant. Tune the window on the whole sample and it still looks good, until you check the data you did not tune on.',
    related: ['Hypothesis Tests and p-values', 'Transaction Costs and Slippage', 'Walk-Forward and Purged Cross-Validation', 'Feature Engineering and Leakage'],
  },
  {
    title: 'Transaction Costs and Slippage',
    path: 'content/quant/transaction-costs/transaction-costs.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 27,
    level: 'Intermediate',
    tags: ['transaction costs', 'slippage', 'market impact', 'turnover', 'bid-ask spread', 'execution', 'backtesting', 'capacity'],
    summary: 'Give a strategy a small real edge, then pay the spread and the market impact on every trade. See how trading frequency and size eat the profit, and find the break-even cost where the edge disappears.',
    related: ['Backtesting Without Look-Ahead', 'Value at Risk and Drawdown', 'Futures, Forwards and Option Payoffs'],
  },
  {
    title: 'Gradient Boosting',
    path: 'content/quant/gradient-boosting/gradient-boosting.html',
    category: 'Quant',
    topic: 'Machine learning for markets',
    order: 28,
    also: [{ category: 'AI', topic: 'Classification', order: 14 }],
    level: 'Intermediate',
    tags: ['gradient boosting', 'boosting', 'decision tree', 'ensemble', 'xgboost', 'lightgbm', 'learning rate', 'overfitting'],
    summary: 'Fit small trees one after another, each to the mistakes of the ones before. Step through the rounds, tune the learning rate and depth, and watch validation error find its minimum and then rise again.',
    related: ['Decision Tree', 'Random Forest', 'Gradient Descent', 'Overfitting and Regularization', 'Walk-Forward and Purged Cross-Validation'],
  },
  {
    title: 'Walk-Forward and Purged Cross-Validation',
    path: 'content/quant/walk-forward-purged-cv/walk-forward-purged-cv.html',
    category: 'Quant',
    topic: 'Machine learning for markets',
    order: 29,
    level: 'Intermediate',
    tags: ['cross-validation', 'walk-forward', 'purging', 'embargo', 'leakage', 'time series', 'overfitting', 'backtesting'],
    summary: 'Shuffled K-fold finds an edge in pure noise when labels overlap and features drift. Compare shuffled, blocked, walk-forward, purged and combinatorial splits, and watch the fake skill vanish.',
    related: ['Backtesting Without Look-Ahead', 'Feature Engineering and Leakage', 'Gradient Boosting', 'Hypothesis Tests and p-values', 'Overfitting and Regularization'],
  },
  {
    title: 'Feature Engineering and Leakage',
    path: 'content/quant/feature-engineering-leakage/feature-engineering-leakage.html',
    category: 'Quant',
    topic: 'Machine learning for markets',
    order: 30,
    level: 'Intermediate',
    tags: ['feature engineering', 'leakage', 'look-ahead bias', 'point-in-time', 'stationarity', 'normalization', 'selection bias', 'backtesting'],
    summary: 'Five common leaks turn a random walk into a winning strategy: full-sample z-scores, off-by-one alignment, centered smoothing, selection on all data and mis-dated releases. See each one, then the point-in-time fix.',
    related: ['Walk-Forward and Purged Cross-Validation', 'Backtesting Without Look-Ahead', 'Stationarity and Autocorrelation', 'Gradient Boosting'],
  },
  {
    title: 'Data Structures and Algorithms for Quants',
    path: 'content/quant/data-structures-algorithms/data-structures-algorithms.html',
    category: 'Quant',
    topic: 'Engineering and interviews',
    order: 32,
    also: [{ category: 'Algorithms', topic: 'Applications', order: 73 }],
    level: 'Intermediate',
    tags: ['data structures', 'algorithms', 'order book', 'complexity', 'streaming', 'interview', 'latency', 'hash map'],
    summary: 'Run one order stream through four order book designs and count the work each does. Then the streaming statistics, hash maps, ring buffers and interview patterns that trading code is built on.',
    related: ['Heap', 'Skip List', 'Red-Black Tree', 'Timer Wheel', 'Probability Puzzles'],
  },
  {
    title: 'Probability Puzzles',
    path: 'content/quant/probability-puzzles/probability-puzzles.html',
    category: 'Quant',
    topic: 'Math Dojo',
    order: 33,
    also: [{ category: 'Mathematics', topic: 'Math Dojo', order: 60 }],
    level: 'Intermediate',
    tags: ['probability', 'puzzles', 'interview', 'expectation', 'markov chain', 'monte carlo', 'optimal stopping', 'kelly criterion'],
    summary: 'Ten classic interview puzzles, from HH versus HT to the broken stick and the hat check, each solved with one of five tools and checked by a live Monte Carlo run. Plus Kelly betting and the numbers to know by heart.',
    related: ['Expectation, Variance and Covariance', 'Law of Large Numbers and the CLT', "Bayes' Theorem", 'Monte Carlo Pricing', 'Data Structures and Algorithms for Quants', 'The Birthday Paradox', 'Red Card, Black Card', 'Skill or Luck: The Two-Headed Coin'],
  },
  {
    title: 'Singular Value Decomposition',
    path: 'content/math/singular-value-decomposition/singular-value-decomposition.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 19,
    level: 'Intermediate',
    tags: ['svd', 'linear algebra', 'matrix factorization', 'low-rank approximation', 'singular values', 'pca', 'least squares', 'condition number'],
    summary: 'Every matrix is a rotation, a stretch along the axes, and another rotation. Drag the entries of a 2 by 2 matrix, step through V transpose, Sigma and U, and see the unit circle turn into an ellipse whose axes are the singular values.',
    related: ['Eigenvalues and Eigenvectors', 'Matrix Diagonalization', 'Matrix Rank', 'Principal Component Analysis', 'Linear Regression'],
  },
  {
    title: 'Tensors',
    path: 'content/math/tensors/tensors.html',
    category: 'Mathematics',
    topic: 'Linear algebra',
    order: 20,
    also: [{ category: 'AI', topic: 'Deep learning', order: 30 }],
    level: 'Intermediate',
    tags: ['tensor', 'linear algebra', 'matrix', 'einsum', 'contraction', 'outer product', 'broadcasting', 'strides', 'multilinear', 'change of basis', 'tensor decomposition', 'deep learning', 'numpy'],
    summary: 'From vectors and matrices to blocks of numbers with any number of axes. Slice, sum, reshape and permute a tensor and see the memory behind it, run every matrix product with one einsum rule, and change the basis to see what makes a tensor more than an array.',
    related: ['Matrices', 'Matrix of a Linear Map', 'Change of Basis and Geometric Transformations', 'Singular Value Decomposition', 'Determinants', 'Transformer', 'Backpropagation', 'Outer Product', 'Kronecker Product', 'Hadamard Product'],
  },
  {
    title: 'Markov Chains',
    path: 'content/quant/markov-chains/markov-chains.html',
    category: 'Quant',
    topic: 'Probability and statistics',
    order: 8,
    also: [{ category: 'Mathematics', topic: 'Stochastic processes', order: 46 }],
    level: 'Intermediate',
    tags: ['markov chain', 'transition matrix', 'stationary distribution', 'stochastic process', 'regimes', 'markov property', 'eigenvalues', 'probability'],
    summary: 'A process whose next step depends only on where it is now. Tune a three-regime market chain, watch the state distribution converge to its stationary limit, and read regime durations and mixing speed off the transition matrix.',
    related: ['Eigenvalues and Eigenvectors', 'Matrix Diagonalization', 'Random Walks and Brownian Motion', 'Maximum Likelihood Estimation', 'Bayes\' Theorem'],
  },
  {
    title: 'Ornstein-Uhlenbeck Process',
    path: 'content/quant/ornstein-uhlenbeck/ornstein-uhlenbeck.html',
    category: 'Quant',
    topic: 'Markets and derivatives',
    order: 15,
    also: [{ category: 'Mathematics', topic: 'Stochastic processes', order: 49 }],
    level: 'Advanced',
    tags: ['ornstein-uhlenbeck', 'mean reversion', 'stochastic differential equation', 'half-life', 'vasicek', 'ar(1)', 'stochastic process', 'pairs trading'],
    summary: 'Brownian motion with a spring attached. Tune the pull speed, long-run mean and noise, watch paths fall back to the mean, and connect the half-life, the stationary spread and the AR(1) regression used to estimate it all from data.',
    related: ['Random Walks and Brownian Motion', 'Itô\'s Lemma', 'Stationarity and Autocorrelation', 'ARMA and GARCH', 'Markov Chains'],
  },
  {
    title: 'Cointegration and Pairs Trading',
    path: 'content/quant/cointegration-pairs-trading/cointegration-pairs-trading.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 21,
    also: [{ category: 'Mathematics', topic: 'Time series', order: 52 }],
    level: 'Advanced',
    tags: ['cointegration', 'pairs trading', 'statistical arbitrage', 'engle-granger', 'spread', 'mean reversion', 'unit root', 'hedge ratio'],
    summary: 'Two random walks that never drift apart. Fit the hedge ratio on a formation window, test the spread for a unit root, then trade its z-score out of sample, and see how the result collapses when the cointegration is switched off.',
    related: ['Stationarity and Autocorrelation', 'Ornstein-Uhlenbeck Process', 'Linear Regression', 'Backtesting Without Look-Ahead', 'Transaction Costs and Slippage'],
  },
  {
    title: 'Kalman Filter',
    path: 'content/quant/kalman-filter/kalman-filter.html',
    category: 'Quant',
    topic: 'Time series and portfolios',
    order: 22,
    also: [{ category: 'Mathematics', topic: 'Time series', order: 53 }],
    level: 'Advanced',
    tags: ['kalman filter', 'state space model', 'filtering', 'time series', 'dynamic hedge ratio', 'bayesian updating', 'noise', 'forecasting'],
    summary: 'Track a hidden value from noisy observations by predicting, then correcting by a gain that weighs the two noise levels. Tune process and measurement noise, watch the gain settle, and see why a steady-state Kalman filter is an exponential moving average with a well-chosen weight.',
    related: ['Bayes\' Theorem', 'Gaussian Distribution', 'Cointegration and Pairs Trading', 'Linear Regression', 'Stationarity and Autocorrelation'],
  },
  {
    title: 'The Birthday Paradox',
    path: 'content/math/birthday-paradox/birthday-paradox.html',
    category: 'Mathematics',
    topic: 'Math Dojo',
    order: 61,
    also: [{ category: 'Quant', topic: 'Math Dojo', order: 34 }],
    level: 'Beginner',
    tags: ['probability', 'birthday paradox', 'interview', 'hash collision', 'combinatorics', 'complement rule', 'birthday attack', 'multiple testing'],
    summary: 'Why 23 people are enough for a shared birthday to be more likely than not. Fill a room on a calendar, count pairs instead of people, and turn the answer into the square root rule behind hash collisions, ID lengths and false patterns in trading data.',
    related: ['Probability Puzzles', 'Bloom Filter', 'Hypothesis Tests and p-values', 'Skill or Luck: The Two-Headed Coin', 'Expectation, Variance and Covariance'],
  },
  {
    title: 'Skill or Luck: The Two-Headed Coin',
    path: 'content/math/skill-or-luck/skill-or-luck.html',
    category: 'Mathematics',
    topic: 'Math Dojo',
    order: 62,
    also: [{ category: 'Quant', topic: 'Math Dojo', order: 35 }],
    level: 'Intermediate',
    tags: ['bayes', 'probability', 'interview', 'trading', 'likelihood ratio', 'skill vs luck', 'log-odds', 'beta distribution'],
    summary: 'Ten heads in a row from a jar of 1000 coins: rigged or lucky? Solve it with odds, then use the same update on traders and see why proving a 60% win rate takes 24 years of monthly results.',
    related: ["Bayes' Theorem", 'Hypothesis Tests and p-values', 'Probability Puzzles', 'Quoting Against Informed Traders', "The Winner's Curse"],
  },
  {
    title: "The Winner's Curse",
    path: 'content/math/winners-curse/winners-curse.html',
    category: 'Mathematics',
    topic: 'Math Dojo',
    order: 63,
    also: [{ category: 'Quant', topic: 'Math Dojo', order: 36 }],
    level: 'Intermediate',
    tags: ['conditional expectation', 'bayes', 'interview', 'trading', 'auction', 'adverse selection', "winner's curse", 'limit order'],
    summary: 'Your bid was accepted, and that is bad news. Solve the famous company-bidding problem, simulate auctions where the winner overpays, and find the same trap in your own limit orders.',
    related: ["Bayes' Theorem", 'Expectation, Variance and Covariance', 'Quoting Against Informed Traders', 'Transaction Costs and Slippage'],
  },
  {
    title: 'Quoting Against Informed Traders',
    path: 'content/math/informed-trader/informed-trader.html',
    category: 'Mathematics',
    topic: 'Math Dojo',
    order: 64,
    also: [{ category: 'Quant', topic: 'Math Dojo', order: 37 }],
    level: 'Advanced',
    tags: ['bayes', 'market making', 'trading', 'bid-ask spread', 'adverse selection', 'glosten-milgrom', 'order flow', 'interview'],
    summary: 'Set a bid and an ask when some customers know more than you. Update with Bayes after every order, watch the quotes find the true value, and see why a spread exists even with no costs (Glosten-Milgrom).',
    related: ["Bayes' Theorem", "The Winner's Curse", 'Skill or Luck: The Two-Headed Coin', 'Transaction Costs and Slippage', 'Kalman Filter'],
  },
  {
    title: 'Red Card, Black Card',
    path: 'content/math/red-card-black-card/red-card-black-card.html',
    category: 'Mathematics',
    topic: 'Math Dojo',
    order: 65,
    also: [{ category: 'Quant', topic: 'Math Dojo', order: 38 }],
    level: 'Advanced',
    tags: ['optimal stopping', 'probability', 'interview', 'trading', 'martingale', 'kelly criterion', 'dynamic programming', 'bayes'],
    summary: 'Four questions about one shuffled deck: when to stop, why no strategy beats 50% at saying red, how to multiply your money by 9.08 with certainty, and what a missing card tells you.',
    related: ['Probability Puzzles', 'Dynamic Programming', 'Binomial Trees', 'Markov Chains', "Bayes' Theorem"],
  },
  {
    title: 'Hadamard Product',
    path: 'content/math/hadamard-product/hadamard-product.html',
    category: 'Mathematics',
    topic: 'Vector and matrix products',
    order: 23,
    also: [{ category: 'AI', topic: 'Deep learning', order: 31 }],
    level: 'Beginner',
    tags: ['hadamard product', 'element-wise', 'linear algebra', 'gating', 'mask', 'schur product', 'deep learning', 'numpy'],
    summary: 'Multiply two matrices entry by entry. Compare it with the matrix product cell by cell, open and close a sigmoid gate on a signal, and see why gates, masks and dropout in deep learning are all this one operation.',
    related: ['Matrices', 'Outer Product', 'Kronecker Product', 'LSTM Network', 'Backpropagation'],
  },
  {
    title: 'Cross Product',
    path: 'content/math/cross-product/cross-product.html',
    category: 'Mathematics',
    topic: 'Vector and matrix products',
    order: 21,
    level: 'Beginner',
    tags: ['cross product', 'vectors', 'linear algebra', '3d geometry', 'normal vector', 'right-hand rule', 'torque', 'triple product'],
    summary: 'Two vectors in space give a third one perpendicular to both, as long as the area they span. Turn the scene, change the vectors, and use the result for normals, torque, distances and left-or-right tests.',
    related: ['Determinants', 'Matrices', 'Outer Product', 'Surface Integrals', 'Linear Maps'],
  },
  {
    title: 'Outer Product',
    path: 'content/math/outer-product/outer-product.html',
    category: 'Mathematics',
    topic: 'Vector and matrix products',
    order: 22,
    also: [{ category: 'AI', topic: 'Deep learning', order: 32 }],
    level: 'Intermediate',
    tags: ['outer product', 'rank one', 'linear algebra', 'matrix', 'low-rank approximation', 'attention', 'gradient', 'numpy'],
    summary: 'A column times a row fills a whole matrix of rank one. Edit two vectors, read matrix multiplication as a sum of such pieces, and rebuild a picture from them one layer at a time.',
    related: ['Matrix Rank', 'Matrices', 'Singular Value Decomposition', 'Hadamard Product', 'Kronecker Product', 'Tensors', 'Transformer'],
  },
  {
    title: 'Kronecker Product',
    path: 'content/math/kronecker-product/kronecker-product.html',
    category: 'Mathematics',
    topic: 'Vector and matrix products',
    order: 24,
    level: 'Intermediate',
    tags: ['kronecker product', 'block matrix', 'linear algebra', 'vec trick', 'fractal', 'quantum computing', 'signal processing', 'numpy'],
    summary: 'Replace every entry of one matrix with a scaled copy of another. Click through the blocks, grow fractals from Kronecker powers, and use the vec trick to avoid ever building the large matrix.',
    related: ['Outer Product', 'Hadamard Product', 'Tensors', 'Eigenvalues and Eigenvectors', 'Fourier Transform'],
  },
  {
    title: 'Cross-Correlation',
    path: 'content/math/cross-correlation/cross-correlation.html',
    category: 'Mathematics',
    topic: 'Vector and matrix products',
    order: 25,
    also: [{ category: 'AI', topic: 'Deep learning', order: 36 }],
    level: 'Intermediate',
    tags: ['cross-correlation', 'template matching', 'signals', 'convolution', 'autocorrelation', 'matched filter', 'fft', 'cnn'],
    summary: 'Slide a template along a noisy signal and score the match at every shift. See how it differs from convolution, why raw scores can be fooled by a bright patch, and how the FFT makes it fast.',
    related: ['Fourier Transform', 'Convolution and CNNs', 'Stationarity and Autocorrelation', 'Expectation, Variance and Covariance', 'Hadamard Product'],
  },
];


// ---------- language (English / Vietnamese) ----------
// English is the source text; VI maps an English UI string to its Vietnamese translation.
// Doc pages and their content stay in English. Category, topic and tag names are data, not UI.
const VI = {
  'Cafe Docs · Visual guides': 'Cafe Docs · Hướng dẫn trực quan',
  'Learn it by touching it': 'Học bằng cách chạm vào nó',
  'Interactive explainers for data structures and algorithms. Search by keyword, filter by category or tag, or explore the graph.': 'Các bài giải thích tương tác về cấu trúc dữ liệu và thuật toán. Tìm theo từ khóa, lọc theo danh mục hoặc thẻ, hoặc khám phá sơ đồ.',
  'Search and filters': 'Tìm kiếm và bộ lọc',
  'Search title, topic, tag or any text in the docs…': 'Tìm tiêu đề, chủ đề, thẻ hoặc bất kỳ nội dung nào trong tài liệu…',
  'Search docs': 'Tìm tài liệu',
  'Level': 'Cấp độ', 'Sort': 'Sắp xếp',
  'Learning order': 'Thứ tự học', 'Title': 'Tiêu đề', 'Category': 'Danh mục',
  'Clear filters': 'Xóa bộ lọc', 'Clear': 'Xóa',
  'Matches inside the docs': 'Kết quả trong nội dung tài liệu',
  'Cards': 'Thẻ', 'Graph': 'Sơ đồ', 'Contents': 'Mục lục',
  'No docs match. Try fewer words or clear the filters.': 'Không có tài liệu phù hợp. Hãy thử ít từ hơn hoặc xóa bộ lọc.',
  'Hover to see links · drag a node to pull it · drag the background to pan · scroll to zoom · click a doc to open it': 'Rê chuột để xem liên kết · kéo nút để kéo nó · kéo nền để di chuyển · cuộn để phóng to/thu nhỏ · bấm vào tài liệu để mở',
  'Tags': 'Thẻ', 'Find a tag…': 'Tìm thẻ…', 'Find a tag': 'Tìm thẻ',
  'Category & topic hubs': 'Nút danh mục và chủ đề', 'Shake': 'Lắc', 'Fit': 'Vừa khung',
  'Add a doc by appending an entry to DOCS in index.js.': 'Thêm tài liệu bằng cách bổ sung một mục vào DOCS trong index.js.',
  'All rights reserved. Personal, non-commercial reading only; no copying, redistribution or commercial use. See': 'Bảo lưu mọi quyền. Chỉ được đọc cá nhân, phi thương mại; không sao chép, phân phối lại hay dùng cho mục đích thương mại. Xem',
  'All': 'Tất cả', 'Beginner': 'Cơ bản', 'Intermediate': 'Trung cấp', 'Advanced': 'Nâng cao',
  'Topic:': 'Chủ đề:', 'Filtering by tag:': 'Đang lọc theo thẻ:',
  'Remove topic filter': 'Bỏ bộ lọc chủ đề', 'Remove tag filter': 'Bỏ bộ lọc thẻ',
  'No tag matches.': 'Không có thẻ phù hợp.',
  'In the text': 'Trong nội dung', 'Introduction': 'Mở đầu',
  'top': 'top', 'of': 'trong', 'doc': 'tài liệu', 'docs': 'tài liệu',
  'No doc text matches': 'Không có nội dung nào khớp với',
  'Related:': 'Liên quan:', 'also': 'cũng thuộc', 'Nothing to list': 'Không có gì để liệt kê',
  'Zoom in': 'Phóng to', 'Zoom out': 'Thu nhỏ', 'Filter by category': 'Lọc theo danh mục', 'Graph controls': 'Điều khiển sơ đồ',
  'Full screen': 'Toàn màn hình', 'Exit full screen': 'Thoát toàn màn hình',
  'Full screen (F)': 'Toàn màn hình (F)', 'Exit full screen (Esc)': 'Thoát toàn màn hình (Esc)',
  'Filter by': 'Lọc theo',
};
let LANG = 'en';
try { LANG = localStorage.getItem('lang') === 'vi' ? 'vi' : 'en'; } catch (e) {}
const t = k => (LANG === 'vi' && VI[k]) || k;
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.dataset.en ??= el.innerHTML; el.innerHTML = LANG === 'vi' ? VI[el.dataset.i18n] || el.dataset.en : el.dataset.en; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  [['mapIn', 'Zoom in'], ['mapOut', 'Zoom out']].forEach(([id, k]) => { const b = document.getElementById(id); if (b) b.setAttribute('aria-label', t(k)); });
  const mc = document.querySelector('.mapctl'); if (mc) mc.setAttribute('aria-label', t('Graph controls'));
  const lg = document.getElementById('mapLegend'); if (lg) lg.setAttribute('aria-label', t('Filter by category'));
  document.querySelectorAll('#lang [data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  const full = document.getElementById('mapCard');
  if (full) setFullLabel(full.classList.contains('full'));
}
function setLang(l) {
  LANG = l === 'vi' ? 'vi' : 'en';
  try { localStorage.setItem('lang', LANG); } catch (e) {}
  applyLang();
  render(true);
}

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NS = 'http://www.w3.org/2000/svg';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const state = { tagq: '', q: '', cat: 'All', topic: '', tag: '', level: 'All', sort: 'order' };

// every (category, topic, order) a doc is listed under; the first one is its home category
const placements = d => [{ category: d.category, topic: d.topic, order: d.order }, ...(d.also || [])];
const inCat = (d, c) => placements(d).some(p => p.category === c);
const place = (d, c) => placements(d).find(p => p.category === c) || placements(d)[0];
// categories listed here come first, in this order; any others follow alphabetically
const CAT_ORDER = ['Mathematics', 'Quant', 'AI'];
const catRank = c => { const i = CAT_ORDER.indexOf(c); return i < 0 ? CAT_ORDER.length : i; };
const byCat = (a, b) => catRank(a) - catRank(b) || a.localeCompare(b);
const allCats = () => [...new Set(DOCS.flatMap(d => placements(d).map(p => p.category)))].sort(byCat);
function haystack(d) {
  return norm([d.title, d.summary, ...placements(d).flatMap(p => [p.category, p.topic]), d.level, ...d.tags].join(' '));
}
function passesFilters(d) {
  if (state.cat !== 'All' && !inCat(d, state.cat)) return false;
  if (state.topic && !placements(d).some(p => p.category === state.cat && p.topic === state.topic)) return false;
  if (state.level !== 'All' && d.level !== state.level) return false;
  if (state.tag && !d.tags.includes(state.tag)) return false;
  return true;
}
function matches(d) {
  if (!passesFilters(d)) return false;
  const terms = norm(state.q).split(/\s+/).filter(Boolean);
  const h = haystack(d);
  return terms.every(t => h.includes(t));
}
// reading order inside a category; docs without `order` go last, then by title
const ord = (d, c) => { const o = place(d, c).order; return typeof o === 'number' ? o : 1e6; };
const byOrderIn = c => (a, b) => ord(a, c) - ord(b, c) || a.title.localeCompare(b.title);
const byOrder = byOrderIn(undefined);
// topics follow the first doc they contain
const topicRank = (c, t) => Math.min(...DOCS.filter(d => placements(d).some(p => p.category === c && p.topic === t)).map(d => ord(d, c)));
const byTopic = c => (a, b) => topicRank(c, a) - topicRank(c, b) || a.localeCompare(b);
function visibleDocs() {
  const list = DOCS.filter(matches);
  const by = {
    order: state.cat !== 'All' ? byOrderIn(state.cat) : (a, b) => byCat(a.category, b.category) || byOrder(a, b),
    title: (a, b) => a.title.localeCompare(b.title),
    category: (a, b) => byCat(a.category, b.category) || a.title.localeCompare(b.title),
  };
  return list.sort(by[state.sort]);
}
function highlight(text) {
  const terms = norm(state.q).split(/\s+/).filter(Boolean);
  let out = esc(text);
  if (!terms.length) return out;
  const n = norm(text);
  // ranges are computed on the normalized text; lengths match for these inputs
  const marks = [];
  terms.forEach(t => { let i = n.indexOf(t); while (i >= 0) { marks.push([i, i + t.length]); i = n.indexOf(t, i + t.length); } });
  if (!marks.length || n.length !== text.length) return out;
  marks.sort((a, b) => a[0] - b[0]);
  const merged = [];
  marks.forEach(m => { const l = merged[merged.length - 1]; if (l && m[0] <= l[1]) l[1] = Math.max(l[1], m[1]); else merged.push(m.slice()); });
  let res = '', p = 0;
  merged.forEach(([a, b]) => { res += esc(text.slice(p, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; p = b; });
  return res + esc(text.slice(p));
}

// ---------- URL state ----------
function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  state.q = p.get('q') || '';
  state.cat = p.get('cat') || 'All';
  state.topic = state.cat !== 'All' ? p.get('topic') || '' : '';
  state.tag = p.get('tag') || '';
  state.level = p.get('level') || 'All';
  state.sort = p.get('sort') || 'order';
}
function writeHash() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.cat !== 'All') p.set('cat', state.cat);
  if (state.topic) p.set('topic', state.topic);
  if (state.tag) p.set('tag', state.tag);
  if (state.level !== 'All') p.set('level', state.level);
  if (state.sort !== 'order') p.set('sort', state.sort);
  const h = p.toString();
  history.replaceState(null, '', h ? '#' + h : location.pathname + location.search);
}

// ---------- controls ----------
function renderControls() {
  const cats = ['All', ...allCats()];
  $('#cats').innerHTML = cats.map(c => {
    const n = c === 'All' ? DOCS.length : DOCS.filter(d => inCat(d, c)).length;
    return `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c === 'All' ? t(c) : c)} <span class="n">${n}</span></button>`;
  }).join('');

  const levels = ['All', ...new Set(DOCS.map(d => d.level))];
  $('#level').innerHTML = levels.map(l => `<option value="${esc(l)}" ${state.level === l ? 'selected' : ''}>${esc(t(l))}</option>`).join('');
  $('#sort').value = state.sort;

  renderTags();
}

function renderTags() {
  // only the tags of docs in the selected category (counts are per category too)
  const tagCount = {};
  DOCS.filter(d => state.cat === 'All' || inCat(d, state.cat))
    .forEach(d => d.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  // keep the active tag listed so it can still be toggled off after switching category
  if (state.tag && !(state.tag in tagCount)) tagCount[state.tag] = 0;
  const all = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a] || a.localeCompare(b));
  const q = norm(state.tagq.trim());
  const shown = all.filter(t => !q || norm(t).includes(q));
  $('#tagTotal').textContent = q ? `${shown.length}/${all.length}` : `(${all.length})`;
  $('#clearTag').hidden = !state.tag;
  const at = $('#activeTags');
  at.hidden = !state.tag && !state.topic;
  at.innerHTML = (state.topic
    ? `<span class="lbl">${t('Topic:')}</span><button type="button" class="tag" data-topic-clear aria-pressed="true" aria-label="${t('Remove topic filter')} ${esc(state.topic)}">${esc(state.cat)} › ${esc(state.topic)}<span class="x" aria-hidden="true">×</span></button>`
    : '') + (state.tag
    ? `<span class="lbl">${t('Filtering by tag:')}</span><button type="button" class="tag" data-tag="${esc(state.tag)}" aria-pressed="true" aria-label="${t('Remove tag filter')} ${esc(state.tag)}">#${esc(state.tag)}<span class="x" aria-hidden="true">×</span></button>`
    : '');
  $('#tags').innerHTML = shown.map(t =>
    `<button type="button" class="tag" data-tag="${esc(t)}" aria-pressed="${state.tag === t}">#${esc(t)}<span class="n">${tagCount[t]}</span></button>`).join('')
    || `<span class="tag-none">${t('No tag matches.')}</span>`;
}


// ---------- full-text search (search-index.js, built by build-search.mjs) ----------
// Searches the text of every doc, shows the best sections with the match highlighted, and links
// to the doc with ?hl=<terms>&sec=<heading> so search-highlight.js can jump to that section.
const FT = { p: null, token: 0, timer: 0, max: 30, perDoc: 3, ctx: 90 };
function loadIndex() {
  FT.p ||= new Promise(res => {
    const s = document.createElement('script');
    s.src = 'search-index.js';
    s.onload = () => res(window.SEARCH_INDEX || []);
    s.onerror = () => res([]);
    document.head.appendChild(s);
  }).then(idx => idx.map(e => ({ doc: DOCS.find(d => d.path === e.p), secs: e.s.map(([h, t]) => ({ h, t, l: t.toLowerCase(), hl: h.toLowerCase() })) }))
    .filter(e => e.doc));
  return FT.p;
}
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function markAll(text, re) {
  let out = '', p = 0, m;
  re.lastIndex = 0;
  while ((m = re.exec(text))) {
    if (!m[0]) { re.lastIndex++; continue; }
    out += esc(text.slice(p, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; p = m.index + m[0].length;
  }
  return out + esc(text.slice(p));
}
function snippet(sec, terms, re) {
  // window around the densest spot: start from the first hit of the rarest-looking (longest) term
  let at = -1;
  for (const t of [...terms].sort((a, b) => b.length - a.length)) { at = sec.l.indexOf(t); if (at >= 0) break; }
  if (at < 0) return esc(sec.t.slice(0, FT.ctx * 2));
  let a = Math.max(0, at - FT.ctx), b = Math.min(sec.t.length, at + FT.ctx + 40);
  if (a > 0) { const sp = sec.t.indexOf(' ', a); if (sp >= 0 && sp < at) a = sp + 1; }
  if (b < sec.t.length) { const sp = sec.t.lastIndexOf(' ', b); if (sp > at) b = sp; }
  return (a > 0 ? '… ' : '') + markAll(sec.t.slice(a, b), re) + (b < sec.t.length ? ' …' : '');
}
function searchContent(index, q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length || q.trim().length < 2) return [];
  const re = new RegExp(terms.sort((a, b) => b.length - a.length).map(reEsc).join('|'), 'gi');
  const res = [];
  for (const e of index) {
    if (!passesFilters(e.doc)) continue;
    const meta = norm([e.doc.title, e.doc.summary, ...e.doc.tags].join(' ')).toLowerCase();
    const body = e.secs.map(s => s.hl + ' ' + s.l).join(' ');
    if (!terms.every(t => meta.includes(norm(t)) || body.includes(t))) continue;
    const scored = [];
    for (const s of e.secs) {
      const inText = terms.filter(t => s.l.includes(t)), inHead = terms.filter(t => s.hl.includes(t));
      if (!inText.length && !inHead.length) continue;
      let n = 0;
      for (const t of inText) { let i = s.l.indexOf(t); while (i >= 0 && n < 50) { n++; i = s.l.indexOf(t, i + t.length); } }
      const distinct = new Set([...inText, ...inHead]).size;
      scored.push({ s, score: distinct * 100 + inHead.length * 40 + Math.min(n, 30) });
    }
    if (!scored.length) continue;
    scored.sort((x, y) => y.score - x.score);
    const title = norm(e.doc.title);
    res.push({ e, secs: scored.slice(0, FT.perDoc), score: scored[0].score + scored.slice(1, 3).reduce((a, x) => a + x.score / 4, 0) + (terms.every(t => title.includes(norm(t))) ? 150 : 0) });
  }
  return res.sort((a, b) => b.score - a.score || a.e.doc.title.localeCompare(b.e.doc.title)).map(r => ({ ...r, re, terms }));
}
function hitUrl(d, q, heading) {
  return d.path + '?hl=' + encodeURIComponent(q.trim()) + (heading ? '&sec=' + encodeURIComponent(heading) : '');
}
function renderHits() {
  const box = $('#hits'), q = state.q.trim(), token = ++FT.token;
  if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  loadIndex().then(index => {
    if (token !== FT.token) return;
    const all = searchContent(index, q), shown = all.slice(0, FT.max);
    box.hidden = false;
    if (!shown.length) { box.innerHTML = `<h2 class="hits-h">${t('In the text')}</h2><p class="hits-none">${t('No doc text matches')} “${esc(q)}”.</p>`; return; }
    box.innerHTML = `<h2 class="hits-h">${t('In the text')} <span class="n">${all.length > shown.length ? `${t('top')} ${shown.length} ${t('of')} ${all.length}` : all.length} ${t(all.length === 1 ? 'doc' : 'docs')}</span></h2><ul class="hits">` +
      shown.map(r => `<li class="hit"><a class="hit-title" href="${esc(hitUrl(r.e.doc, q, ''))}">${markAll(r.e.doc.title, r.re)}<span class="hit-cat">${esc(r.e.doc.category)} · ${esc(r.e.doc.topic)}</span></a><ul>` +
        r.secs.map(({ s }) => `<li><a class="hit-sec" href="${esc(hitUrl(r.e.doc, q, s.h))}"><span class="hit-h">${s.h ? markAll(s.h, r.re) : t('Introduction')}</span><span class="hit-ctx">${snippet(s, r.terms, r.re)}</span></a></li>`).join('') +
        '</ul></li>').join('') + '</ul>';
  });
}

// ---------- list ----------
const CARD_TAGS = 3;
function cardTags(d) {
  // show the first few tags (plus the active one) so cards stay compact however many tags exist
  const keep = d.tags.filter((t, i) => i < CARD_TAGS || t === state.tag);
  const rest = d.tags.length - keep.length;
  return keep.map(t => `<button type="button" class="tag sm" data-tag="${esc(t)}" aria-pressed="${state.tag === t}">#${esc(t)}</button>`).join('')
    + (rest > 0 ? `<span class="tag sm more" title="${esc(d.tags.filter(t => !keep.includes(t)).join(', '))}">+${rest}</span>` : '');
}
function renderList() {
  const docs = visibleDocs();
  $('#count').textContent = `${docs.length} ${t('of')} ${DOCS.length} ${t('docs')}`;
  $('#empty').hidden = docs.length > 0;
  $('#list').innerHTML = docs.map(d => {
    const p = place(d, state.cat), others = placements(d).filter(x => x.category !== p.category).map(x => x.category);
    return `
    <li class="doc">
      <a class="doc-link" href="${esc(d.path)}">
        <div class="eyebrow">${highlight(p.category)} · ${highlight(p.topic)}${others.length ? ` <span class="also">· ${t('also')} ${others.map(highlight).join(', ')}</span>` : ''}</div>
        <h3>${highlight(d.title)}</h3>
        <p>${highlight(d.summary)}</p>
      </a>
      <div class="meta">
        <span class="lvl">${esc(d.level)}</span>
        ${cardTags(d)}
      </div>
      ${d.related && d.related.length ? `<div class="rel">${t('Related:')} ${d.related.map(r => {
        const x = DOCS.find(z => z.title === r);
        return x ? `<a href="${esc(x.path)}">${esc(r)}</a>` : esc(r);
      }).join(', ')}</div>` : ''}
    </li>`;
  }).join('');
}

// ---------- contents (grouped index) ----------
function renderToc() {
  const docs = visibleDocs();
  const tree = {};
  docs.forEach(d => placements(d).forEach(p => {
    if (state.cat === 'All' || p.category === state.cat) ((tree[p.category] ||= {})[p.topic] ||= []).push(d);
  }));
  $('#toc').innerHTML = Object.keys(tree).sort(byCat).map(c =>
    `<li><b>${esc(c)}</b><ul>${Object.keys(tree[c]).sort(byTopic(c)).map(t => tree[c][t].sort(byOrderIn(c)) &&
      `<li><span class="topic">${esc(t)}</span><ul>${tree[c][t].map(d =>
        `<li><a href="${esc(d.path)}">${esc(d.title)}</a></li>`).join('')}</ul></li>`).join('')}</ul></li>`).join('')
    || `<li class="na">${t('Nothing to list')}</li>`;
}

// ---------- graph view (Obsidian-style force-directed graph) ----------
// Every doc is a node, every `related` link is an edge, colours follow the home category.
// Optional hubs form a tree: each category links to its topics (sub-categories, e.g.
// Mathematics → Calculus), and each doc links to the topic it is listed under in every category.
const CAT_COLORS = ['#bf4520', '#2e5aa8', '#3d8b5f', '#7a4fb0', '#2a8a8a', '#b8860b', '#b04a7a', '#5a6580'];
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = {
  nodes: [], links: [], byId: new Map(), adj: new Map(), alpha: 0, alphaTarget: 0, raf: 0,
  view: { k: 1, x: 0, y: 0 }, W: 0, H: 0, dpr: 1, sized: false, fitted: false,
  hover: null, live: new Set(), hubs: true, built: '',
};
const catColor = c => CAT_COLORS[allCats().indexOf(c) % CAT_COLORS.length];
const topicId = (c, t) => 't:' + c + '\u0001' + t;
const isHub = n => n.kind !== 'doc';
const hash01 = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return ((h >>> 0) % 10000) / 10000; };

function buildGraph() {
  const key = String(G.hubs);
  if (G.built === key) return;
  G.built = key;
  const old = G.byId, cats = allCats(), titles = new Set(DOCS.map(d => d.title));
  const nodes = [], links = [], byId = new Map(), seen = new Set();
  const add = n => {
    const prev = old.get(n.id);
    const ci = cats.indexOf(n.cat), a = (ci / cats.length) * Math.PI * 2 + hash01(n.id) * 0.9, r = 120 + hash01(n.id + '#') * 140;
    Object.assign(n, prev ? { x: prev.x, y: prev.y } : { x: Math.cos(a) * r, y: Math.sin(a) * r }, { vx: 0, vy: 0, fx: null, fy: null, deg: 0 });
    nodes.push(n); byId.set(n.id, n);
  };
  DOCS.forEach(d => add({ id: 'd:' + d.title, kind: 'doc', label: d.title, doc: d, cat: d.category }));
  const link = (a, b, hub) => {
    const k = a < b ? a + '|' + b : b + '|' + a;
    if (a === b || seen.has(k)) return;
    seen.add(k); links.push({ s: byId.get(a), t: byId.get(b), hub });
  };
  DOCS.forEach(d => (d.related || []).filter(r => titles.has(r)).forEach(r => link('d:' + d.title, 'd:' + r, false)));
  if (G.hubs) {
    cats.forEach(c => add({ id: 'c:' + c, kind: 'cat', label: c, cat: c }));
    DOCS.forEach(d => placements(d).forEach(p => {
      const tid = topicId(p.category, p.topic);
      if (!byId.has(tid)) {
        add({ id: tid, kind: 'topic', label: p.topic, cat: p.category, topic: p.topic });
        link('c:' + p.category, tid, 'cat');
      }
      link('d:' + d.title, tid, 'topic');
    }));
  }
  const adj = new Map(nodes.map(n => [n, new Set()]));
  links.forEach(l => { l.s.deg++; l.t.deg++; adj.get(l.s).add(l.t); adj.get(l.t).add(l.s); });
  nodes.forEach(n => { n.r = n.kind === 'cat' ? 12 : n.kind === 'topic' ? 6.5 : 3.2 + Math.sqrt(n.deg) * 1.25; });
  Object.assign(G, { nodes, links, byId, adj });
}

function tick() {
  const { nodes, links } = G, a = G.alpha;
  // repulsion between every pair (n is small, so O(n^2) is fine)
  for (let i = 0; i < nodes.length; i++) {
    const p = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const q = nodes[j];
      let dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
      if (d2 > 422500) continue;
      if (d2 < 1) { dx = hash01(p.id + q.id) - 0.5; dy = 0.5 - hash01(q.id + p.id); d2 = 1; }
      let s = (p.kind === 'cat' || q.kind === 'cat' ? -360 : p.kind === 'topic' || q.kind === 'topic' ? -260 : -190) * a / d2;
      // collision: keep a gap between dots so their labels have room
      const md = p.r + q.r + 22;
      if (d2 < md * md) s -= (md - Math.sqrt(d2)) / Math.sqrt(d2) * 0.25 * a;
      p.vx += dx * s; p.vy += dy * s; q.vx -= dx * s; q.vy -= dy * s;
    }
  }
  // springs along links; hub links grow with the hub's size so a big category or topic gets a wider ring
  links.forEach(l => {
    const { s, t } = l, big = Math.sqrt(Math.max(s.deg, t.deg));
    const len = l.hub === 'cat' ? 80 + 10 * big : l.hub === 'topic' ? 34 + 7 * big : 58;
    let dx = t.x + t.vx - s.x - s.vx, dy = t.y + t.vy - s.y - s.vy, d = Math.hypot(dx, dy) || 1;
    const k = (d - len) / d * a * (l.hub === 'cat' ? 0.2 : l.hub ? 0.14 : 1 / Math.min(s.deg, t.deg)), b = s.deg / (s.deg + t.deg);
    dx *= k; dy *= k;
    t.vx -= dx * b; t.vy -= dy * b; s.vx += dx * (1 - b); s.vy += dy * (1 - b);
  });
  nodes.forEach(n => {
    n.vx -= n.x * 0.025 * a; n.vy -= n.y * 0.025 * a;  // gentle pull to the centre
    if (n.fx != null) { n.x = n.fx; n.y = n.fy; n.vx = n.vy = 0; return; }
    n.vx *= 0.6; n.vy *= 0.6; n.x += n.vx; n.y += n.vy;
  });
  G.alpha += (G.alphaTarget - G.alpha) * 0.0228;
}

function heat(a = 0.6) {
  G.alpha = Math.max(G.alpha, a);
  if (reduceMotion()) { for (let i = 0; i < 300 && G.alpha > 0.005; i++) tick(); return drawGraph(); }
  if (!G.raf) G.raf = requestAnimationFrame(loop);
}
function loop() {
  G.raf = 0;
  tick(); drawGraph();
  if (G.alpha > 0.005 || G.alphaTarget > 0) G.raf = requestAnimationFrame(loop);
}

function drawGraph() {
  const cv = $('#map');
  if (!cv || !G.sized) return;
  const ctx = cv.getContext('2d'), { k, x, y } = G.view, d = G.dpr;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, G.W, G.H);
  ctx.setTransform(d * k, 0, 0, d * k, d * x, d * y);

  const f = G.hover, near = f ? G.adj.get(f) : null;
  const isLive = n => n.kind === 'cat' ? (state.cat === 'All' || state.cat === n.cat)
    : n.kind === 'topic' ? (state.cat === 'All' || state.cat === n.cat) && (!state.topic || state.topic === n.topic)
    : G.live.has(n.doc.title);
  const filtered = G.live.size !== DOCS.length;
  const lit = n => (!f || n === f || near.has(n)) && isLive(n);

  // edges
  ctx.lineWidth = 1 / Math.sqrt(k);
  G.links.forEach(l => {
    const on = f ? (l.s === f || l.t === f) : true, live = isLive(l.s) && isLive(l.t);
    ctx.strokeStyle = on && f ? catColor(f.cat) : '#4f5d75';
    ctx.globalAlpha = f ? (on ? 0.9 : 0.05) : live ? (l.hub === 'cat' ? 0.45 : l.hub ? 0.18 : 0.32) : 0.05;
    if (l.hub === 'cat' && !(f && on)) ctx.strokeStyle = catColor(l.s.cat);
    ctx.lineWidth = (l.hub === 'cat' ? 2 : 1) / Math.sqrt(k);
    ctx.beginPath(); ctx.moveTo(l.s.x, l.s.y); ctx.lineTo(l.t.x, l.t.y); ctx.stroke();
  });

  // nodes
  G.nodes.forEach(n => {
    ctx.globalAlpha = lit(n) ? 1 : 0.14;
    ctx.fillStyle = catColor(n.cat);
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    if (n.kind === 'cat') { ctx.lineWidth = 2 / k; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    if (n.kind === 'topic') {
      // topic hubs: a white core inside a ring of the category colour, so they read as sub-hubs
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 0.5, 0, Math.PI * 2); ctx.fill();
      if (state.topic === n.topic && state.cat === n.cat) { ctx.lineWidth = 2 / k; ctx.strokeStyle = '#2d3142'; ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 2.5 / k, 0, Math.PI * 2); ctx.stroke(); }
    }
    if (n === f || (filtered && isLive(n) && n.kind === 'doc' && !f)) {
      ctx.lineWidth = 1.5 / k; ctx.strokeStyle = '#2d3142';
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 2.5 / k, 0, Math.PI * 2); ctx.stroke();
    }
  });

  // labels fade in as you zoom; the hovered node, its neighbours and hubs always show
  const zoomA = Math.min(1, Math.max(0, (k - 0.85) / 0.6));
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.lineJoin = 'round';
  // Draw labels by priority (hovered, hubs, neighbours, then busiest docs). A label goes below its
  // dot, or above, right or left of it if that spot is taken, and is skipped only if all four are,
  // so dense clusters stay readable. Past 1.6x zoom labels grow slower than the graph, so the
  // gaps between dots win and every label finds room as you zoom in.
  // topic labels show from a lower zoom than doc labels
  const prio = n => n === f ? 4 : n.kind === 'cat' ? 3 : n.kind === 'topic' ? 2.5 : (f && near.has(n)) ? 2 : 1;
  const order = G.nodes.slice().sort((p, q) => prio(q) - prio(p) || q.deg - p.deg);
  const placed = [];
  const topicA = Math.min(1, Math.max(0.55, (k - 0.4) / 0.5));
  order.forEach(n => {
    let a = n.kind === 'cat' ? 1 : n.kind === 'topic' ? topicA : zoomA;
    if (f) a = n === f || near.has(n) ? 1 : n.kind === 'cat' ? 0.5 : zoomA * 0.12;
    if (!isLive(n)) a *= 0.2;
    if (a < 0.03) return;
    const fs = n.kind === 'cat' ? 13 : n === f ? 12 : n.kind === 'topic' ? 11.5 : 10.5, sz = k <= 1.6 ? fs / k : fs / (1.6 * Math.pow(k / 1.6, 0.65));
    ctx.font = `${n.kind === 'cat' || n === f ? 600 : n.kind === 'topic' ? 600 : 500} ${sz}px Geist, system-ui, sans-serif`;
    const w = ctx.measureText(n.label).width, pad = 2 / k;
    const gap = n.r + 3, spots = [[n.x, n.y + gap], [n.x, n.y - gap - sz], [n.x + gap + w / 2, n.y - sz / 2], [n.x - gap - w / 2, n.y - sz / 2]];
    const boxAt = ([cx, top]) => ({ x0: cx - w / 2 - pad, x1: cx + w / 2 + pad, y0: top - pad, y1: top + sz + pad });
    const free = box => !placed.some(b => b.x0 < box.x1 && box.x0 < b.x1 && b.y0 < box.y1 && box.y0 < b.y1);
    const spot = spots.find(s => free(boxAt(s))) || (prio(n) >= 3 ? spots[0] : null);
    if (!spot) return;
    placed.push(boxAt(spot));
    ctx.globalAlpha = a;
    ctx.lineWidth = 3 / k; ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.strokeText(n.label, spot[0], spot[1]);
    ctx.fillStyle = n.kind === 'topic' ? catColor(n.cat) : '#2d3142';
    ctx.fillText(n.label, spot[0], spot[1]);
  });
  ctx.globalAlpha = 1;
}

function renderMap() {
  buildGraph();
  G.live = new Set(visibleDocs().map(d => d.title));
  const cats = allCats();
  const lg = $('#mapLegend');
  if (lg) lg.innerHTML = cats.map(c =>
    `<button type="button" class="chip legend" data-cat="${esc(c)}" aria-pressed="${state.cat === c}"><span class="sw" style="background:${catColor(c)}"></span>${esc(c)}</button>`).join('');
  if (G.alpha < 0.005 && !G.fitted) {
    // first layout: settle most of it up front so the graph does not explode into view
    G.alpha = 1;
    for (let i = 0; i < (reduceMotion() ? 300 : 160); i++) tick();
  }
  if (G.sized && !G.fitted) fitMap();
  drawGraph();
  if (G.alpha > 0.005) heat(G.alpha);
}

// ---------- graph pan / zoom / drag ----------
function sizeMap() {
  const cv = $('#map'), b = cv.getBoundingClientRect();
  if (!b.width || !b.height) return;
  G.W = b.width; G.H = b.height; G.dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(b.width * G.dpr); cv.height = Math.round(b.height * G.dpr);
  if (!G.sized) { G.sized = true; fitMap(); }
  drawGraph();
}
function fitMap() {
  if (!G.sized || !G.nodes.length) return;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  G.nodes.forEach(n => { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); });
  const k = Math.min(G.W / (x1 - x0 + 120), G.H / (y1 - y0 + 120), 2);
  G.view = { k, x: G.W / 2 - ((x0 + x1) / 2) * k, y: G.H / 2 - ((y0 + y1) / 2) * k };
  G.fitted = true;
  drawGraph();
}
function zoomMap(f, cx = G.W / 2, cy = G.H / 2) {
  const v = G.view, k = Math.min(6, Math.max(0.2, v.k * f)), r = k / v.k;
  v.x = cx - (cx - v.x) * r; v.y = cy - (cy - v.y) * r; v.k = k;
  drawGraph();
}
function nodeAt(sx, sy) {
  const { k, x, y } = G.view, wx = (sx - x) / k, wy = (sy - y) / k;
  let best = null, bd = Infinity;
  G.nodes.forEach(n => { const d = Math.hypot(n.x - wx, n.y - wy); if (d < n.r + 5 / k && d < bd) { bd = d; best = n; } });
  return best;
}
function initMapControls() {
  const cv = $('#map');
  const pt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  new ResizeObserver(sizeMap).observe(cv);
  cv.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = pt(e); zoomMap(Math.exp(-e.deltaY * 0.0015), x, y); }, { passive: false });

  let drag = null;
  cv.addEventListener('pointerdown', e => {
    if (e.button) return;
    const [x, y] = pt(e), n = nodeAt(x, y);
    cv.setPointerCapture(e.pointerId);
    drag = { n, sx: x, sy: y, vx: G.view.x, vy: G.view.y, moved: false };
    if (n) { n.fx = n.x; n.fy = n.y; }
  });
  cv.addEventListener('pointermove', e => {
    const [x, y] = pt(e);
    if (!drag) {
      const n = nodeAt(x, y);
      if (n !== G.hover) { G.hover = n; cv.style.cursor = n ? 'pointer' : ''; cv.title = n ? (n.doc ? n.doc.summary : n.kind === 'topic' ? `${t('Filter by')} ${n.cat} › ${n.topic}` : `${t('Filter by')} ${n.label}`) : ''; drawGraph(); }
      return;
    }
    if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) < 4) return;
    drag.moved = true;
    if (drag.n) {
      // drag a node: it stays pinned under the pointer and pulls its neighbours along
      drag.n.fx = (x - G.view.x) / G.view.k; drag.n.fy = (y - G.view.y) / G.view.k;
      G.hover = drag.n; G.alphaTarget = 0.3; heat(0.3);
    } else {
      cv.classList.add('panning');
      G.view.x = drag.vx + x - drag.sx; G.view.y = drag.vy + y - drag.sy; drawGraph();
    }
  });
  const end = e => {
    if (!drag) return;
    const { n, moved } = drag;
    drag = null; cv.classList.remove('panning');
    if (n) { n.fx = n.fy = null; G.alphaTarget = 0; }
    if (!n || moved || e.type === 'pointercancel') return;
    if (n.kind === 'doc') { if (e.metaKey || e.ctrlKey) window.open(n.doc.path, '_blank'); else location.href = n.doc.path; }
    else if (n.kind === 'topic') {
      const same = state.cat === n.cat && state.topic === n.topic;
      state.cat = n.cat; state.topic = same ? '' : n.topic; render(false);
    } else { state.cat = state.cat === n.cat && !state.topic ? 'All' : n.cat; state.topic = ''; render(false); }
  };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);
  cv.addEventListener('pointerleave', () => { if (!drag && G.hover) { G.hover = null; cv.style.cursor = ''; drawGraph(); } });

  $('#mapIn').addEventListener('click', () => zoomMap(1.25));
  $('#mapOut').addEventListener('click', () => zoomMap(1 / 1.25));
  $('#mapFit').addEventListener('click', fitMap);
  $('#mapHubs').addEventListener('change', e => { G.hubs = e.target.checked; renderMap(); heat(0.8); });
  $('#mapShake').addEventListener('click', () => heat(1));
  $('#mapFull').addEventListener('click', () => setFull(!$('#mapCard').classList.contains('full')));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && $('#mapCard').classList.contains('full')) setFull(false); });
  document.addEventListener('keydown', e => {
    if ($('#viewMap').hidden || e.target.closest('input,select,textarea')) return;
    if (e.key === 'f' || e.key === 'F') setFull(!$('#mapCard').classList.contains('full'));
    else if (e.key === 'Escape' && $('#mapCard').classList.contains('full')) setFull(false);
  });
}
// full screen: the card fills the window (works everywhere) and also asks the browser for real full screen
function setFullLabel(on) {
  const b = $('#mapFull');
  if (!b) return;
  b.textContent = (on ? '⤡ ' : '⤢ ') + t(on ? 'Exit full screen' : 'Full screen');
  b.title = t(on ? 'Exit full screen (Esc)' : 'Full screen (F)');
}
function setFull(on) {
  const card = $('#mapCard'), b = $('#mapFull');
  card.classList.toggle('full', on);
  document.body.classList.toggle('no-scroll', on);
  b.setAttribute('aria-pressed', on);
  setFullLabel(on);
  try {
    if (on && card.requestFullscreen && !document.fullscreenElement) card.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  } catch (_) {}
  requestAnimationFrame(() => { sizeMap(); fitMap(); });
}

// ---------- orchestration ----------
function render(full) {
  writeHash();
  if (full) renderControls();
  else {
    document.querySelectorAll('[data-cat].chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === state.cat));
    renderTags();
  }
  $('#clear').hidden = !(state.q || state.tag || state.topic || state.cat !== 'All' || state.level !== 'All');
  renderList();
  renderToc();
  renderMap();
  clearTimeout(FT.timer);
  FT.timer = setTimeout(renderHits, 120);
}

function setView(v) {
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
  $('#viewList').hidden = v !== 'list';
  $('#viewMap').hidden = v !== 'map';
  if (v !== 'map' && $('#mapCard').classList.contains('full')) setFull(false);
  $('#viewToc').hidden = v !== 'toc';
  sessionStorage.setItem('view', v);
}

function init() {
  applyLang();
  readHash();
  $('#q').value = state.q;
  render(true);
  setView(sessionStorage.getItem('view') || 'list');
  initMapControls();

  $('#lang').addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
  $('#q').addEventListener('input', e => { state.q = e.target.value; render(false); });
  $('#tagq').addEventListener('input', e => { state.tagq = e.target.value; renderTags(); });
  $('#clearTag').addEventListener('click', () => { state.tag = ''; render(false); });
  $('#level').addEventListener('change', e => { state.level = e.target.value; render(false); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(false); });
  $('#clear').addEventListener('click', () => {
    Object.assign(state, { q: '', cat: 'All', topic: '', tag: '', level: 'All' });
    $('#q').value = ''; $('#level').value = 'All'; render(false);
  });
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), t = e.target.closest('button[data-tag]'), v = e.target.closest('[data-view]');
    if (v) return setView(v.dataset.view);
    if (e.target.closest('[data-topic-clear]')) { state.topic = ''; render(false); return; }
    if (c) { state.cat = state.cat === c.dataset.cat && c.tagName !== 'BUTTON' ? 'All' : c.dataset.cat; state.topic = ''; render(false); }
    if (t) { state.tag = state.tag === t.dataset.tag ? '' : t.dataset.tag; render(false); }
  });
  document.addEventListener('keydown', e => {
    const c = e.target.closest && e.target.closest('g[data-cat]');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    if (e.key === '/' && document.activeElement !== $('#q')) { e.preventDefault(); $('#q').focus(); }
    if (e.key === 'Escape' && document.activeElement === $('#q')) { $('#q').value = ''; state.q = ''; render(false); }
  });
  window.addEventListener('hashchange', () => { readHash(); $('#q').value = state.q; render(true); });
}

document.addEventListener('DOMContentLoaded', init);
