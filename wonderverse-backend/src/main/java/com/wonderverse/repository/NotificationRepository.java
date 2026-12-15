package com.wonderverse.repository;
import com.wonderverse.entity.Notification;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.*;
import java.util.Optional;
public interface NotificationRepository extends JpaRepository<Notification,Long> {
 Page<Notification> findByRecipientIdOrderByIdDesc(Long recipientId, Pageable pageable);
 Page<Notification> findByRecipientIdAndCategoryOrderByIdDesc(Long recipientId,String category,Pageable pageable);
 Optional<Notification> findByIdAndRecipientId(Long id,Long recipientId);
 long countByRecipientIdAndReadStatusFalse(Long recipientId);
 @Modifying @Query("update Notification n set n.readStatus=true where n.recipientId=:uid and n.readStatus=false")
 int markAll(@Param("uid") Long uid);
}
