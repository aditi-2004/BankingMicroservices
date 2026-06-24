package com.bank.transaction_logs.repository;

import com.bank.transaction_logs.entity.TransactionCopy;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionCopyRepository
        extends JpaRepository<TransactionCopy, String> {
}