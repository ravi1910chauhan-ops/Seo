"use client";

import { useState } from "react";

const TABS = [
  { key: "intro", label: "NLTK Lemmatization" },
  { key: "how", label: "How to Lemmatize" },
  { key: "relation", label: "What is the relation" },
  { key: "usage", label: "How to use NLTK" },
  { key: "comparison", label: "What is the Relation" },
  { key: "why", label: "Why is NLTK Lemmatization" },
];

export default function BlogContentTabs() {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <section className="bg-[#0D0D0D] text-white">
      {/* STICKY TABS */}
      <div className="z-30 bg-[#3DD47E]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 text-sm sm:text-base whitespace-nowrap font-medium transition
                    ${isActive ? "bg-white text-[#3DD47E] ring-4 ring-[#3DD47E]" : "text-white hover:bg-white/10"}
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-[1300px] mx-auto px-4 py-12 space-y-14">

        {/* INTRO */}
        {activeTab === "intro" && (
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-medium">
              NLTK Lemmatization: How to Lemmatize Words with NLTK?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              NLTK Lemmatization is the process of grouping the inflected forms of a word in order to analyze them as a single word in linguistics. NLTK has different lemmatization algorithms and functions for using different lemma determinations. Lemmatization is more useful to see a word’s context within a document when compared to stemming. Unlike stemming, lemmatization uses the part of speech tags and the meaning of the word in the sentence to see the main context of the document. Thus, NLTK Lemmatization is important for understanding a text and using it for Natural Language Processing, and Natural Language Understanding practices. NLTK Lemmatization is called morphological analysis of the words via NLTK. To perform text analysis, stemming and lemmatization, both can be used within NLTK. The main use cases of the NLTK Lemmatization are below.
            </p>


            <h3 className="text-xl font-regular pt-4">
              Information Retrieval Systems
            </h3>

            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Indexing Documents within Word Lists</li>
              <li>Text Understanding</li>
              <li>Text Clustering</li>
              <li>Word Tokenization and Visualization</li>
            </ul>


            <h2 className="text-3xl sm:text-4xl font-medium">
              How to Lemmatize Words with NLTK ?
            </h2>

            <p className="text-gray-300 leading-relaxed">
              To perform Lemmatization with Natural Language Tool Kit (NLTK), “WordNetLemmatizer()” method should be used. “Nltk.stem.WordNetLemmatizer.lemmatize” method will lemmatize a word based on its context and its usage within the sentence. An NLTK Lemmatization example can be found below. 
            </p>

            <h4 className="text-xl font-regular pt-4">
              The NLTK Lemmatization example above contains word tokenization, and a specific lemmatization function example that returns the words’ original form within the sentence and their lemma within a dictionary. The NLTK Lemmatization code block example above can be explained as follows.
            </h4>

            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Import the WordNetLemmetizer from nltk.stem</li>
              <li>Import word_tokenize from nltk.tokenize</li>
              <li>Create a variable for the WordNetLemmetizer() method representation.</li>
              <li>Define a custom function for NLTK Lemmatization with the argument that will include the text for lemmatization.</li>
              <li>Use a list, and for loop for tokenization and lemmatization.</li>
              <li>Append the tokenized and lemmatized words into a dictionary to compare their lemma and original forms to each other.</li>
              <li>Call the function with an example text for lemmatization.</li>
            </ul>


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
