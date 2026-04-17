"use client";

import { useState } from "react";
import WhatOurClientSay from "./WhatOurClientSay";

const TABS = [
  { key: "intro", label: "NLTK Lemmatization" },
  { key: "how", label: "How to Lemmatize" },
  { key: "relation", label: "What is the relation" },
  { key: "usage", label: "How to use NLTK" },
  { key: "comparison", label: "What is the Relation" },
  { key: "why", label: "Why is NLTK Lemmatization" },
];

export default function BlogContent2() {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <section className="bg-[#0D0D0D] text-white">
      {/* CONTENT */}
      <div className="max-w-[1300px] mx-auto px-4 py-12 space-y-14">

        {/* INTRO */}
        {activeTab === "intro" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-medium">
              What is the relation between Part of Speech Tag and Lemmatization?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Part-of-speech tagging, words, or tokens are assigned part of speech tags, which are typically morphosyntactic subtypes of fundamental syntactic categories in the language such as a noun, or verb. By lemmatizing lexemes, inflected forms of a word are grouped together under a common root. The tagging and lemmatization of parts of speech are essential to linguistic pre-processing. This website uses morphosyntactic descriptors and part-of-speech tagging as acronyms. In the context of the NLTK Lemmatization, the part of speech tags are pre-defined with shortcuts for the NLTK WordNetLemmatizer as below.
            </p>


            <h2 className="text-3xl sm:text-4xl font-medium">
              How to use NLTK Lemmatizaters with Part of Speech Tag?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              To use NLTK Lemmatizers with Part of Speech Tag, the NLTK.pos_tag method is used. “NLTK.pos_tag” is a method for understanding the part of speech tags within a sentence.
            </p>

            <h4 className="text-xl font-regular pt-4">
              The instructions to lemmatize words within a sentence with Python NLTK, and Part of Speech Tag practice are below.
            </h4>

            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Import NLTK</li>
              <li>Import WordNetLemmatizer from “nltk.stem”</li>
              <li>Import wordnet from “nltk.corpus”.</li>
              <li>Assign the WordNetLemmatizer() to a variable.</li>
              <li>Create a custom function for classifying the words within the sentence according to the POS Tags</li>
              <li>Use “wordnet” and its sub-properties such as “J”, “V” with “startswith” method.</li>
              <li>Create a custom function that uses the part of the speech tagger as the callback function.</li>
              <li>Create a variable for the “nltk._pos_tag” use with the word_tokenize of NLTK.</li>
              <li>Use lambda function for classifying the tokenized, and tagged with part of speech tag method of NLTK (nltk.pos_tag).</li>
              <li>Use a for loop for lemmatization of the sentences with an if-else statement that uses a boolean check to see whether the word within the sentence is in the tagged words from the sentence for the NLTK Lemmatization.</li>
            </ul>

            <WhatOurClientSay />

            <h2 className="text-3xl sm:text-4xl font-medium">
              Why is NLTK Lemmatization is related to the NLTK Word Tokenization?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              NLTK Lemmatization and NLTK Word Tokenization are related to each other for better text understanding and text processing. Word Tokenization via NLTK is beneficial for parsing a text into tokens based on rules. NLTK Word Tokenization can be performed for tweets, regular expressions, or different types of rules such as white space tokenization. NLTK Lemmatization is the parsing of a text with its context into the lemmas. Thus, parsing a text into tokens, and lemmas are connected to each other since NLTK Tokenization helps for the lemmatization of the sentences.
            </p>



          </div>
          

          
        )}

        {/* HOW */}
        {activeTab === "how" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              How to Lemmatize Words with NLTK?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              To perform lemmatization with Natural Language Tool Kit (NLTK),
              the <strong className="text-white">WordNetLemmatizer</strong> method
              should be used.
            </p>

            <p className="text-gray-300 leading-relaxed">
              The <code className="text-[#3DD47E]">
                nltk.stem.WordNetLemmatizer.lemmatize
              </code>{" "}
              method lemmatizes a word based on its context and usage within a
              sentence.
            </p>

            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Import WordNetLemmatizer from <code>nltk.stem</code></li>
              <li>Import <code>word_tokenize</code> from <code>nltk.tokenize</code></li>
              <li>Create a WordNetLemmatizer instance</li>
              <li>Define a custom lemmatization function</li>
              <li>Tokenize text and apply lemmatization</li>
              <li>Compare original and lemma forms</li>
            </ul>
          </div>
        )}

        {/* RELATION */}
        {activeTab === "relation" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              What is the Relation Between Lemmatization and NLP?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Lemmatization plays a critical role in Natural Language Processing
              because it allows machines to understand the semantic meaning of
              words instead of treating them as isolated tokens.
            </p>

            <p className="text-gray-300 leading-relaxed">
              It improves text normalization, query matching, search relevance,
              and linguistic accuracy in NLP pipelines.
            </p>
          </div>
        )}

        {/* USAGE */}
        {activeTab === "usage" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              How to Use NLTK for Lemmatization
            </h2>

            <p className="text-gray-300 leading-relaxed">
              NLTK provides built-in tools for lemmatization that work together
              with tokenization and part-of-speech tagging.
            </p>

            <p className="text-gray-300 leading-relaxed">
              By combining tokenization, POS tagging, and lemmatization, NLP
              systems can extract meaningful representations of text.
            </p>
          </div>
        )}

        {/* COMPARISON */}
        {activeTab === "comparison" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Lemmatization vs Stemming
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Unlike stemming, lemmatization uses dictionary-based rules and
              linguistic knowledge, resulting in valid base words.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Stemming may produce incorrect or non-existent words, while
              lemmatization maintains semantic accuracy.
            </p>
          </div>
        )}

        {/* WHY */}
        {activeTab === "why" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Why is NLTK Lemmatization Important?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Lemmatization improves search relevance, content analysis, and NLP
              accuracy by preserving the original meaning of words.
            </p>

            <p className="text-gray-300 leading-relaxed">
              It is widely used in search engines, recommendation systems,
              document classification, and text analytics pipelines.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
