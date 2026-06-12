// factory function for node of the linked list 
function node(value) {
    return {
        value: value,
        nextNode: null 
    };
};

// factory function to represent the full list 
function linkedList() {
    let headNode = null;
    let tailNode = null ;
    let length = 0;

    function append(value) {
        const newNode = node(value);

        if (length === 0) {
            headNode = newNode;
            tailNode = newNode;
        } else {
            tailNode.nextNode = newNode;
            tailNode = newNode;
        }

        length++;
    };

    function prepend(value) {
        const newNode = node(value);

        if (length === 0) {
            headNode = newNode;
            tailNode = newNode;
        } else {
            newNode.nextNode = headNode;
            headNode = newNode;
        };

        length++;
    };

    function size() {
        return length;
    };

    function head() {
        if(length !== 0) {
            return headNode;
        } else {
            return undefined;
        };
    };

    function tail() {
        if (length !== 0) 
            return tailNode;
        else 
            return undefined; 
    };

    function at(idx) {
        let currNode = headNode;
        let currIdx = 0;

        while (currIdx < idx) {
            currNode = currNode.nextNode;
            currIdx++;
        };

        if (currNode !== null)
            return currNode;
        else 
            return undefined;
    };

    function pop() {
        if (length !== 0) {
            const prevHead = headNode;
            headNode = headNode.nextNode;
            length--;
            return prevHead; 
        } else 
            return undefined;
    };

    function contains(value) {
        if (length !== 0) {
            let currNode = headNode;
            
            while (currNode !== null) {
                if (currNode.value === value) {
                    return true;
                } 

                currNode = currNode.nextNode;
            };

            return false;

        } else {
            return undefined;
        }
    };

    function findIndex(value) {
        if (length !== 0) {
            let currNode = headNode;
            let currIdx = 0;

            while (currNode !== null) {
                if (currNode.value === value) {
                    return currIdx;
                };

                currNode = currNode.nextNode;
                currIdx++;
            };

            return -1;

        } else {
            return undefined;
        };
    };

    function toString() {
        let stringedList = ``;
        if (length !== 0) {
            let currNode = headNode;

            while (currNode !== null) {
                stringedList += `(${currNode.value}) -> `;

                currNode = currNode.nextNode;
            };

            if (currNode === null) {
                stringedList += `null`;
            };
            return stringedList;

        } else {
            stringedList = "``";
            return stringedList;
        };
    };

    function insert(index, value) {
        if (index < 0 || index > length) {
            throw new RangeError(`Index out of bounds!`);
        }

        const newNode = node(value);

        if (index === 0) {
            newNode.nextNode = headNode;
            headNode = newNode;
            length++;

        } else {
            let currIdx = 0;
            let currNode = headNode;

            while (currIdx < index - 1) {
                currIdx++;
                currNode = currNode.nextNode; 
            };

            newNode.nextNode = currNode.nextNode;
            currNode.nextNode = newNode;
            length++
        };
    };

    function removeAt(index) {
        if (index < 0 || index > length) {
            throw new RangeError(`Index out of bounds!`);
        }

        if (index === 0) {
            headNode = headNode.nextNode;
            length--;
        } else {
            let currIdx = 0;
            let currNode = headNode;
            let prevNode = null;

            while (currIdx !== index) {
                if (currIdx === index - 1) {
                    prevNode = currNode;
                }
                currNode = currNode.nextNode;
                currIdx++ 
            };

            prevNode.nextNode = currNode.nextNode;
            length--;

        };
    }

    return {
        append, prepend, size, head, tail, at, pop, contains, findIndex, toString, insert, removeAt
    }
};

// const list = linkedList();

// list.append("dog");
// list.append("cat");
// list.append("parrot");
// list.append("hamster");
// list.append("snake");
// list.append("turtle");

// console.log(list.toString());

export { node, linkedList }; 