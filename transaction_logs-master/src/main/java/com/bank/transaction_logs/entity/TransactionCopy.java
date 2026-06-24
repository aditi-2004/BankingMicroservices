package com.bank.transaction_logs.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transaction_logs")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionCopy {

    @Id
    private String transactionId;

    private String transactionType;   // DEBIT | CREDIT | TRANSFER

    private String fromAccount;
    private String toAccount;

    private BigDecimal amount;

    private String status;             // IN_PROGRESS | SUCCESS | FAILED

    private String failureReason;

    private LocalDateTime createdAt;
    private LocalDateTime completedAt;
}