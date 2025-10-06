import React, { useEffect, useState } from 'react';
import { loadDsaModule, DsaModule } from '../wasm/dsa';

const DsaTest: React.FC = () => {
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const runDsaTests = async () => {
      try {
        console.log('Loading DSA module...');
        const dsa: DsaModule = await loadDsaModule();
        console.log('DSA module loaded successfully.');

        const testResults: string[] = [];

        // --- Test 1: Trie ---
        console.log('Testing Trie...');
        const trie = new dsa.Trie();
        trie.insert('paracetamol');
        trie.insert('ibuprofen');
        trie.insert('panadol');
        const trieResultVector = trie.search('pa');
        const trieResultArray = [];
        for (let i = 0; i < trieResultVector.size(); i++) {
          trieResultArray.push(trieResultVector.get(i));
        }
        testResults.push(`Trie search for 'pa': [${trieResultArray.join(', ')}]`);
        trieResultVector.delete(); // Clean up Wasm memory

        // --- Test 2: HashMap ---
        console.log('Testing HashMap...');
        const hashMap = new dsa.HashMap(101);
        hashMap.insert('med123', 'Aspirin');
        hashMap.insert('med456', 'Loratadine');
        const hashMapResult = hashMap.search('med123');
        testResults.push(`HashMap search for 'med123': ${hashMapResult}`);
        hashMap.remove('med456');
        const hashMapRemovedResult = hashMap.search('med456');
        testResults.push(`HashMap search for 'med456' after removal: '${hashMapRemovedResult}'`);

        // --- Test 3: AVL Tree ---
        console.log('Testing AVL Tree...');
        const avlTree = new dsa.AVLTree();
        avlTree.insert(10);
        avlTree.insert(20);
        avlTree.insert(5);
        const avlResult1 = avlTree.search(20);
        const avlResult2 = avlTree.search(99);
        testResults.push(`AVLTree search for 20: ${avlResult1}`);
        testResults.push(`AVLTree search for 99: ${avlResult2}`);

        setResults(testResults);
      } catch (error) {
        console.error('Failed to load or run DSA module:', error);
        setResults(['Error: Could not run Wasm tests. See console for details.']);
      } finally {
        setLoading(false);
      }
    };

    runDsaTests();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>C++ DSA WebAssembly Integration Test</h2>
      {loading ? (
        <p>Loading Wasm module and running tests...</p>
      ) : (
        <ul>
          {results.map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DsaTest;
