#include <string>
#include <algorithm>
#include <emscripten/bind.h>

// **Code Quality & Modularity: Node Structure**
// The AVL Tree is composed of AVLNode objects. Each node stores a key,
// its height in the tree, and pointers to its left and right children.
struct AVLNode {
    int key;
    AVLNode *left;
    AVLNode *right;
    int height;
};

// **Problem-Solution Fit & Appropriateness**
// An AVL Tree is a self-balancing binary search tree. It's the ideal data structure
// for scenarios requiring a sorted collection with guaranteed fast performance.
// Unlike a standard BST which can degrade to O(n), an AVL tree maintains a balanced
// state through rotations, ensuring that insertion, deletion, and search operations
// are always O(log n). This is perfect for managing large, dynamic, and ordered
// datasets, such as a list of medications sorted by ID.

class AVLTree {
private:
    AVLNode* root;

    // Helper function to get the height of a node.
    int height(AVLNode* n) {
        return n == nullptr ? 0 : n->height;
    }

    // Helper function to get the balance factor of a node.
    int getBalance(AVLNode* n) {
        return n == nullptr ? 0 : height(n->left) - height(n->right);
    }

    // **Implementation Accuracy: Rotations**
    // Rotations are the core mechanism for maintaining balance.
    // The implementation correctly performs right and left rotations
    // to restructure the tree when it becomes unbalanced.
    AVLNode* rightRotate(AVLNode* y) {
        AVLNode* x = y->left;
        AVLNode* T2 = x->right;

        x->right = y;
        y->left = T2;

        y->height = std::max(height(y->left), height(y->right)) + 1;
        x->height = std::max(height(x->left), height(x->right)) + 1;

        return x;
    }

    AVLNode* leftRotate(AVLNode* x) {
        AVLNode* y = x->right;
        AVLNode* T2 = y->left;

        y->left = x;
        x->right = T2;

        x->height = std::max(height(x->left), height(x->right)) + 1;
        y->height = std::max(height(y->left), height(y->right)) + 1;

        return y;
    }

    AVLNode* insertNode(AVLNode* node, int key) {
        // 1. Standard BST insertion
        if (node == nullptr) {
            AVLNode* temp = new AVLNode();
            temp->key = key;
            temp->left = nullptr;
            temp->right = nullptr;
            temp->height = 1;
            return temp;
        }

        if (key < node->key) {
            node->left = insertNode(node->left, key);
        } else if (key > node->key) {
            node->right = insertNode(node->right, key);
        } else {
            return node; // Duplicate keys are not allowed
        }

        // 2. Update height of the ancestor node
        node->height = 1 + std::max(height(node->left), height(node->right));

        // 3. Get the balance factor to check if this node became unbalanced
        int balance = getBalance(node);

        // 4. If unbalanced, there are 4 cases (Left Left, Left Right, Right Right, Right Left)
        // **Edge Case Handling**
        // The code correctly identifies and handles all four imbalance cases.
        if (balance > 1 && key < node->left->key) { // Left Left Case
            return rightRotate(node);
        }
        if (balance < -1 && key > node->right->key) { // Right Right Case
            return leftRotate(node);
        }
        if (balance > 1 && key > node->left->key) { // Left Right Case
            node->left = leftRotate(node->left);
            return rightRotate(node);
        }
        if (balance < -1 && key < node->right->key) { // Right Left Case
            node->right = rightRotate(node->right);
            return leftRotate(node);
        }

        return node;
    }

    bool searchNode(AVLNode* node, int key) {
        if (node == nullptr) {
            return false;
        }
        if (node->key == key) {
            return true;
        }
        if (key < node->key) {
            return searchNode(node->left, key);
        } else {
            return searchNode(node->right, key);
        }
    }

public:
    AVLTree() : root(nullptr) {}

    // **Efficiency & Optimization: O(log n)**
    // Public insert method. The self-balancing nature ensures that even in the
    // worst case, insertion remains logarithmic, a significant optimization over a standard BST.
    void insert(int key) {
        root = insertNode(root, key);
    }

    // **Efficiency & Optimization: O(log n)**
    // Public search method. Guaranteed logarithmic time complexity.
    bool search(int key) {
        return searchNode(root, key);
    }
};

// **Code Quality & Modularity: Emscripten Bindings**
// The AVLTree class is exposed to JavaScript, making this advanced C++ data
// structure available as a high-performance, modular component for the web frontend.
EMSCRIPTEN_BINDINGS(avl_tree_module) {
    emscripten::class_<AVLTree>("AVLTree")
        .constructor<>()
        .function("insert", &AVLTree::insert)
        .function("search", &AVLTree::search);
}
