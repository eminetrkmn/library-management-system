package com.library.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "books")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Kitap başlığı boş olamaz")
    private String title;

    @NotBlank(message = "Yazar ismi boş olamaz")
    private String author;

    @Column(unique = true)
    private String isbn;

    @Min(value = 0, message = "Kopya sayısı negatif olamaz")
    private int totalCopies;

    @Min(value = 0, message = "Kopya sayısı negatif olamaz")
    private int availableCopies;
}
