// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const { readData, writeData } = require('./store');
const { copiesLeft, formatBook } = require('./catalog');
const { today, addDays, daysBetween, formatDate } = require('./dates');

const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
  '  node src/app.js search <từ khóa>        tìm theo tên sách hoặc tác giả',
];

function failure(message) {
  return { code: 1, errors: [message] };
}

function findByCode(items, code) {
  const normalized = code.toUpperCase();
  return items.find(item => item.code.toUpperCase() === normalized);
}

function isOverdue(loan, date) {
  return loan.return_date === null && loan.due_date < date;
}

function borrow(bookCode = '', readerCode = '') {
  bookCode = bookCode.trim();
  readerCode = readerCode.trim();
  if (!bookCode || !readerCode) {
    return failure('Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>');
  }

  const book = findByCode(readData('books'), bookCode);
  if (!book) return failure(`Không có sách ${bookCode}`);

  const reader = findByCode(readData('readers'), readerCode);
  if (!reader) return failure(`Không có bạn đọc ${readerCode}`);

  const loans = readData('loans');
  const currentDate = today();
  const readerLoans = loans.filter(loan => loan.reader === reader.code && loan.return_date === null);
  if (readerLoans.some(loan => isOverdue(loan, currentDate))) {
    return failure(`${reader.code} có sách quá hạn, cần trả trước khi mượn`);
  }
  if (readerLoans.length >= 3) {
    return failure(`${reader.code} đang mượn 3 cuốn, không mượn thêm được`);
  }
  if (copiesLeft(book, loans) <= 0) {
    return failure(`Sách ${book.code} đã hết bản`);
  }

  const largestNumber = loans.reduce((max, loan) => Math.max(max, Number(loan.code.slice(2))), 0);
  const code = 'PM' + String(largestNumber + 1).padStart(3, '0');
  const dueDate = addDays(currentDate, 14);
  loans.push({ code, book: book.code, reader: reader.code, borrow_date: currentDate, due_date: dueDate, return_date: null });
  writeData('loans', loans);
  return { code: 0, lines: [`Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`] };
}

function returnBook(loanCode = '') {
  loanCode = loanCode.trim();
  if (!loanCode) return failure('Cách dùng: node src/app.js return <mã phiếu>');

  const loans = readData('loans');
  const loan = findByCode(loans, loanCode);
  if (!loan) return failure(`Không có phiếu ${loanCode}`);
  if (loan.return_date !== null) {
    return failure(`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`);
  }

  loan.return_date = today();
  writeData('loans', loans);
  const lateDays = daysBetween(loan.due_date, loan.return_date);
  const lateNote = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : '';
  return { code: 0, lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${lateNote}`] };
}

function overdue() {
  const date = today();
  const loans = readData('loans')
    .filter(loan => isOverdue(loan, date))
    .sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code));

  if (!loans.length) return { code: 0, lines: ['Không có phiếu quá hạn'] };

  const lines = loans.map(loan => {
    const lateDays = daysBetween(loan.due_date, date);
    return `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(loan.due_date)} | trễ ${lateDays} ngày`;
  });
  return { code: 0, lines };
}

function normalizeSearch(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
}

function search(args) {
  const keyword = args[0]?.trim();
  if (args.length !== 1 || !keyword) {
    return failure('Cách dùng: node src/app.js search <từ khóa>');
  }

  const query = normalizeSearch(keyword);
  const matches = readData('books').filter(book =>
    normalizeSearch(book.name).includes(query) || normalizeSearch(book.author).includes(query)
  );
  if (!matches.length) return { code: 0, lines: ['Không tìm thấy sách phù hợp'] };

  const loans = readData('loans');
  return { code: 0, lines: matches.map(book => formatBook(book, loans)) };
}

// Chạy một lệnh. params: mảng chữ sau "node src/app.js", ví dụ ['borrow', 'S03', 'BD05'].
// Trả { code: mã thoát, lines: các dòng in ra màn hình (console.log), errors: các dòng báo lỗi (console.error) }.
function run(params) {
  const [command, ...args] = params;
  if (command === 'books') {
    const books = readData('books');
    const loans = readData('loans');
    return { code: 0, lines: books.map(book => formatBook(book, loans)) };
  }
  if (command === 'borrow') return borrow(...args);
  if (command === 'return') return returnBook(...args);
  if (command === 'overdue') return overdue();
  if (command === 'search') return search(args);
  return { code: 1, errors: USAGE };
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines?.length) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
