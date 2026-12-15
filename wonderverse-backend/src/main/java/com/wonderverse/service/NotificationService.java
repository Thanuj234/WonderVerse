package com.wonderverse.service;
import com.wonderverse.entity.Notification;
import com.wonderverse.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
@Service
public class NotificationService {
 private final NotificationRepository repo;
 private final UserRepository users;
 public NotificationService(NotificationRepository repo,UserRepository users){this.repo=repo;this.users=users;}
 private Long uid(String email){return users.findByEmail(email).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED)).getId();}
 @Transactional public void emit(Long recipient,Long actor,String category,String title,String target){
 if(recipient.equals(actor)) return;
 Notification n=new Notification(); n.setRecipientId(recipient); n.setCategory(category); n.setTitle(title); n.setTarget(target); repo.save(n);
 }
 @Transactional(readOnly=true) public Page<Notification> list(String email,String category,int page){Long id=uid(email); Pageable p=PageRequest.of(Math.max(0,page),20); return "ALL".equals(category)?repo.findByRecipientIdOrderByIdDesc(id,p):repo.findByRecipientIdAndCategoryOrderByIdDesc(id,category,p);}
 @Transactional(readOnly=true) public long unread(String email){return repo.countByRecipientIdAndReadStatusFalse(uid(email));}
 @Transactional public void read(String email,Long id){Notification n=repo.findByIdAndRecipientId(id,uid(email)).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));n.setReadStatus(true);}
 @Transactional public void all(String email){repo.markAll(uid(email));}
}
