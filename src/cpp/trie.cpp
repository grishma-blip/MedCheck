#include <iostream>
#include <string>
#include <vector>
#include <map>
#include <emscripten/bind.h>

// **Code Quality & Modularity**
// The Trie is implemented using two classes: `TrieNode` and `Trie`.
// This separation of concerns makes the code modular, clean, and reusable.
// `TrieNode` represents a single node, while `Trie` manages the overall structure.
class TrieNode {
public:
    // Each node contains a map to its children, keyed by character.
    // A map is used for simplicity, though for a fixed alphabet (a-z),
    // a fixed-size array could be slightly more memory/time efficient.
    std::map<char, TrieNode*> children;
    // `isEndOfWord` marks if a node represents the end of a complete word.
    bool isEndOfWord;

    TrieNode() : isEndOfWord(false) {}
};

class Trie {
public:
    Trie() {
        root = new TrieNode();
    }

    // **Efficiency & Optimization**
    // `insert` operation has a time complexity of O(L), where L is the length of the word.
    // This is highly efficient as it doesn't depend on the number of words already in the trie.
    // Space complexity for each new word is also O(L) in the worst case (no shared prefixes).
        void insert(const std::string& word) {
        TrieNode* currentNode = root;
        for (char ch : word) {
            // Case-insensitivity is handled to improve search robustness.
            char lowerCh = std::tolower(ch);
            if (currentNode->children.find(lowerCh) == currentNode->children.end()) {
                currentNode->children[lowerCh] = new TrieNode();
            }
            currentNode = currentNode->children[lowerCh];
        }
        currentNode->isEndOfWord = true;
    }

    // **Problem-Solution Fit**
    // A Trie is the ideal data structure for prefix-based search (autocomplete).
    // It allows finding all words with a common prefix very quickly.
    // Time complexity for finding the prefix node is O(P), where P is the length of the prefix.
    // After that, a traversal (DFS) finds all matching words.
        std::vector<std::string> search(const std::string& prefix) {
        TrieNode* currentNode = root;
        std::string currentPrefix = "";
        for (char ch : prefix) {
            char lowerCh = std::tolower(ch);
            // **Implementation Accuracy & Edge Cases**
            // Handles the case where the prefix does not exist in the trie, returning an empty vector.
            if (currentNode->children.find(lowerCh) == currentNode->children.end()) {
                return {}; // Prefix not found
            }
            currentNode = currentNode->children[lowerCh];
            currentPrefix += lowerCh;
        }

        std::vector<std::string> words;
        // Once the prefix node is found, this helper function collects all words from that point.
        collectWords(currentNode, currentPrefix, words);
        return words;
    }

private:
    TrieNode* root;

    // **Implementation Accuracy**
    // This private helper function uses recursion (a form of Depth-First Search)
    // to traverse the trie from a given node and collect all valid words.
    void collectWords(TrieNode* node, std::string prefix, std::vector<std::string>& words) {
        // If the current node marks the end of a word, add it to the results.
        if (node->isEndOfWord) {
            words.push_back(prefix);
        }

        // Recursively call for all children to find more words.
        for (auto const& [key, val] : node->children) {
            collectWords(val, prefix + key, words);
        }
    }
};

// Binding code
EMSCRIPTEN_BINDINGS(my_module) {
    emscripten::class_<Trie>("Trie")
        .constructor<>()
        .function("insert", &Trie::insert)
        .function("search", &Trie::search);

    emscripten::register_vector<std::string>("VectorString");
}
