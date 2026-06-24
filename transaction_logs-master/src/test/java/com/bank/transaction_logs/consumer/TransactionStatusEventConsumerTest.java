package com.bank.transaction_logs.consumer;

import com.bank.transaction_logs.entity.TransactionCopy;
import com.bank.transaction_logs.event.TransactionStatusEvent;
import com.bank.transaction_logs.repository.TransactionCopyRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TransactionStatusEventConsumerTest {

    @Mock
    private TransactionCopyRepository repo;

    @InjectMocks
    private TransactionStatusEventConsumer consumer;

    @Test
    void handle_shouldSaveTransactionCopy() {
        TransactionStatusEvent event = new TransactionStatusEvent(
                "TX100",
                "DEBIT",
                "ACC1",
                "ACC2",
                BigDecimal.valueOf(1000),
                "SUCCESS",
                null,
                LocalDateTime.now(),
                LocalDateTime.now()
        );

        consumer.handle(event);
        verify(repo, times(1)).save(any(TransactionCopy.class));
    }
}
