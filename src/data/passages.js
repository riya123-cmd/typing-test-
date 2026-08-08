// Passages dataset categorized by difficulty and text mode

export const PASSAGES = {
  easy: [
    "The quick brown fox jumps over the lazy dog. Simple typing practice helps build muscle memory and finger coordination.",
    "Learning to type fast takes patience and continuous effort every single day. Focus on accuracy before trying to boost speed.",
    "Keep your posture upright and your wrists elevated while typing on a mechanical keyboard. Take short breaks to stay fresh.",
    "Sunlight streams through the window as warm coffee brews in the kitchen. Clear thinking makes writing and coding much easier.",
    "Small daily improvements over time lead to impressive long term results. Keep your fingers light on the home row keys."
  ],

  medium: [
    "Software engineering is not merely about writing code; it is about crafting maintainable systems that solve real human problems efficiently. Clean architecture and clear naming conventions drastically reduce cognitive overhead for future maintainers.",
    "Artificial intelligence and machine learning models continue to transform modern web development. Developers who combine technical precision with creative design build web applications that stand out in competitive digital landscapes.",
    "The human brain adapts remarkably to deliberate practice. By monitoring key metrics such as words per minute and error distribution, typists can systematically identify weak character combinations and refine their key strokes.",
    "Modern web performance relies heavily on asynchronous data fetching, responsive image delivery, and optimized layout trees. Smooth animations and instant feedback loops provide users with an engaging desktop experience.",
    "Effective communication is often the difference between a good project and a great one. Whether writing documentation, inline comments, or typing pull request summaries, speed and accuracy work together to save valuable time."
  ],

  hard: [
    "Quantum computing leverages quantum mechanical phenomena—such as superposition, entanglement, and quantum tunneling—to process complex multidimensional mathematical states in ways classical binary architectures cannot execute.",
    "Syntactically ambiguous expressions in dynamic languages often trigger runtime TypeErrors or subtle memory leaks if scope bindings (e.g., lexical `this` vs explicit `bind()`) are improperly configured within asynchronous event loops.",
    "Optimizing throughput across distributed microservices requires robust consensus algorithms (like Raft or Paxos), non-blocking I/O multiplexing (`epoll`), and backpressure handling at API gateway layers during peak traffic floods (e.g., 50,000 req/sec).",
    "In 2026, web applications frequently combine WebAssembly (Wasm) modules for high-frequency matrix operations with WebGPU shaders, pushing real-time browser rendering capabilities beyond historical 60-FPS limits.",
    "Cryptographic primitives like Ed25519 signatures, zero-knowledge proofs (zk-SNARKs), and SHA-256 hash chains guarantee integrity across untrusted peer-to-peer networks without requiring centralized authentication authorities."
  ],

  code: [
    `// JavaScript: QuickSort Implementation
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), ...middle, ...quickSort(right)];
}`,

    `# Python: Async Weather Data Fetcher
import asyncio
import aiohttp

async function fetch_data(url: str) -> dict:
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            result = await response.json()
            return {"status": response.status, "payload": result}`,

    `// C++: Binary Search Tree Insertion
template <typename T>
struct Node {
    T data;
    Node* left;
    Node* right;
    Node(T val) : data(val), left(nullptr), right(nullptr) {}
};

template <typename T>
Node<T>* insert(Node<T>* root, T val) {
    if (!root) return new Node<T>(val);
    if (val < root->data) root->left = insert(root->left, val);
    else root->right = insert(root->right, val);
    return root;
}`,

    `// Java: Thread-Safe Singleton Cache
public class MemoryCache {
    private static volatile MemoryCache instance;
    private final Map<String, Object> store = new ConcurrentHashMap<>();

    private MemoryCache() {}

    public static MemoryCache getInstance() {
        if (instance == null) {
            synchronized (MemoryCache.class) {
                if (instance == null) {
                    instance = new MemoryCache();
                }
            }
        }
        return instance;
    }
}`
  ],

  randomWords: [
    "algorithm", "binary", "compiler", "database", "encryption", "function", "graphics", "hardware",
    "interface", "javascript", "kernel", "logic", "memory", "network", "object", "protocol",
    "query", "recursion", "syntax", "terminal", "utility", "variable", "widget", "execution",
    "yield", "zero", "array", "buffer", "cache", "driver", "engine", "framework", "gateway",
    "handler", "index", "journal", "key", "latency", "module", "node", "output", "pointer",
    "queue", "runtime", "stream", "thread", "vector", "worker", "asynchronous", "boolean",
    "component", "debugger", "event", "fiber", "generator", "hash", "immutable", "JSON",
    "lambda", "mutation", "namespace", "operand", "payload", "reactive", "socket", "token",
    "uppercase", "virtual", "websocket", "xml", "yield", "zip", "architecture", "bandwidth",
    "concurrency", "desktop", "efficiency", "frontend", "glassmorphism", "hover", "keyboard",
    "metrics", "navigation", "optimization", "performance", "responsive", "statistics",
    "theme", "user", "velocity", "widget", "accuracy", "benchmark", "consistency", "dashboard",
    "duration", "feedback", "indicator", "legend", "milliseconds", "percentage", "quality",
    "restart", "streak", "target", "upgrade", "vibrant", "winner", "streak", "practice"
  ]
};

/**
 * Returns a passage based on mode and difficulty
 */
export function getRandomPassage(mode = 'paragraph', difficulty = 'medium') {
  if (mode === 'code') {
    const list = PASSAGES.code;
    return list[Math.floor(Math.random() * list.length)];
  }

  if (mode === 'randomWords') {
    // Generate a passage of ~60 random words shuffled
    const words = [...PASSAGES.randomWords];
    const shuffled = [];
    for (let i = 0; i < 60; i++) {
      const randomIndex = Math.floor(Math.random() * words.length);
      shuffled.push(words[randomIndex]);
    }
    return shuffled.join(' ');
  }

  // Paragraph mode
  const category = PASSAGES[difficulty] || PASSAGES.medium;
  return category[Math.floor(Math.random() * category.length)];
}
