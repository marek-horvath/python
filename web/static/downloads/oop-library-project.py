"""A small object-oriented library application with JSON persistence."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from datetime import date
import json
from pathlib import Path


class Person:
    """Base class for people who use the library system."""

    def __init__(self, name: str) -> None:
        if not isinstance(name, str) or not name.strip():
            raise ValueError("Name must not be empty.")
        self.name = name.strip()

    def display_name(self) -> str:
        """Return the person's name."""
        return self.name


class Member(Person):
    """A library member is a person with a unique member ID."""

    def __init__(self, name: str, member_id: str) -> None:
        super().__init__(name)
        if not isinstance(member_id, str) or not member_id.strip():
            raise ValueError("Member ID must not be empty.")
        self.member_id = member_id.strip().upper()

    def display_name(self) -> str:
        """Extend the display name with the member ID."""
        return f"{super().display_name()} (ID: {self.member_id})"

    def to_dict(self) -> dict[str, str]:
        return {"name": self.name, "member_id": self.member_id}


@dataclass(slots=True)
class Book:
    """A book stored in the library catalogue."""

    book_id: str
    title: str
    author: str

    def __post_init__(self) -> None:
        for field_name in ("book_id", "title", "author"):
            value = getattr(self, field_name)
            if not isinstance(value, str) or not value.strip():
                raise ValueError(f"{field_name.replace('_', ' ').capitalize()} must not be empty.")
            setattr(self, field_name, value.strip())
        self.book_id = self.book_id.upper()


@dataclass(slots=True)
class Loan:
    """An active loan connects one book with one library member."""

    book_id: str
    member_id: str
    borrowed_on: str

    def __post_init__(self) -> None:
        if not isinstance(self.book_id, str) or not self.book_id.strip():
            raise ValueError("A loan must contain a book ID.")
        if not isinstance(self.member_id, str) or not self.member_id.strip():
            raise ValueError("A loan must contain a member ID.")
        self.book_id = self.book_id.strip().upper()
        self.member_id = self.member_id.strip().upper()
        if not isinstance(self.borrowed_on, str):
            raise ValueError("Loan date must use YYYY-MM-DD format.")
        try:
            date.fromisoformat(self.borrowed_on)
        except ValueError as error:
            raise ValueError("Loan date must use YYYY-MM-DD format.") from error


class Library:
    """Coordinate books, members and active loans."""

    def __init__(self) -> None:
        self.books: dict[str, Book] = {}
        self.members: dict[str, Member] = {}
        # A book ID is the key because one physical book can have one active loan.
        self.loans: dict[str, Loan] = {}

    def add_book(self, book_id: str, title: str, author: str) -> Book:
        book = Book(book_id, title, author)
        if book.book_id in self.books:
            raise ValueError(f"Book ID {book.book_id} already exists.")
        self.books[book.book_id] = book
        return book

    def register_member(self, name: str, member_id: str) -> Member:
        member = Member(name, member_id)
        if member.member_id in self.members:
            raise ValueError(f"Member ID {member.member_id} already exists.")
        self.members[member.member_id] = member
        return member

    def borrow_book(self, book_id: str, member_id: str) -> Loan:
        book_id = book_id.strip().upper()
        member_id = member_id.strip().upper()

        if book_id not in self.books:
            raise ValueError(f"Book ID {book_id} was not found.")
        if member_id not in self.members:
            raise ValueError(f"Member ID {member_id} was not found.")
        if book_id in self.loans:
            raise ValueError(f"Book {book_id} is already borrowed.")

        loan = Loan(book_id, member_id, date.today().isoformat())
        self.loans[book_id] = loan
        return loan

    def return_book(self, book_id: str) -> Loan:
        book_id = book_id.strip().upper()
        if book_id not in self.loans:
            raise ValueError(f"Book {book_id} has no active loan.")
        return self.loans.pop(book_id)

    def available_books(self) -> list[Book]:
        return [
            book
            for book_id, book in sorted(self.books.items())
            if book_id not in self.loans
        ]

    def active_loans(self) -> list[Loan]:
        return [self.loans[book_id] for book_id in sorted(self.loans)]

    def to_dict(self) -> dict[str, list[dict[str, str]]]:
        return {
            "books": [asdict(book) for book in sorted(self.books.values(), key=lambda item: item.book_id)],
            "members": [member.to_dict() for member in sorted(self.members.values(), key=lambda item: item.member_id)],
            "loans": [asdict(loan) for loan in self.active_loans()],
        }

    @classmethod
    def from_dict(cls, data: object) -> Library:
        if not isinstance(data, dict):
            raise ValueError("The library data must be a JSON object.")

        library = cls()
        books = data.get("books", [])
        members = data.get("members", [])
        loans = data.get("loans", [])
        if not all(isinstance(items, list) for items in (books, members, loans)):
            raise ValueError("Books, members and loans must be JSON arrays.")

        try:
            for item in books:
                if not isinstance(item, dict):
                    raise ValueError("Each book must be a JSON object.")
                library.add_book(**item)

            for item in members:
                if not isinstance(item, dict):
                    raise ValueError("Each member must be a JSON object.")
                library.register_member(**item)

            for item in loans:
                if not isinstance(item, dict):
                    raise ValueError("Each loan must be a JSON object.")
                loan = Loan(**item)
                if loan.book_id not in library.books:
                    raise ValueError(f"Loan refers to unknown book {loan.book_id}.")
                if loan.member_id not in library.members:
                    raise ValueError(f"Loan refers to unknown member {loan.member_id}.")
                if loan.book_id in library.loans:
                    raise ValueError(f"Book {loan.book_id} has duplicate active loans.")
                library.loans[loan.book_id] = loan
        except TypeError as error:
            raise ValueError(f"Invalid library record: {error}") from error

        return library


