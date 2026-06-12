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
    let head = null;
    let tail = null ;
    let lenght = 0;

    function append(value) {
        const newNode = node(value);

        if (lenght === 0) {
            head = newNode;
            tail = newNode;
        } else {
            tail.nextNode = newNode
            tail = newNode;
        }

        lenght++;
    };

    function prepend(value) {
        const newNode = node(value);

        if (lenght === 0) {
            head = newNode;
            tail = newNode;
        } else {
            newNode.nextNode = head;
            head = newNode;
        };

        length++;
    };

    function size() {
        return lenght;
    };

    return {
        append, prepend, size
    }
};

const a = linkedList();
a.append(10);
a.append(20);
a.append(30);
a.append(40);
console.log(a.size());