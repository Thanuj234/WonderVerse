package com.wonderverse.controller;
import com.wonderverse.service.NotificationService;
import com.wonderverse.entity.Notification;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import java.security.Principal;
import java.util.Map;
@RestController @RequestMapping("/api/notifications")
public class NotificationController {
 private final NotificationService service;
 public NotificationController(NotificationService service){this.service=service;}
 @GetMapping public Page<Notification> list(Principal p,@RequestParam(defaultValue="ALL") String category,@RequestParam(defaultValue="0") int page){return service.list(p.getName(),category,page);}
 @GetMapping("/unread") public Map<String,Long> unread(Principal p){return Map.of("unread",service.unread(p.getName()));}
 @PutMapping("/{id}/read") public void read(Principal p,@PathVariable Long id){service.read(p.getName(),id);}
 @PutMapping("/read-all") public void all(Principal p){service.all(p.getName());}
}
