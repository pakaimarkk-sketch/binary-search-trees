class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    const sortedUniqueArray = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(sortedUniqueArray);
  }

  buildTree(array) {
    const build = (start, end) => {
      if (start > end) return null;

      const mid = Math.floor((start + end) / 2);
      const node = new Node(array[mid]);

      node.left = build(start, mid - 1);
      node.right = build(mid + 1, end);

      return node;
    };

    return build(0, array.length - 1);
  }

  includes(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) return true;
      current = value < current.data ? current.left : current.right;
    }

    return false;
  }

  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }

    let current = this.root;

    while (true) {
      if (value === current.data) return;

      if (value < current.data) {
        if (current.left === null) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }

  deleteItem(value) {
    const deleteRec = (node, valueToDelete) => {
      if (node === null) return null;

      if (valueToDelete < node.data) {
        node.left = deleteRec(node.left, valueToDelete);
        return node;
      }

      if (valueToDelete > node.data) {
        node.right = deleteRec(node.right, valueToDelete);
        return node;
      }

      if (node.left === null && node.right === null) {
        return null;
      }

      if (node.left === null) {
        return node.right;
      }

      if (node.right === null) {
        return node.left;
      }

      let successor = node.right;
      while (successor.left !== null) {
        successor = successor.left;
      }

      node.data = successor.data;
      node.right = deleteRec(node.right, successor.data);
      return node;
    };

    this.root = deleteRec(this.root, value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback is required");
    }

    if (this.root === null) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();
      callback(current.data);

      if (current.left !== null) queue.push(current.left);
      if (current.right !== null) queue.push(current.right);
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback is required");
    }

    const traverse = (node) => {
      if (node === null) return;

      traverse(node.left);
      callback(node.data);
      traverse(node.right);
    };

    traverse(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback is required");
    }

    const traverse = (node) => {
      if (node === null) return;

      callback(node.data);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback is required");
    }

    const traverse = (node) => {
      if (node === null) return;

      traverse(node.left);
      traverse(node.right);
      callback(node.data);
    };

    traverse(this.root);
  }

  findNode(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) return current;
      current = value < current.data ? current.left : current.right;
    }

    return null;
  }

  height(value) {
    const startNode = this.findNode(value);
    if (startNode === null) return undefined;

    const getHeight = (node) => {
      if (node === null) return -1;

      const leftHeight = getHeight(node.left);
      const rightHeight = getHeight(node.right);

      return Math.max(leftHeight, rightHeight) + 1;
    };

    return getHeight(startNode);
  }

  depth(value) {
    let current = this.root;
    let depthCount = 0;

    while (current !== null) {
      if (value === current.data) return depthCount;

      current = value < current.data ? current.left : current.right;
      depthCount++;
    }

    return undefined;
  }

  isBalanced() {
    const checkBalance = (node) => {
      if (node === null) return { balanced: true, height: -1 };

      const left = checkBalance(node.left);
      const right = checkBalance(node.right);

      const balanced =
        left.balanced &&
        right.balanced &&
        Math.abs(left.height - right.height) <= 1;

      return {
        balanced,
        height: Math.max(left.height, right.height) + 1,
      };
    };

    return checkBalance(this.root).balanced;
  }

  rebalance() {
    const values = [];

    this.inOrderForEach((value) => values.push(value));
    this.root = this.buildTree(values);
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

function randomArray(size = 10, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

function getValuesWithTraversal(tree, traversalMethod) {
  const values = [];
  traversalMethod.call(tree, (value) => values.push(value));
  return values;
}

const tree = new Tree(randomArray(10, 100));

console.log("Initial tree:");
prettyPrint(tree.root);
console.log("Balanced?", tree.isBalanced());

console.log(
  "Level order:",
  getValuesWithTraversal(tree, tree.levelOrderForEach),
);
console.log("Pre order:", getValuesWithTraversal(tree, tree.preOrderForEach));
console.log("Post order:", getValuesWithTraversal(tree, tree.postOrderForEach));
console.log("In order:", getValuesWithTraversal(tree, tree.inOrderForEach));

tree.insert(101);
tree.insert(150);
tree.insert(200);
tree.insert(250);
tree.insert(300);

console.log("\nAfter unbalancing:");
prettyPrint(tree.root);
console.log("Balanced?", tree.isBalanced());

tree.rebalance();

console.log("\nAfter rebalancing:");
prettyPrint(tree.root);
console.log("Balanced?", tree.isBalanced());

console.log(
  "Level order:",
  getValuesWithTraversal(tree, tree.levelOrderForEach),
);
console.log("Pre order:", getValuesWithTraversal(tree, tree.preOrderForEach));
console.log("Post order:", getValuesWithTraversal(tree, tree.postOrderForEach));
console.log("In order:", getValuesWithTraversal(tree, tree.inOrderForEach));
