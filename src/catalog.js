function copiesLeft(book, loans) {
  const borrowed = loans.filter(loan => loan.book === book.code && loan.return_date === null);
  return book.copies - borrowed.length;
}

function formatBook(book, loans) {
  return `${book.code} | ${book.name} | ${book.author} | còn ${copiesLeft(book, loans)}/${book.copies}`;
}

module.exports = { copiesLeft, formatBook };
