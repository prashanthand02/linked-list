// factory function for node of the linked list 
function node(value) {
    this.value = value;
    this.nextNode = null;

    return {
        value,
        nextNode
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
            tailNode.nextNode = newNode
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

    return {
        append, prepend, size, head, tail, at, pop, contains
    }
};


const a = linkedList();
a.append(10);
a.append(20);
a.append(30);
a.append(40);
console.log(a.contains(30));
console.log(a.contains(50));
