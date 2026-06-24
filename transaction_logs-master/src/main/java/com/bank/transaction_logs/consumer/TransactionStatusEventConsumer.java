package com.bank.transaction_logs.consumer;

import com.bank.transaction_logs.entity.TransactionCopy;
import com.bank.transaction_logs.event.TransactionStatusEvent;
import com.bank.transaction_logs.repository.TransactionCopyRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Component;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.integration.annotation.ServiceActivator;

@Slf4j
@Component
@RequiredArgsConstructor
public class TransactionStatusEventConsumer {

    private final TransactionCopyRepository repo;

    @ServiceActivator(inputChannel = "transaction-logs-sub")
    public void handle(@Payload TransactionStatusEvent event) {

        TransactionCopy copy = TransactionCopy.builder()
                .transactionId(event.transactionId())
                .transactionType(event.transactionType())
                .fromAccount(event.fromAccount())
                .toAccount(event.toAccount())
                .amount(event.amount())
                .status(event.finalStatus())
                .failureReason(event.failureReason())
                .createdAt(event.createdAt())
                .completedAt(event.completedAt())
                .build();

        repo.save(copy);

        log.info("Transaction logged: txn={}, status={}",
                copy.getTransactionId(), copy.getStatus());
    }
}