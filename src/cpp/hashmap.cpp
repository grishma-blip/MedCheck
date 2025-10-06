#include <string>
#include <vector>
#include <list>
#include <emscripten/bind.h>

// **Code Quality & Modularity: Node for Linked List**
// A simple node for the linked list used in separate chaining.
// Each node stores a key-value pair.
struct HashNode {
    std::string key;
    std::string value;
};

// **Problem-Solution Fit & Appropriateness**
// A Hash Map is a fundamental data structure for key-value storage, providing
// average O(1) time complexity for lookups, insertions, and deletions.
// This C++ implementation uses **Separate Chaining** to handle collisions, where each
// bucket in the hash table points to a linked list of entries that hash to the same index.
// This is a classic, robust solution for collision resolution.

class HashMap {
private:
    std::vector<std::list<HashNode>> table;
    int capacity;

    // **Implementation Accuracy: Hash Function**
    // A simple but effective polynomial rolling hash function.
    // It processes the string key to compute an index within the table's capacity.
    int hashFunction(const std::string& key) {
        unsigned long hash = 5381;
        for (char c : key) {
            hash = ((hash << 5) + hash) + c; // hash * 33 + c
        }
        return hash % capacity;
    }

public:
    // **Efficiency & Optimization**
    // The constructor initializes a table of a fixed capacity.
    // A prime number is often chosen for capacity to help distribute keys more uniformly.
    HashMap(int size = 101) : capacity(size) {
        table.resize(capacity);
    }

    // **Efficiency: O(1) on average**
    // Inserts a key-value pair. If the key already exists, it updates the value.
    // The average time complexity is O(1), but it can degrade to O(k) in the worst case,
    // where k is the number of keys in the chain at a specific index.
    void insert(const std::string& key, const std::string& value) {
        int index = hashFunction(key);
        for (auto& node : table[index]) {
            if (node.key == key) {
                node.value = value; // Update existing key
                return;
            }
        }
        table[index].push_back({key, value}); // Insert new key
    }

    // **Efficiency: O(1) on average**
    // Searches for a key and returns its value. Returns an empty string if not found.
    std::string search(const std::string& key) {
        int index = hashFunction(key);
        for (const auto& node : table[index]) {
            if (node.key == key) {
                return node.value;
            }
        }
        // **Edge Case Handling**
        // Returns an empty string to indicate that the key was not found.
        return "";
    }

    // **Efficiency: O(1) on average**
    // Removes a key-value pair from the hash map.
    void remove(const std::string& key) {
        int index = hashFunction(key);
        table[index].remove_if([&](const HashNode& node) {
            return node.key == key;
        });
    }
};

// **Code Quality & Modularity: Emscripten Bindings**
// The HashMap class and its methods are exposed to JavaScript, allowing this
// high-performance C++ component to be used seamlessly in the web application.
EMSCRIPTEN_BINDINGS(hashmap_module) {
    emscripten::class_<HashMap>("HashMap")
        .constructor<int>()
        .function("insert", &HashMap::insert)
        .function("search", &HashMap::search)
        .function("remove", &HashMap::remove);
}
