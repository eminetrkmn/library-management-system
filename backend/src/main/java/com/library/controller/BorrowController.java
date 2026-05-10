package com.library.controller;

import com.library.model.BorrowRecord;
import com.library.model.Book;
import com.library.model.User;
import com.library.repository.BookRepository;
import com.library.repository.BorrowRecordRepository;
import com.library.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/borrow")
@RequiredArgsConstructor
public class BorrowController {

    private final BorrowRecordRepository borrowRecordRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    @GetMapping
    public List<BorrowRecord> getAllRecords() {
        return borrowRecordRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> borrowBook(@RequestBody Map<String, Long> payload) {
        Long userId = payload.get("userId");
        Long bookId = payload.get("bookId");

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Kitap bulunamadı"));

        if (book.getAvailableCopies() <= 0) {
            return ResponseEntity.badRequest().body("Kitap kopyası kalmadı.");
        }

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        BorrowRecord record = BorrowRecord.builder()
                .user(user)
                .book(book)
                .borrowDate(LocalDate.now())
                .status("BORROWED")
                .build();

        return ResponseEntity.ok(borrowRecordRepository.save(record));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<?> returnBook(@PathVariable Long id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Kayıt bulunamadı"));

        if ("RETURNED".equals(record.getStatus())) {
            return ResponseEntity.badRequest().body("Kitap zaten iade edilmiş.");
        }

        record.setStatus("RETURNED");
        record.setReturnDate(LocalDate.now());
        borrowRecordRepository.save(record);

        Book book = record.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);

        return ResponseEntity.ok(record);
    }
}
