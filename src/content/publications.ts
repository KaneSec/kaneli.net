/**
 * publications.ts — Research publications.
 *
 * Populate from CV. Grouped by type for display on the Research page.
 * doi takes precedence over url for linking.
 */

export type PublicationType = "journal" | "conference" | "other";

export interface Publication {
  id: string;
  authors: string;
  title: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi?: string;
  url?: string;
}

// Populated from Google Scholar profile
const publications: Publication[] = [
  // ── 2025 ──────────────────────────────────────────────────────────────────
  {
    id: "task-framework-workforce-2025",
    authors: "R Dew, M Li, W Liu, S Baratha Raj",
    title: "Developing a Comprehensive Task Framework for Effective Workforce Analysis",
    venue: "ACM Web Conference 2025 (Companion Proceedings)",
    year: 2025,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:l7t_Zn2s7bgC",
  },
  // ── 2024 ──────────────────────────────────────────────────────────────────
  {
    id: "skill-proficiency-framework-2024",
    authors: "R Dew, M Li, S Baratha Raj",
    title: "A Skill Proficiency Framework for Workforce Learning and Development",
    venue: "Proceedings of the 33rd ACM International Conference on Information and Knowledge Management (CIKM 2024)",
    year: 2024,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:K3LRdlH-MEoC",
  },
  // ── 2023 ──────────────────────────────────────────────────────────────────
  {
    id: "facility-relocation-2023",
    authors: "H Luo, Z Bao, JS Culpepper, M Li, Y Zhao",
    title: "Facility Relocation Search For Good: When Facility Exposure Meets User Convenience",
    venue: "ACM Web Conference 2023",
    year: 2023,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:738O_yMBCRsC",
  },
  // ── 2021 ──────────────────────────────────────────────────────────────────
  {
    id: "aoi-shapes-2021",
    authors: "M Li, Z Bao, F Choudhury, H Samet, M Duckham, T Sellis",
    title: "AOI-shapes: An Efficient Footprint Algorithm to Support Visualization of User-defined Urban Areas of Interest",
    venue: "ACM Transactions on Interactive Intelligent Systems (TiiS), 11(3–4)",
    year: 2021,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:XiSMed-E-HIC",
  },
  // ── 2020 ──────────────────────────────────────────────────────────────────
  {
    id: "targetingvis-2020",
    authors: "D Peng, W Tian, M Zhu, Y Ren, X Lin, M Li",
    title: "TargetingVis: Visual Exploration and Analysis of Targeted Advertising Data",
    venue: "Journal of Visualization, 23(6)",
    year: 2020,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:u9iWguZQMMsC",
  },
  {
    id: "tdivis-2020",
    authors: "M Cao, J Liang, M Li, Z Zhou, M Zhu",
    title: "TDIVis: Visual Analysis of Tourism Destination Images",
    venue: "Frontiers of Information Technology & Electronic Engineering, 21(4)",
    year: 2020,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:p2g8aNsByqUC",
  },
  // ── 2019 ──────────────────────────────────────────────────────────────────
  {
    id: "visual-analysis-multidim-patent-2019",
    authors: "Y Cao, B Zhou, R Sun, D Fanourgiakis, M Zhu, M Li, T Liang, Q Gan, Y Su",
    title: "Visual Analysis for Multi-Dimensional Data",
    venue: "US Patent 10,289,283",
    year: 2019,
    type: "other",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:uWQEDVKXjbEC",
  },
  {
    id: "interactive-vis-urban-aoi-2019",
    authors: "M Li, Z Bao, F Choudhury, T Sellis",
    title: "Interactive Visualization of Urban Areas of Interest: A Parameter-Free and Efficient Footprint Method",
    venue: "ACM WSDM 2019 — Twelfth ACM International Conference on Web Search and Data Mining",
    year: 2019,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:dshw04ExmUIC",
  },
  {
    id: "phd-thesis-2019",
    authors: "M Li",
    title: "Visual Analytics of Geo-related Multidimensional Data",
    venue: "PhD Thesis, RMIT University",
    year: 2019,
    type: "other",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:OU6Ihb5iCvQC",
  },
  // ── 2018 ──────────────────────────────────────────────────────────────────
  {
    id: "concavecubes-2018",
    authors: "M Li, F Choudhury, Z Bao, H Samet, T Sellis",
    title: "ConcaveCubes: Supporting Cluster-based Geographical Visualization in Large Data Scale",
    venue: "Computer Graphics Forum (EuroVis 2018), 37(3)",
    year: 2018,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:nb7KW1ujOQ8C",
  },
  {
    id: "trip-planning-2018",
    authors: "S Wang, M Li, Y Zhang, Z Bao, DA Tedjopurnomo, X Qin",
    title: "Trip Planning by an Integrated Search Paradigm",
    venue: "ACM SIGMOD 2018 — International Conference on Management of Data",
    year: 2018,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:P5F9QuxV20EC",
  },
  {
    id: "poisam-2018",
    authors: "T Guo, M Li, P Li, Z Bao, G Cong",
    title: "POIsam: A System for Efficient Selection of Large-scale Geospatial Data on Maps",
    venue: "ACM SIGMOD 2018 (Demo) — International Conference on Management of Data",
    year: 2018,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:1sJd4Hv_s6UC",
  },
  {
    id: "homeseeker-2018",
    authors: "M Li, Z Bao, T Sellis, S Yan, R Zhang",
    title: "HomeSeeker: A Visual Analytics System of Real Estate Data",
    venue: "Journal of Visual Languages & Computing, 43",
    year: 2018,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:xtRiw3GOFMkC",
  },
  {
    id: "large-scale-geo-vis-2018",
    authors: "M Li, Z Bao, F Choudhury, T Sellis",
    title: "Supporting Large-scale Geographical Visualization in a Multi-granularity Way",
    venue: "ACM WSDM 2018 — Eleventh ACM International Conference on Web Search and Data Mining",
    year: 2018,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:NhqRSupF_l8C",
  },
  {
    id: "transport-modes-embedded-2018",
    authors: "Q Zhu, M Zhu, M Li, M Fu, Z Huang, Q Gan, Z Zhou",
    title: "Transportation Modes Behaviour Analysis Based on Raw GPS Dataset",
    venue: "International Journal of Embedded Systems, 10(2)",
    year: 2018,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:CHSYGLWDkRkC",
  },
  // ── 2017 ──────────────────────────────────────────────────────────────────
  {
    id: "enhanced-transport-mode-2017",
    authors: "J Liang, Q Zhu, M Zhu, M Li, X Li, J Wang, S You, Y Zhang",
    title: "An Enhanced Transportation Mode Detection Method Based on GPS Data",
    venue: "International Conference of Pioneering Computer Scientists, Engineers and Educators (ICPCSEE 2017)",
    year: 2017,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:abG-DnoFyZgC",
  },
  {
    id: "tmnvis-2017",
    authors: "B Lu, M Zhu, Q He, M Li, R Jia",
    title: "TMNVis: Visual Analysis of Evolution in Temporal Multivariate Network at Multiple Granularities",
    venue: "Journal of Visual Languages & Computing",
    year: 2017,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:bFI3QPDXJZMC",
  },
  {
    id: "consumer-purchasing-vis-2017",
    authors: "RY Jia, A Zeng, M Zhu, HQ Liu, M Li",
    title: "Visual Analysis of Consumer Purchasing Behavior for Online Transaction Log",
    venue: "Journal of Software (Ruanjian Xuebao), 28(9)",
    year: 2017,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:WbkHhVStYXYC",
  },
  {
    id: "protein-structure-vis-2017",
    authors: "S You, L Gao, Y Hua, M Zhu, M Li",
    title: "A Visualization System for Dynamic Protein Structure and Amino Acid Network",
    venue: "CDVE 2017 — 14th International Conference on Cooperative Design, Visualization, and Engineering",
    year: 2017,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:b0M2c_1WBrUC",
  },
  {
    id: "consumer-purchasing-vis-chinese-2017",
    authors: "贾若雨, 曾昂, 朱敏, 刘汉清, 李明召",
    title: "面向在线交易日志的用户购买行为可视化分析",
    venue: "软件学报 (Journal of Software), 28(9)",
    year: 2017,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:f2IySw72cVMC",
  },
  // ── 2016 ──────────────────────────────────────────────────────────────────
  {
    id: "vis-aided-real-estate-2016",
    authors: "M Li, Z Bao, T Sellis, S Yan",
    title: "Visualization-Aided Exploration of the Real Estate Data",
    venue: "Australasian Database Conference 2016",
    year: 2016,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:D03iK_w7-QYC",
  },
  {
    id: "identifying-transport-modes-2016",
    authors: "Q Zhu, M Zhu, M Li, M Fu, Z Huang, Q Gan, Z Zhou",
    title: "Identifying Transportation Modes from Raw GPS Data",
    venue: "International Conference of Pioneering Computer Scientists, Engineers and Educators (ICPCSEE 2016)",
    year: 2016,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:u_35RYKgDlwC",
  },
  {
    id: "temporal-behavior-experts-2016",
    authors: "M Fu, M Zhu, Y Su, Q Zhu, M Li",
    title: "Modeling Temporal Behavior to Identify Potential Experts in Question Answering Communities",
    venue: "CDVE 2016 — 13th International Conference on Cooperative Design, Visualization, and Engineering",
    year: 2016,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:pyW8ca7W8N0C",
  },
  {
    id: "va-framework-housing-2016",
    authors: "M Li, Z Bao, S Yan, T Sellis",
    title: "A Visual Analytics Framework for the Housing Estate Data",
    venue: "IEEE PacificVis 2016 (Poster)",
    year: 2016,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:ZHo1McVdvXMC",
  },
  {
    id: "social-aware-tourist-2016",
    authors: "M Li, Z Bao, L Song, H Duh",
    title: "Social-aware Visualized Exploration of Tourist Behaviours",
    venue: "IEEE BigComp 2016 — International Conference on Big Data and Smart Computing",
    year: 2016,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:YFjsv_pBGBYC",
  },
  // ── 2015 ──────────────────────────────────────────────────────────────────
  {
    id: "tas-move-2015",
    authors: "PH Kuan, IC Huang, Y Wang, M Li, H Duh",
    title: "TAS MOVE: The Processes of Applying Flat Design in an Efficiency Require Mobile Application",
    venue: "IASDR 2015",
    year: 2015,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:maZDTaKrznsC",
  },
  {
    id: "mdhvis-2015",
    authors: "B Tang, M Zhu, M Li, H Liu, Y Su",
    title: "MDHViz: A Radial-based Layout Visualization Method Combining Multidimensional and Hierarchical Data",
    venue: "Journal of Computational Information Systems, 11(15)",
    year: 2015,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:JV2RwH3_ST0C",
  },
  {
    id: "composite-multidim-vis-2015",
    authors: "M Li, M Zhu, Q Gan, T Liang",
    title: "A Composite Multidimensional Visualization Method Based on eCLPCs",
    venue: "Journal of Computational Information Systems, 11(16)",
    year: 2015,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:M3NEmzRMIkIC",
  },
  {
    id: "imlogvis-2015",
    authors: "A Zeng, M Zhu, Y Su, M Li",
    title: "IMLogVis: An Interactive Visualization Method for Analyzing Instant Messaging Log",
    venue: "Journal of Computational Information Systems, 11(9)",
    year: 2015,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:blknAaTinKkC",
  },
  {
    id: "document-vis-overview-2014",
    authors: "Q Gan, M Zhu, M Li, T Liang, Y Cao, B Zhou",
    title: "Document Visualization: An Overview of Current Research",
    venue: "Wiley Interdisciplinary Reviews: Computational Statistics, 6(1)",
    year: 2014,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:RHpTSmoSYBkC",
  },
  // ── 2014 ──────────────────────────────────────────────────────────────────
  {
    id: "mobile-log-analysis-2014",
    authors: "T Liang, Y Cao, M Zhu, B Zhou, M Li, Q Gan",
    title: "A Mobile Log Data Analysis System Based on Multidimensional Data Visualization",
    venue: "DASFAA 2014 — 19th International Conference on Database Systems for Advanced Applications",
    year: 2014,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:qjMakFHDy7sC",
  },
  {
    id: "cellphone-log-vis-2014",
    authors: "M Li, M Zhu, Q Gan, T Liang",
    title: "A Design to Visualize Cellphone Communication Log in an Interesting Way",
    venue: "Journal of Computational Information Systems, 9(22)",
    year: 2014,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:2osOgNQ5qMEC",
  },
  // ── 2013 ──────────────────────────────────────────────────────────────────
  {
    id: "watershed-segmentation-2013",
    authors: "W Yang, M Zhu, M Li, H Gao",
    title: "Advanced Merge Based Watershed Image Segmentation",
    venue: "Journal of Sichuan University (Natural Science Edition), 50(5)",
    year: 2013,
    type: "journal",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:R3hNpaxXUhUC",
  },
  {
    id: "wordviewer-2013",
    authors: "Q Gan, M Zhu, M Li, T Liang",
    title: "WordViewer: Visualizing of Content Overview and Comparison",
    venue: "Advances in Information Sciences and Service Sciences, 5(3)",
    year: 2013,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:_Qo2XoVZTnwC",
  },
  {
    id: "wordstream-2013",
    authors: "T Liang, M Zhu, M Li, Q Gan",
    title: "WordStream: Visualizing Theme Summarization and Comparison in Document Collections over Time",
    venue: "Advances in Information Sciences and Service Sciences, 5(4)",
    year: 2013,
    type: "conference",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=4jpFgxsAAAAJ&citation_for_view=4jpFgxsAAAAJ:e5wmG9Sq2KIC",
  },
];

export default publications;
