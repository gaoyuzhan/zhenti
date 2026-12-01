export type AssistantMathTwoWrongItem = {
  year: number;
  question: number;
};

export type Assistant408WrongItem = {
  year: number;
  question: number;
};

export type AssistantWrongBatch<T> = {
  id: string;
  items: readonly T[];
};

/**
 * ChatGPT-assisted grading can append batches here.
 * Each browser imports a batch at most once, so users can still remove an item
 * from their local wrong-book without old batches re-adding it on every visit.
 *
 * Confirmed errors and explicitly requested priority review items are included. Earlier batches remain intact.
 * The 2011 CS408 choice error numbers are now confirmed by the user.
 */
export const assistantMathTwoWrongBatches: readonly AssistantWrongBatch<AssistantMathTwoWrongItem>[] = [
  {
    id: 'math2-2021-graded-20261001',
    items: [
      { year: 2021, question: 3 },
      { year: 2021, question: 6 },
      { year: 2021, question: 13 },
      { year: 2021, question: 16 },
      { year: 2021, question: 18 },
      { year: 2021, question: 19 },
      { year: 2021, question: 20 },
    ],
  },
  {
    id: 'math2-2011-reviewed-20261005',
    items: [
      { year: 2011, question: 22 },
    ],
  },
  {
    id: 'math2-2012-reviewed-20261008',
    items: [
      { year: 2012, question: 2 },
      { year: 2012, question: 3 },
      { year: 2012, question: 12 },
      { year: 2012, question: 13 },
      { year: 2012, question: 14 },
      { year: 2012, question: 18 },
      { year: 2012, question: 19 },
      { year: 2012, question: 20 },
      { year: 2012, question: 21 },
      { year: 2012, question: 22 },
    ],
  },
  {
    id: 'math2-practice-errors-20261008-a',
    items: [
      { year: 2005, question: 14 }, // 伴随矩阵交换行后的符号和列变换
      { year: 2014, question: 4 },  // 参数曲线曲率半径
    ],
  },
  {
    id: 'math2-2015-reviewed-20261009-a',
    items: [
      { year: 2015, question: 18 }, // Cartesian bounds and symmetry correct; trig substitution coefficient 4 instead of 8, wrong final result
    ],
  },
  {
    id: 'math2-2015-reviewed-20261009-b',
    items: [
      { year: 2015, question: 19 }, // Correct derivative; omitted sign checks for at least two zeros and rigorous upper bound
      { year: 2015, question: 21 }, // Correct tangent intercept; missing MVT plus f''>0 inequality to finish proof
      { year: 2015, question: 22 }, // Correct factorization (I-A)X(I-A^2)=I; final inverse matrix calculation wrong
      { year: 2015, question: 23 }, // det(A) sign inverted; a,b and eigenvectors consequently wrong
    ],
  },

  {
    id: 'math2-2021-full-review-20261014',
    items: [
      { year: 2021, question: 1 },
      { year: 2021, question: 4 },
      { year: 2021, question: 9 },
      { year: 2021, question: 11 },
      { year: 2021, question: 14 },
      { year: 2021, question: 15 },
      { year: 2021, question: 16 },
      { year: 2021, question: 18 },
      { year: 2021, question: 19 },
      { year: 2021, question: 20 },
      { year: 2021, question: 21 },
    ],
  },
  {
    id: 'math2-2011-full-review-20261014',
    items: [
      { year: 2011, question: 3 },
      { year: 2011, question: 6 },
      { year: 2011, question: 9 },
      { year: 2011, question: 13 },
      { year: 2011, question: 16 },
      { year: 2011, question: 18 },
      { year: 2011, question: 19 },
      { year: 2011, question: 20 },
    ],
  },
  {
    id: 'math2-2015-full-review-20261014',
    items: [
      { year: 2015, question: 2 },
      { year: 2015, question: 3 },
      { year: 2015, question: 12 },
      { year: 2015, question: 14 },
      { year: 2015, question: 18 },
      { year: 2015, question: 19 },
      { year: 2015, question: 20 },
      { year: 2015, question: 21 },
      { year: 2015, question: 22 },
      { year: 2015, question: 23 },
    ],
  },
  {
    id: 'math2-2013-full-review-20261014',
    items: [
      { year: 2013, question: 3 },
      { year: 2013, question: 10 },
      { year: 2013, question: 13 },
      { year: 2013, question: 14 },
      { year: 2013, question: 18 },
      { year: 2013, question: 19 },
      { year: 2013, question: 20 },
      { year: 2013, question: 21 },
      { year: 2013, question: 22 },
    ],
  },
  {
    id: 'math2-2012-full-review-20261014',
    items: [
      { year: 2012, question: 3 },
      { year: 2012, question: 12 },
      { year: 2012, question: 13 },
      { year: 2012, question: 14 },
      { year: 2012, question: 18 },
      { year: 2012, question: 19 },
      { year: 2012, question: 20 },
      { year: 2012, question: 21 },
      { year: 2012, question: 22 },
    ],
  },
  {
    id: 'math2-full-review-20261129',
    // 125 confirmed wrong/partially wrong questions; 2019 Q22 and Q23 are priority review, exact lost marks pending.
    items: [
      { year: 2011, question: 3 }, { year: 2011, question: 6 }, { year: 2011, question: 9 }, { year: 2011, question: 13 }, { year: 2011, question: 16 }, { year: 2011, question: 18 }, { year: 2011, question: 19 }, { year: 2011, question: 20 },
      { year: 2012, question: 3 }, { year: 2012, question: 12 }, { year: 2012, question: 13 }, { year: 2012, question: 14 }, { year: 2012, question: 18 }, { year: 2012, question: 19 }, { year: 2012, question: 20 }, { year: 2012, question: 21 }, { year: 2012, question: 22 },
      { year: 2013, question: 3 }, { year: 2013, question: 10 }, { year: 2013, question: 13 }, { year: 2013, question: 14 }, { year: 2013, question: 18 }, { year: 2013, question: 19 }, { year: 2013, question: 20 }, { year: 2013, question: 21 }, { year: 2013, question: 22 }, { year: 2013, question: 23 },
      { year: 2014, question: 7 }, { year: 2014, question: 8 }, { year: 2014, question: 10 }, { year: 2014, question: 12 }, { year: 2014, question: 13 }, { year: 2014, question: 14 }, { year: 2014, question: 16 }, { year: 2014, question: 17 }, { year: 2014, question: 18 }, { year: 2014, question: 20 }, { year: 2014, question: 21 },
      { year: 2015, question: 2 }, { year: 2015, question: 3 }, { year: 2015, question: 12 }, { year: 2015, question: 14 }, { year: 2015, question: 18 }, { year: 2015, question: 19 }, { year: 2015, question: 21 }, { year: 2015, question: 22 }, { year: 2015, question: 23 },
      { year: 2016, question: 3 }, { year: 2016, question: 5 }, { year: 2016, question: 9 }, { year: 2016, question: 11 }, { year: 2016, question: 13 }, { year: 2016, question: 16 }, { year: 2016, question: 18 }, { year: 2016, question: 19 }, { year: 2016, question: 21 }, { year: 2016, question: 23 },
      { year: 2017, question: 19 },
      { year: 2019, question: 10 }, { year: 2019, question: 15 }, { year: 2019, question: 19 }, { year: 2019, question: 20 }, { year: 2019, question: 22 }, { year: 2019, question: 23 },
      { year: 2020, question: 2 }, { year: 2020, question: 5 }, { year: 2020, question: 6 }, { year: 2020, question: 15 }, { year: 2020, question: 18 }, { year: 2020, question: 19 }, { year: 2020, question: 20 }, { year: 2020, question: 21 }, { year: 2020, question: 22 },
      { year: 2021, question: 1 }, { year: 2021, question: 4 }, { year: 2021, question: 9 }, { year: 2021, question: 11 }, { year: 2021, question: 14 }, { year: 2021, question: 15 }, { year: 2021, question: 16 }, { year: 2021, question: 18 }, { year: 2021, question: 19 }, { year: 2021, question: 20 }, { year: 2021, question: 21 },
      { year: 2022, question: 1 }, { year: 2022, question: 3 }, { year: 2022, question: 12 }, { year: 2022, question: 13 }, { year: 2022, question: 18 }, { year: 2022, question: 19 }, { year: 2022, question: 20 }, { year: 2022, question: 21 },
      { year: 2023, question: 3 }, { year: 2023, question: 12 }, { year: 2023, question: 15 }, { year: 2023, question: 18 },
      { year: 2024, question: 1 }, { year: 2024, question: 4 }, { year: 2024, question: 5 }, { year: 2024, question: 7 }, { year: 2024, question: 9 }, { year: 2024, question: 10 }, { year: 2024, question: 11 }, { year: 2024, question: 14 }, { year: 2024, question: 15 }, { year: 2024, question: 16 }, { year: 2024, question: 18 }, { year: 2024, question: 20 }, { year: 2024, question: 21 },
      { year: 2025, question: 7 }, { year: 2025, question: 13 }, { year: 2025, question: 15 }, { year: 2025, question: 20 }, { year: 2025, question: 21 }, { year: 2025, question: 22 },
      { year: 2026, question: 3 }, { year: 2026, question: 4 }, { year: 2026, question: 5 }, { year: 2026, question: 7 }, { year: 2026, question: 10 }, { year: 2026, question: 13 }, { year: 2026, question: 16 }, { year: 2026, question: 18 }, { year: 2026, question: 19 }, { year: 2026, question: 20 }, { year: 2026, question: 21 }, { year: 2026, question: 22 },
    ],
  },
];