class JsonLibraryStorage:
    """Load and save library data in a UTF-8 JSON file."""

    def __init__(self, file_path: Path) -> None:
        self.file_path = file_path

    def load(self) -> Library:
        if not self.file_path.exists():
            return Library()

        try:
            with self.file_path.open("r", encoding="utf-8") as file:
                data = json.load(file)
        except json.JSONDecodeError as error:
            raise ValueError(f"The JSON file is invalid: {error}") from error

        return Library.from_dict(data)

    def save(self, library: Library) -> None:
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        temporary_path = self.file_path.with_suffix(self.file_path.suffix + ".tmp")
        with temporary_path.open("w", encoding="utf-8") as file:
            json.dump(library.to_dict(), file, ensure_ascii=False, indent=2)
            file.write("\n")
        temporary_path.replace(self.file_path)


def show_books(library: Library) -> None:
    """Print every book and its current availability."""
    if not library.books:
        print("The catalogue is empty.")
        return

    print("\nBOOK CATALOGUE")
    for book_id, book in sorted(library.books.items()):
        status = "Borrowed" if book_id in library.loans else "Available"
        print(f"{book.book_id} | {book.title} — {book.author} | {status}")


def show_loans(library: Library) -> None:
    """Print active loans with book and member details."""
    if not library.loans:
        print("There are no active loans.")
        return

    print("\nACTIVE LOANS")
    for loan in library.active_loans():
        book = library.books[loan.book_id]
        member = library.members[loan.member_id]
        print(f"{book.title} -> {member.display_name()} | borrowed: {loan.borrowed_on}")


def save_after_change(library: Library, storage: JsonLibraryStorage) -> None:
    try:
        storage.save(library)
        print("Changes saved.")
    except OSError as error:
        print(f"Could not save the data file: {error}")


def run_app(library: Library, storage: JsonLibraryStorage) -> None:
    """Run the text menu until the user chooses to exit."""
    while True:
        print("\n=== LIBRARY ===")
        print("1. List books")
        print("2. Add a book")
        print("3. Register a member")
        print("4. Borrow a book")
        print("5. Return a book")
        print("6. List active loans")
        print("0. Save and exit")
        choice = input("Choose an option: ").strip()

        try:
            if choice == "1":
                show_books(library)
            elif choice == "2":
                book = library.add_book(
                    input("Book ID: "),
                    input("Title: "),
                    input("Author: "),
                )
                print(f"Book {book.book_id} was added.")
                save_after_change(library, storage)
            elif choice == "3":
                member = library.register_member(
                    input("Member name: "),
                    input("Member ID: "),
                )
                print(f"Member {member.member_id} was registered.")
                save_after_change(library, storage)
            elif choice == "4":
                book_id = input("Book ID: ")
                member_id = input("Member ID: ")
                loan = library.borrow_book(book_id, member_id)
                print(f"Book {loan.book_id} was borrowed by {loan.member_id}.")
                save_after_change(library, storage)
            elif choice == "5":
                loan = library.return_book(input("Book ID: "))
                print(f"Book {loan.book_id} was returned.")
                save_after_change(library, storage)
            elif choice == "6":
                show_loans(library)
            elif choice == "0":
                save_after_change(library, storage)
                print("Goodbye.")
                return
            else:
                print("Unknown option. Choose a number from 0 to 6.")
        except ValueError as error:
            print(f"Cannot complete the operation: {error}")
        except OSError as error:
            print(f"File operation failed: {error}")


def main() -> None:
    data_file = Path(__file__).with_name("library_data.json")
    storage = JsonLibraryStorage(data_file)

    try:
        library = storage.load()
    except (OSError, ValueError) as error:
        print(f"Could not load library data: {error}")
        return

    print(f"Loaded {len(library.books)} book(s) and {len(library.members)} member(s).")
    run_app(library, storage)


if __name__ == "__main__":
    main()
