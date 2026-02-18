const questionBank = {
    mathematics: {
        easy: [
            {
                question: "What is 15 + 27?",
                options: ["42", "40", "44", "38"],
                correct: 0,
                explanation: "15 + 27 = 42. Add the ones place: 5 + 7 = 12 (write 2, carry 1). Add the tens place: 1 + 2 + 1 = 4. Result: 42."
            },
            {
                question: "What is the area of a rectangle with length 8 and width 5?",
                options: ["40", "13", "35", "45"],
                correct: 0,
                explanation: "Area of rectangle = length × width = 8 × 5 = 40 square units."
            },
            {
                question: "What is 12 × 3?",
                options: ["36", "35", "34", "38"],
                correct: 0,
                explanation: "12 × 3 = 36. You can think of it as 10 × 3 = 30, plus 2 × 3 = 6, totaling 36."
            },
            {
                question: "What fraction is equivalent to 0.5?",
                options: ["1/2", "1/4", "1/3", "2/3"],
                correct: 0,
                explanation: "0.5 = 5/10 = 1/2 when simplified."
            }
        ],
        medium: [
            {
                question: "Solve for x: 3x + 7 = 22",
                options: ["5", "7", "15", "3"],
                correct: 0,
                explanation: "3x + 7 = 22. Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5."
            },
            {
                question: "What is the value of 2³ + 3²?",
                options: ["17", "13", "15", "19"],
                correct: 0,
                explanation: "2³ = 8 and 3² = 9. Therefore, 8 + 9 = 17."
            },
            {
                question: "Find the perimeter of a square with side length 9 cm.",
                options: ["36 cm", "81 cm", "18 cm", "27 cm"],
                correct: 0,
                explanation: "Perimeter of square = 4 × side = 4 × 9 = 36 cm."
            },
            {
                question: "What is 20% of 150?",
                options: ["30", "35", "25", "40"],
                correct: 0,
                explanation: "20% of 150 = 0.20 × 150 = 30."
            }
        ],
        hard: [
            {
                question: "If f(x) = 2x² - 5x + 3, what is f(3)?",
                options: ["12", "9", "15", "18"],
                correct: 0,
                explanation: "f(3) = 2(3)² - 5(3) + 3 = 2(9) - 15 + 3 = 18 - 15 + 3 = 12."
            },
            {
                question: "What is the derivative of x³ + 2x?",
                options: ["3x² + 2", "3x² + 2x", "x² + 2", "3x³ + 2x"],
                correct: 0,
                explanation: "Using power rule: d/dx(x³) = 3x² and d/dx(2x) = 2. Therefore, derivative is 3x² + 2."
            },
            {
                question: "Solve: log₂(8) + log₂(4) = ?",
                options: ["5", "3", "4", "6"],
                correct: 0,
                explanation: "log₂(8) = 3 (since 2³ = 8) and log₂(4) = 2 (since 2² = 4). Therefore, 3 + 2 = 5."
            }
        ]
    },
    science: {
        easy: [
            {
                question: "What is the chemical symbol for water?",
                options: ["H₂O", "CO₂", "O₂", "NaCl"],
                correct: 0,
                explanation: "Water is H₂O, consisting of 2 hydrogen atoms and 1 oxygen atom."
            },
            {
                question: "What force pulls objects toward the Earth?",
                options: ["Gravity", "Magnetism", "Friction", "Tension"],
                correct: 0,
                explanation: "Gravity is the force that attracts objects with mass toward each other, pulling objects toward Earth."
            },
            {
                question: "What is the powerhouse of the cell?",
                options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"],
                correct: 0,
                explanation: "Mitochondria produce ATP (energy) through cellular respiration, earning them the nickname 'powerhouse of the cell'."
            },
            {
                question: "At what temperature does water boil at sea level?",
                options: ["100°C", "90°C", "110°C", "0°C"],
                correct: 0,
                explanation: "Water boils at 100°C (212°F) at sea level under standard atmospheric pressure."
            }
        ],
        medium: [
            {
                question: "What is Newton's Second Law of Motion?",
                options: ["F = ma", "E = mc²", "V = IR", "PV = nRT"],
                correct: 0,
                explanation: "Newton's Second Law states that Force equals mass times acceleration (F = ma)."
            },
            {
                question: "What is the process by which plants make food?",
                options: ["Photosynthesis", "Respiration", "Fermentation", "Digestion"],
                correct: 0,
                explanation: "Photosynthesis is the process where plants use sunlight, water, and CO₂ to produce glucose and oxygen."
            },
            {
                question: "What is the pH of a neutral solution?",
                options: ["7", "0", "14", "1"],
                correct: 0,
                explanation: "The pH scale ranges from 0-14, with 7 being neutral. Values below 7 are acidic, above 7 are basic."
            },
            {
                question: "What type of bond involves sharing electrons?",
                options: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
                correct: 0,
                explanation: "Covalent bonds form when atoms share electrons to achieve stable electron configurations."
            }
        ],
        hard: [
            {
                question: "What is the Heisenberg Uncertainty Principle?",
                options: ["Cannot know position and momentum simultaneously", "Energy is quantized", "Speed of light is constant", "Mass-energy equivalence"],
                correct: 0,
                explanation: "The Heisenberg Uncertainty Principle states that we cannot simultaneously know both the exact position and momentum of a particle."
            },
            {
                question: "What is the oxidation state of manganese in KMnO₄?",
                options: ["+7", "+4", "+2", "+6"],
                correct: 0,
                explanation: "In KMnO₄: K is +1, O is -2. Let Mn = x. So: +1 + x + 4(-2) = 0, therefore x = +7."
            },
            {
                question: "What is the Krebs cycle also known as?",
                options: ["Citric acid cycle", "Calvin cycle", "Electron transport chain", "Glycolysis"],
                correct: 0,
                explanation: "The Krebs cycle is also called the citric acid cycle or TCA cycle, occurring in mitochondrial matrix."
            }
        ]
    },
    python: {
        easy: [
            {
                question: "What is the correct way to declare a variable in Python?",
                options: ["x = 5", "var x = 5", "int x = 5", "let x = 5"],
                correct: 0,
                explanation: "Python uses dynamic typing. Simply assign a value: x = 5. No type declaration needed."
            },
            {
                question: "Which function is used to output text in Python?",
                options: ["print()", "echo()", "console.log()", "display()"],
                correct: 0,
                explanation: "print() is the built-in function to display output in Python."
            },
            {
                question: "What data type is [1, 2, 3] in Python?",
                options: ["list", "tuple", "set", "dict"],
                correct: 0,
                explanation: "Square brackets [] define a list in Python. Lists are mutable ordered collections."
            },
            {
                question: "How do you create a comment in Python?",
                options: ["# comment", "// comment", "/* comment */", "<!-- comment -->"],
                correct: 0,
                explanation: "Python uses # for single-line comments and ''' or \"\"\" for multi-line comments."
            }
        ],
        medium: [
            {
                question: "What will be the output of: len([1, 2, 3, 4])?",
                options: ["4", "3", "5", "Error"],
                correct: 0,
                explanation: "len() returns the number of items in a sequence. The list has 4 elements, so output is 4."
            },
            {
                question: "What does the 'range(5)' function return?",
                options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4"],
                correct: 0,
                explanation: "range(5) generates numbers from 0 to 4 (5 is excluded). It starts at 0 by default."
            },
            {
                question: "What is the correct way to define a function in Python?",
                options: ["def myFunc():", "function myFunc():", "func myFunc():", "define myFunc():"],
                correct: 0,
                explanation: "Python uses 'def' keyword followed by function name and colon: def myFunc():"
            },
            {
                question: "What is the result of: '3' + '3' in Python?",
                options: ["'33'", "6", "Error", "'3+3'"],
                correct: 0,
                explanation: "In Python, + operator concatenates strings. '3' + '3' results in '33', not 6."
            }
        ],
        hard: [
            {
                question: "What is a decorator in Python?",
                options: ["A function that modifies another function", "A data type", "A loop structure", "A variable type"],
                correct: 0,
                explanation: "Decorators are functions that modify the behavior of other functions using @decorator syntax."
            },
            {
                question: "What does the 'yield' keyword do?",
                options: ["Creates a generator", "Stops execution", "Returns a value", "Declares a variable"],
                correct: 0,
                explanation: "yield creates a generator function that can pause and resume, maintaining state between calls."
            },
            {
                question: "What is the time complexity of list.append() in Python?",
                options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
                correct: 0,
                explanation: "list.append() has O(1) amortized time complexity as it adds to the end of the list."
            }
        ]
    },
    sql: {
        easy: [
            {
                question: "Which SQL statement is used to extract data from a database?",
                options: ["SELECT", "GET", "EXTRACT", "FETCH"],
                correct: 0,
                explanation: "SELECT is the SQL command used to query and retrieve data from database tables."
            },
            {
                question: "What does SQL stand for?",
                options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"],
                correct: 0,
                explanation: "SQL stands for Structured Query Language, used for managing relational databases."
            },
            {
                question: "Which clause is used to filter results in SQL?",
                options: ["WHERE", "FILTER", "HAVING", "IF"],
                correct: 0,
                explanation: "WHERE clause filters rows based on specified conditions before grouping."
            },
            {
                question: "What keyword is used to sort results?",
                options: ["ORDER BY", "SORT BY", "ARRANGE", "ORGANIZE"],
                correct: 0,
                explanation: "ORDER BY clause sorts the result set in ascending (ASC) or descending (DESC) order."
            }
        ],
        medium: [
            {
                question: "What type of JOIN returns only matching rows from both tables?",
                options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"],
                correct: 0,
                explanation: "INNER JOIN returns only rows that have matching values in both tables."
            },
            {
                question: "Which aggregate function calculates the average?",
                options: ["AVG()", "MEAN()", "AVERAGE()", "CALC()"],
                correct: 0,
                explanation: "AVG() is the SQL aggregate function that calculates the average of numeric values."
            },
            {
                question: "What does DISTINCT keyword do?",
                options: ["Removes duplicates", "Sorts data", "Counts rows", "Groups data"],
                correct: 0,
                explanation: "DISTINCT removes duplicate rows from the result set, returning only unique values."
            },
            {
                question: "Which constraint ensures all values in a column are different?",
                options: ["UNIQUE", "PRIMARY KEY", "DISTINCT", "NOT NULL"],
                correct: 0,
                explanation: "UNIQUE constraint ensures that all values in a column are different from each other."
            }
        ],
        hard: [
            {
                question: "What is a subquery?",
                options: ["A query nested inside another query", "A backup query", "A query template", "A query index"],
                correct: 0,
                explanation: "A subquery is a SELECT statement nested inside another SQL statement (SELECT, INSERT, UPDATE, DELETE)."
            },
            {
                question: "What is the difference between WHERE and HAVING?",
                options: ["WHERE filters rows, HAVING filters groups", "They are the same", "HAVING is faster", "WHERE is newer"],
                correct: 0,
                explanation: "WHERE filters individual rows before grouping, while HAVING filters grouped results after aggregation."
            },
            {
                question: "What is normalization in databases?",
                options: ["Organizing data to reduce redundancy", "Making queries faster", "Creating backups", "Adding indexes"],
                correct: 0,
                explanation: "Normalization is the process of organizing database tables to minimize data redundancy and dependency."
            }
        ]
    },
    html: {
        easy: [
            {
                question: "What does HTML stand for?",
                options: ["HyperText Markup Language", "HighText Machine Language", "HyperText and Links Markup Language", "Home Tool Markup Language"],
                correct: 0,
                explanation: "HTML stands for HyperText Markup Language, used to structure web content."
            },
            {
                question: "Which tag is used for the largest heading?",
                options: ["<h1>", "<h6>", "<heading>", "<head>"],
                correct: 0,
                explanation: "<h1> is the largest heading tag, while <h6> is the smallest. Headings range from h1 to h6."
            },
            {
                question: "What is the correct HTML tag for inserting a line break?",
                options: ["<br>", "<break>", "<lb>", "<newline>"],
                correct: 0,
                explanation: "<br> is a self-closing tag that creates a line break in HTML."
            },
            {
                question: "Which tag is used to create a hyperlink?",
                options: ["<a>", "<link>", "<href>", "<url>"],
                correct: 0,
                explanation: "<a> (anchor) tag with href attribute creates hyperlinks: <a href='url'>text</a>"
            }
        ],
        medium: [
            {
                question: "What is the purpose of the <meta> tag?",
                options: ["Provides metadata about the HTML document", "Creates menus", "Defines metadata tables", "Styles the page"],
                correct: 0,
                explanation: "<meta> tags provide metadata like character encoding, viewport settings, and SEO information."
            },
            {
                question: "Which attribute specifies an alternate text for an image?",
                options: ["alt", "title", "text", "caption"],
                correct: 0,
                explanation: "The alt attribute provides alternative text for images if they cannot be displayed."
            },
            {
                question: "What is semantic HTML?",
                options: ["HTML that clearly describes its meaning", "HTML with CSS", "Encrypted HTML", "HTML with JavaScript"],
                correct: 0,
                explanation: "Semantic HTML uses tags like <header>, <nav>, <article> that clearly describe content meaning."
            },
            {
                question: "Which tag is used to define a table row?",
                options: ["<tr>", "<td>", "<row>", "<table-row>"],
                correct: 0,
                explanation: "<tr> defines a table row, <td> defines table data cells, and <th> defines header cells."
            }
        ],
        hard: [
            {
                question: "What is the difference between <div> and <span>?",
                options: ["<div> is block-level, <span> is inline", "No difference", "<span> is block-level, <div> is inline", "<div> is deprecated"],
                correct: 0,
                explanation: "<div> is a block-level container (starts on new line), <span> is inline (flows with text)."
            },
            {
                question: "What does the defer attribute do in a <script> tag?",
                options: ["Delays script execution until HTML is parsed", "Deletes the script", "Downloads script later", "Disables the script"],
                correct: 0,
                explanation: "defer attribute makes script execute after HTML parsing, maintaining script order."
            },
            {
                question: "What is the purpose of data-* attributes?",
                options: ["Store custom data on HTML elements", "Define datatypes", "Create databases", "Style elements"],
                correct: 0,
                explanation: "data-* attributes store custom data private to the page, accessible via JavaScript."
            }
        ]
    },
    css: {
        easy: [
            {
                question: "What does CSS stand for?",
                options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
                correct: 0,
                explanation: "CSS stands for Cascading Style Sheets, used to style HTML elements."
            },
            {
                question: "Which property is used to change text color?",
                options: ["color", "text-color", "font-color", "text-style"],
                correct: 0,
                explanation: "The 'color' property sets the text color in CSS."
            },
            {
                question: "How do you select an element with id='header'?",
                options: ["#header", ".header", "header", "*header"],
                correct: 0,
                explanation: "# symbol selects elements by ID. Classes use . (dot), elements use name directly."
            },
            {
                question: "Which property controls text size?",
                options: ["font-size", "text-size", "size", "font-style"],
                correct: 0,
                explanation: "font-size property controls the size of text, accepting values like 16px, 1.5em, 100%."
            }
        ],
        medium: [
            {
                question: "What is the CSS Box Model?",
                options: ["Content, Padding, Border, Margin", "Width and Height", "Color and Background", "Text and Font"],
                correct: 0,
                explanation: "Box Model consists of: Content (innermost), Padding, Border, and Margin (outermost)."
            },
            {
                question: "What does 'display: flex' do?",
                options: ["Creates a flexible layout container", "Makes element flexible in size", "Displays flexibility", "Flexes the content"],
                correct: 0,
                explanation: "display: flex makes an element a flex container, enabling flexbox layout for its children."
            },
            {
                question: "What is the difference between margin and padding?",
                options: ["Margin is outside border, padding is inside", "They are the same", "Padding is outside, margin is inside", "Margin is for text only"],
                correct: 0,
                explanation: "Margin creates space outside the element's border, padding creates space inside between border and content."
            },
            {
                question: "What does position: relative do?",
                options: ["Positions relative to normal position", "Positions relative to parent", "Positions relative to viewport", "Removes from flow"],
                correct: 0,
                explanation: "position: relative positions element relative to its normal position, using top/right/bottom/left."
            }
        ],
        hard: [
            {
                question: "What is specificity in CSS?",
                options: ["Determines which styles apply when there are conflicts", "CSS file size", "Speed of CSS loading", "Number of CSS rules"],
                correct: 0,
                explanation: "Specificity determines which CSS rule applies when multiple rules target the same element. Calculated by: inline styles > IDs > classes > elements."
            },
            {
                question: "What is the 'z-index' property used for?",
                options: ["Controls stacking order of elements", "Zooms elements", "Creates 3D effects", "Indexes elements"],
                correct: 0,
                explanation: "z-index controls the stack order of positioned elements. Higher values appear in front."
            },
            {
                question: "What are CSS Grid and Flexbox used for?",
                options: ["Creating responsive layouts", "Styling text", "Adding animations", "Creating forms"],
                correct: 0,
                explanation: "Grid is 2D layout system (rows and columns), Flexbox is 1D (row or column). Both create responsive layouts."
            }
        ]
    },
    javascript: {
        easy: [
            {
                question: "Which keyword is used to declare a variable that can be reassigned?",
                options: ["let", "const", "var", "variable"],
                correct: 0,
                explanation: "let declares block-scoped variables that can be reassigned. const is for constants, var is older."
            },
            {
                question: "What will console.log(typeof 42) output?",
                options: ["'number'", "'integer'", "'int'", "'numeric'"],
                correct: 0,
                explanation: "typeof operator returns 'number' for all numeric values in JavaScript (integers and floats)."
            },
            {
                question: "How do you write a single-line comment in JavaScript?",
                options: ["// comment", "<!-- comment -->", "# comment", "/* comment */"],
                correct: 0,
                explanation: "// creates single-line comments. /* */ creates multi-line comments."
            },
            {
                question: "What method adds an element to the end of an array?",
                options: ["push()", "add()", "append()", "insert()"],
                correct: 0,
                explanation: "push() adds elements to the end of an array. unshift() adds to the beginning."
            }
        ],
        medium: [
            {
                question: "What is the difference between == and ===?",
                options: ["=== checks type and value, == only value", "They are the same", "== is stricter", "=== is deprecated"],
                correct: 0,
                explanation: "=== (strict equality) checks both type and value. == (loose equality) converts types before comparing."
            },
            {
                question: "What does the map() method do?",
                options: ["Creates new array by transforming each element", "Filters array", "Finds element", "Sorts array"],
                correct: 0,
                explanation: "map() creates a new array by calling a function on every element of the original array."
            },
            {
                question: "What is a callback function?",
                options: ["A function passed as an argument", "A function that returns values", "A recursive function", "A built-in function"],
                correct: 0,
                explanation: "A callback is a function passed as an argument to another function, executed later."
            },
            {
                question: "What does 'this' keyword refer to?",
                options: ["The object that owns the code", "The previous function", "The global object always", "The parent element"],
                correct: 0,
                explanation: "'this' refers to the object executing the current code. Its value depends on how a function is called."
            }
        ],
        hard: [
            {
                question: "What is a closure in JavaScript?",
                options: ["Function with access to parent scope", "A closed function", "A private variable", "A loop structure"],
                correct: 0,
                explanation: "A closure is a function that retains access to variables from its outer (parent) scope even after the parent function has executed."
            },
            {
                question: "What is the event loop?",
                options: ["Mechanism for handling asynchronous operations", "A type of loop", "An event handler", "A DOM element"],
                correct: 0,
                explanation: "Event loop manages execution of code, events, and callbacks, enabling JavaScript's asynchronous behavior."
            },
            {
                question: "What is the difference between null and undefined?",
                options: ["null is assigned, undefined is uninitialized", "They are the same", "undefined is an error", "null is a string"],
                correct: 0,
                explanation: "undefined means a variable is declared but not assigned. null is an intentional absence of value."
            }
        ]
    }
};
