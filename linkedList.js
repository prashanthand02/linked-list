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

    return {
        append, prepend, size, head, tail
    }
};

