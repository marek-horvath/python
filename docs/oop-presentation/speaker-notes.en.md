# Speaker notes — OOP in Python

These notes support the explanation; they are not intended to be read word for word. Examples and class names match the `/oop/` and `/oop-project/` pages.

## 1. Object-oriented programming in Python

Start by explaining that the goal is not only to cover class syntax. We will see how an object-oriented design brings data and operations together into a small, understandable application. The library system from the OOP website will be our running example. We will use the same class and method names students can find in the online material.

## 2. OOP gives data and rules a shared place

Imagine an application that tracks books, members and loans. Without a clear model, data can be scattered across lists and rules can be spread across functions or menu handlers. Every new operation then has to remember the same checks. OOP offers a way to group related data and behavior by responsibility. Ask the audience: where should the rule live that prevents one book from being borrowed by two members at the same time?

## 3. A class describes a type; an object holds concrete values

A class defines shared structure and behavior. An object, more precisely an instance, is a concrete value created from that class. Two instances can have the same type but different individual data. In the diagram, Student is the class and student_a and student_b are separate objects. Emphasize that variables refer to objects; they are not copies of the class definition.

## 4. Attributes represent an object’s state

Attributes store an object’s data. Anna has her own name and Peter has his own name, so these are instance attributes assigned through self. The school value is defined in the class body and is shared unless an instance shadows it. Warn students not to share mutable values such as lists as class attributes unless that shared behavior is intentional.

## 5. A method exposes the behavior of a specific object

A method is a function defined in a class. A regular instance method receives self, so it can work with the particular instance and its state. In counter.increment(), Python passes the counter object as self automatically. Walk through two increment calls: the value changes from 4 to 6. current_value() exposes the value, while reset() changes it back to zero.

## 6. __init__ sets the object’s initial state

When an object is created, Python first creates the instance and then calls __init__ to initialize its state. self refers to the instance being initialized. When calling User("sofia"), we do not pass self manually. For precision, mention that __init__ is often called a constructor in introductory material, but technically it is the initializer; __new__ is responsible for creating the instance.

## 7. Objects collaborate through small public interfaces

Most real programs consist of objects that pass information through methods. In this example, Course does not need to know the internal details of Student. It receives a ready-made object and stores it in its collection. This divides responsibilities and reduces the need for classes to know each other’s implementation. This is the same idea used by the library project.

## 8. Composition expresses a “has-a” relationship

A Library has collections of books, members and active loans. This is a has-a relationship: the library uses and manages objects that have their own responsibilities. Loan connects a book and a member through the book_id and member_id identifiers. Composition is not inheritance. A Library is neither a Book nor a Member; it coordinates their collaboration.

## 9. Inheritance expresses an “is-a” relationship

Member is a specialized kind of Person, so inheritance makes sense here. Member reuses name initialization and display_name(), adds member_id and can override the method. super() lets the subclass continue with the next implementation according to the method resolution order. Emphasize that inheritance should model a genuine is-a relationship, not merely share a few lines of code.

## 10. Each class has a clear responsibility in the library project

Now connect the core concepts in one architecture. Person and Member demonstrate inheritance. Book and Loan are data objects. Library creates and manages domain objects and owns the loan rules. JsonLibraryStorage is kept separate from domain logic and handles only JSON reading and writing. This means the command-line menu does not need to know the internal dictionary structure inside Library.

## 11. Library validates a loan and the state is saved as JSON

Walk through the complete flow. The user enters a book ID and a member ID. The menu passes those values to Library.borrow_book(). It checks that the book exists, the member exists and the book is not already borrowed. Only then does it create a Loan. JsonLibraryStorage then saves the state to a UTF-8 JSON file. On the next run, the data is loaded again. Business rules belong in Library, not in the menu or storage layer.

## 12. A good OOP design separates responsibilities

Summarize three design decisions. A class defines a type and an object is a concrete instance. Choose composition when an object contains or uses other objects. Choose inheritance when a subclass genuinely is a specialized form of its parent. Invite students to open the OOP Project Example page, download oop-library-project.py and identify where these principles appear in the runnable application.

