import {
  FaAward,
  FaArrowsRotate,
  FaCode,
  FaRegHandshake,
  FaRegLightbulb,
  FaUsers,
  FaWandMagicSparkles,
} from 'react-icons/fa6'
import type {
  AccordionEntry,
  BetterCard,
  CounterItem,
  CustomerStat,
  FeatureItem,
  FooterColumn,
  InsightItem,
  ValueItem,
} from '@/types'

import macroImage from '@/assets/images/macro-image.png'
import macroImage2 from '@/assets/images/macro-image2.png'
import collectionImage from '@/assets/images/collection-image.png'
import collectionImage2 from '@/assets/images/collection2.png'
import betterImage from '@/assets/images/better-image.png'
import betterImage2 from '@/assets/images/better-image2.png'
import betterImage3 from '@/assets/images/better-image3.png'
import insightImage from '@/assets/images/insight-image.png'
import insightImage2 from '@/assets/images/insight-image2.png'
import insightImage3 from '@/assets/images/insight-image3.png'
import sliderImage2 from '@/assets/images/slider-image2.png'
import sliderImage3 from '@/assets/images/slider-image3.png'
import sliderImage4 from '@/assets/images/slider-image4.png'
import sliderImage5 from '@/assets/images/slider-image5.png'
import sliderImage6 from '@/assets/images/slider-image6.png'
import sliderImage8 from '@/assets/images/slider-image8.png'

/** Order matches the original markup (including the repeated logos). */
export const trustedLogos: string[] = [
  sliderImage4,
  sliderImage2,
  sliderImage3,
  sliderImage4,
  sliderImage5,
  sliderImage6,
  sliderImage3,
  sliderImage8,
]

export const macroFeatures: FeatureItem[] = [
  {
    id: 'dashboards',
    title: 'Dashboards for one click insights',
    description: 'Describe the value the user will get or the depth of the feature.',
    image: macroImage,
    imageAlt: 'Dashboards preview',
    imageRight: true,
  },
  {
    id: 'newsletters',
    title: 'Newsletters',
    description: 'Describe the value the user will get or the depth of the feature.',
    image: macroImage2,
    imageAlt: 'Newsletters preview',
    imageRight: false,
  },
]

export const collectionFeatures: FeatureItem[] = [
  {
    id: 'taxonomies',
    title: 'Open Source Taxonomies',
    description:
      'Map thousands of geographies and segments to analyze and compare the markets offering the greatest potential for your organization. Compare and analyze with countless.',
    image: collectionImage,
    imageAlt: 'Open source taxonomies preview',
    imageRight: true,
  },
  {
    id: 'markets',
    title: 'Pre Built Market',
    description:
      'Where will see the greatest population demand? Tech disruption? Policy-driven opportunities. Get the earliest indicators of where your market is going',
    image: collectionImage2,
    imageAlt: 'Pre built market preview',
    imageRight: false,
  },
]

export const counters: CounterItem[] = [
  { id: 'code', icon: FaCode, target: 4200, label: "Line's of code." },
  { id: 'projects', icon: FaRegHandshake, target: 845, label: 'Project Delivered.' },
  { id: 'awards', icon: FaAward, target: 845, label: 'Award Won.' },
]

/** Titles use "\n" for the original <br> line breaks. */
export const betterCards: BetterCard[] = [
  {
    id: 'climate',
    category: 'Climate Technology',
    title: 'Innovating to \nnet zero. ',
    image: betterImage3,
    imageAlt: 'Climate technology',
  },
  {
    id: 'education',
    category: 'Education and Workforce',
    title: 'Identify Partnrs \n& Investments. ',
    image: betterImage,
    imageAlt: 'Education and workforce',
  },
  {
    id: 'health',
    category: 'Healthcare and Wellness',
    title: 'Power Digital \nTransformation ',
    image: betterImage2,
    imageAlt: 'Healthcare and wellness',
  },
]

export const values: ValueItem[] = [
  {
    id: 'curious',
    icon: FaRegLightbulb,
    title: 'Curious',
    description: 'Interested in everything around \nand how to make it better. ',
  },
  {
    id: 'collaborative',
    icon: FaUsers,
    title: 'Collaborative',
    description: 'We work together always \nin everything around. ',
  },
  {
    id: 'enthusiastic',
    icon: FaArrowsRotate,
    title: 'Enthusiastic',
    description: 'We approach even hard \nsituations with a smile. ',
  },
  {
    id: 'explorers',
    icon: FaWandMagicSparkles,
    title: 'Explorers',
    description: 'Constantly the boundries of what \nhas been done before. ',
  },
]

export const philosophyItems: AccordionEntry[] = [
  {
    id: 'markets',
    title: 'Understand Changing Markets',
    content:
      'Identify the growth markets of the future, as well as the impact markets and new models that are reshaping the global impact economy.',
  },
  {
    id: 'forecast',
    title: 'Size Markets and Forecast Demand',
    content:
      'Size the addressable market, quantify demand and forecast scenarios at varying rates of growth. Make data-driven strategic decisions.',
  },
  {
    id: 'impact',
    title: 'Measure and Benchmark Impact',
    content:
      'Quantify impact with rubrics, ratings and scoring. Power policy, procurement and investment decisions with impact-focused data.',
  },
  {
    id: 'competitors',
    title: 'Anticipate Competitor Strategy',
    content:
      'Map your competitive landscape, with your current and future competitors. Synthesize, analyze and visualize for unrivaled competitive intelligence.',
  },
]

export const customerStats: CustomerStat[] = [
  { id: 'growth', label: 'Growth Companies', value: 0.85 },
  { id: 'multinationals', label: 'Multinationals', value: 0.7 },
  { id: 'technology', label: 'Technology', value: 0.9 },
  { id: 'universities', label: 'Universities', value: 0.6 },
]

export const insights: InsightItem[] = [
  {
    id: 'health-tech',
    date: '04 August, 2022',
    title: 'Mapping the 2021 Health Tech 1000 ',
    image: insightImage,
    tags: ['Global Land', 'Digital Health', 'Health 1000', 'Health', 'OPM'],
  },
  {
    id: 'edtech-funding',
    date: '07 July, 2022',
    title: 'Global EdTech Funding 2022 - Half Year.',
    image: insightImage2,
    tags: ['MOOCs', 'OPM', 'Education', 'Health', 'Higher Education'],
  },
  {
    id: 'climate-funding',
    date: '09 March, 2022',
    title: 'Climate Tech Venture Funding 2022.',
    image: insightImage3,
    tags: ['Climate Tech', 'Venture Capital', 'Digital Health', 'Health', 'EdTech'],
  },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Company',
    links: ['About Us', 'All Insights', 'Contact Us', 'Newsletters', 'Press & Media'],
  },
  {
    title: 'Climate',
    links: [
      'Climate Tech Insights',
      'Climate Tech Landscape',
      'Climate Tech Unicorns',
      'Climate Women Leaders',
    ],
  },
  {
    title: 'Education',
    links: [
      'Education Insights',
      'EdTech Unicorns',
      'Education in 2030',
      'Education Network',
      'Education Landscape',
    ],
  },
  {
    title: 'Health',
    links: ['Health Insights', 'Health Unicorns', 'Health Tech 1000', 'Healthcare Landscape'],
  },
]