export const assistant408WrongBatches: readonly AssistantWrongBatch<Assistant408WrongItem>[] = [
  {
    id: 'cs408-2009-q42-recheck-20261201',
    items: [
      { year: 2009, question: 42 }, // Recheck: kth-from-last node; k <= n, two passes or k-step pointer gap
    ],
  },
  {
    id: 'cs408-2021-choice-reviewed-20261003',
    items: [
      { year: 2021, question: 9 },
      { year: 2021, question: 11 },
      { year: 2021, question: 13 },
      { year: 2021, question: 15 },
      { year: 2021, question: 22 },
      { year: 2021, question: 29 },
      { year: 2021, question: 32 },
      { year: 2021, question: 35 },
      { year: 2021, question: 40 },
    ],
  },
  {
    id: 'cs408-2012-choice-reviewed-20261008',
    items: [
      { year: 2012, question: 4 },  // AVL minimum nodes, balance factor 1
      { year: 2012, question: 12 }, // CPU and I/O time after CPU speedup
      { year: 2012, question: 14 }, // IEEE 754 maximum finite positive float
      { year: 2012, question: 15 }, // Little endian and struct alignment
      { year: 2012, question: 17 }, // Cache two-way mapping and LRU
      { year: 2012, question: 19 }, // Bus burst timing, shared address/data
      { year: 2012, question: 23 }, // User mode vs kernel mode events
      { year: 2012, question: 32 }, // Disk I/O optimization
      { year: 2012, question: 35 }, // Ethernet MAC service model
      { year: 2012, question: 36 }, // GBN window and sequence-number bits
      { year: 2012, question: 37 }, // IP router forwarding and reliability
    ],
  },
  {
    id: 'cs408-2012-comprehensive-reviewed-20261008',
    items: [
      { year: 2012, question: 42 }, // Shared suffix start in two intersecting linked lists
      { year: 2012, question: 43 }, // MIPS, Cache misses, page faults, DMA and interleaved memory
      { year: 2012, question: 44 }, // Arithmetic shift and five-stage pipeline hazards without forwarding
      { year: 2012, question: 45 }, // Periodic resident-set scanning and free-frame queue
      { year: 2012, question: 46 }, // FCB indexing, block-number width and maximum file size
      { year: 2012, question: 47 }, // TCP three-way handshake, Ethernet padding, ACK bytes and TTL hops
    ],
  },
  {
    id: 'cs408-classified-20261009-reviewed-a',
    items: [
      { year: 2014, question: 41 }, // Leaf test recognized, but WPL depth-weight accumulation and recursive code absent
      { year: 2014, question: 46 }, // Linked allocation 31 disk accesses correct; contiguous 59 count and max file size wrong
      { year: 2017, question: 43 }, // Unsigned wraparound, IEEE float machine code and maximum n boundary mistakes
      { year: 2017, question: 47 }, // Second attempt: Q1 and Q2 correct (send window 3..1, five fresh frames); Q3 piggyback ACK remains wrong; Q4 frame time correct but utilization formula wrong
      { year: 2019, question: 43 }, // Second attempt: bowl=m and chopsticks=n-1 noted, but no per-chopstick semaphore or P/V operations; while NULL check invalid
    ],
  },

  {
    id: 'cs408-131-choice-review-20261111',
    // 131 choice errors from the user's 10-year review log; 2022 Q30 awaits oral confirmation.
    items: [
      { year: 2011, question: 1 }, { year: 2011, question: 4 }, { year: 2011, question: 6 }, { year: 2011, question: 7 }, { year: 2011, question: 10 }, { year: 2011, question: 15 }, { year: 2011, question: 20 }, { year: 2011, question: 22 }, { year: 2011, question: 24 }, { year: 2011, question: 26 }, { year: 2011, question: 27 }, { year: 2011, question: 33 }, { year: 2011, question: 34 }, { year: 2011, question: 36 },
      { year: 2012, question: 4 }, { year: 2012, question: 6 }, { year: 2012, question: 10 }, { year: 2012, question: 12 }, { year: 2012, question: 14 }, { year: 2012, question: 15 }, { year: 2012, question: 17 }, { year: 2012, question: 19 }, { year: 2012, question: 23 }, { year: 2012, question: 31 }, { year: 2012, question: 32 }, { year: 2012, question: 35 }, { year: 2012, question: 36 }, { year: 2012, question: 37 },
      { year: 2013, question: 1 }, { year: 2013, question: 5 }, { year: 2013, question: 7 }, { year: 2013, question: 8 }, { year: 2013, question: 9 }, { year: 2013, question: 10 }, { year: 2013, question: 16 }, { year: 2013, question: 18 }, { year: 2013, question: 19 }, { year: 2013, question: 21 }, { year: 2013, question: 22 }, { year: 2013, question: 25 }, { year: 2013, question: 30 }, { year: 2013, question: 34 }, { year: 2013, question: 38 }, { year: 2013, question: 39 },
      { year: 2014, question: 2 }, { year: 2014, question: 3 }, { year: 2014, question: 8 }, { year: 2014, question: 15 }, { year: 2014, question: 18 }, { year: 2014, question: 19 }, { year: 2014, question: 22 }, { year: 2014, question: 23 }, { year: 2014, question: 24 }, { year: 2014, question: 25 }, { year: 2014, question: 26 }, { year: 2014, question: 27 }, { year: 2014, question: 31 }, { year: 2014, question: 34 }, { year: 2014, question: 37 }, { year: 2014, question: 38 },
      { year: 2015, question: 2 }, { year: 2015, question: 3 }, { year: 2015, question: 7 }, { year: 2015, question: 9 }, { year: 2015, question: 14 }, { year: 2015, question: 15 }, { year: 2015, question: 21 }, { year: 2015, question: 27 }, { year: 2015, question: 30 }, { year: 2015, question: 31 }, { year: 2015, question: 33 }, { year: 2015, question: 35 },
      { year: 2019, question: 5 }, { year: 2019, question: 8 }, { year: 2019, question: 10 }, { year: 2019, question: 11 }, { year: 2019, question: 14 }, { year: 2019, question: 17 }, { year: 2019, question: 18 }, { year: 2019, question: 19 }, { year: 2019, question: 21 }, { year: 2019, question: 24 }, { year: 2019, question: 25 }, { year: 2019, question: 32 }, { year: 2019, question: 35 }, { year: 2019, question: 37 },
      { year: 2020, question: 1 }, { year: 2020, question: 3 }, { year: 2020, question: 6 }, { year: 2020, question: 10 }, { year: 2020, question: 12 }, { year: 2020, question: 14 }, { year: 2020, question: 21 }, { year: 2020, question: 27 }, { year: 2020, question: 31 }, { year: 2020, question: 34 },
      { year: 2021, question: 9 }, { year: 2021, question: 11 }, { year: 2021, question: 13 }, { year: 2021, question: 15 }, { year: 2021, question: 22 }, { year: 2021, question: 29 }, { year: 2021, question: 32 }, { year: 2021, question: 35 }, { year: 2021, question: 40 },
      { year: 2022, question: 1 }, { year: 2022, question: 9 }, { year: 2022, question: 10 }, { year: 2022, question: 11 }, { year: 2022, question: 14 }, { year: 2022, question: 15 }, { year: 2022, question: 18 }, { year: 2022, question: 19 }, { year: 2022, question: 21 }, { year: 2022, question: 25 }, { year: 2022, question: 30 },
      { year: 2023, question: 3 }, { year: 2023, question: 4 }, { year: 2023, question: 6 }, { year: 2023, question: 7 }, { year: 2023, question: 8 }, { year: 2023, question: 16 }, { year: 2023, question: 21 }, { year: 2023, question: 25 }, { year: 2023, question: 26 }, { year: 2023, question: 28 }, { year: 2023, question: 31 }, { year: 2023, question: 33 }, { year: 2023, question: 34 }, { year: 2023, question: 35 }, { year: 2023, question: 38 },
    ],
  },
];
