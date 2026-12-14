package com.wonderverse.controller;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.entity.DailyJoyCompletion;
import com.wonderverse.entity.GratitudeEntry;
import com.wonderverse.entity.MemoryGameResult;
import com.wonderverse.entity.User;
import com.wonderverse.repository.DailyJoyCompletionRepository;
import com.wonderverse.repository.GratitudeEntryRepository;
import com.wonderverse.repository.MemoryGameResultRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/joy")
public class JoyExtrasController {
 private final UserRepository users;
 private final MemoryGameResultRepository games;
 private final DailyJoyCompletionRepository daily;
 private final GratitudeEntryRepository journal;
 private final EntityManager em;
 public JoyExtrasController(UserRepository users, MemoryGameResultRepository games, DailyJoyCompletionRepository daily, GratitudeEntryRepository journal, EntityManager em) {
  this.users=users; this.games=games; this.daily=daily; this.journal=journal; this.em=em;
 }
 private User user(Authentication a) { return users.findByEmail(a.getName()).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"User not found")); }
 private User locked(Authentication a) { return em.createQuery("SELECT u FROM User u WHERE u.email = :email",User.class).setParameter("email",a.getName()).setLockMode(LockModeType.PESSIMISTIC_WRITE).getResultList().stream().findFirst().orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"User not found")); }
 public record GameRequest(@NotBlank @Pattern(regexp="EASY|MEDIUM|HARD") String difficulty,@Min(4) @Max(10000) int moves,@Min(0) @Max(86400) int seconds) {}
 public record GameView(Long id,String difficulty,int moves,int seconds,LocalDateTime createdAt) {}
 private GameView gameView(MemoryGameResult g) {return new GameView(g.getId(),g.getDifficulty(),g.getMoves(),g.getSeconds(),g.getCreatedAt());}
 @PostMapping("/memory") @Transactional
 public GameView saveGame(Authentication a,@Valid @RequestBody GameRequest r) {
  int pairs=switch(r.difficulty()){case "EASY"->4;case "MEDIUM"->6;default->8;};
  if(r.moves()<pairs) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid move count");
  MemoryGameResult g=new MemoryGameResult();g.setUser(user(a));g.setDifficulty(r.difficulty());g.setMoves(r.moves());g.setSeconds(r.seconds());return gameView(games.saveAndFlush(g));
 }
 @GetMapping("/memory") @Transactional(readOnly=true)
 public List<GameView> gameHistory(Authentication a){return games.findByUserIdOrderByCreatedAtDescIdDesc(user(a).getId()).stream().map(this::gameView).toList();}
 private static final List<String> CHALLENGES=List.of("Write down three things you appreciate","Send a kind message to someone","Spend ten minutes on a favourite hobby","Take a comfortable break outdoors if possible","Organize a small corner of your room","Learn one interesting fact","Recall a meaningful memory");
 private LocalDate today(){return LocalDate.now(ZoneOffset.UTC);}
 private String title(LocalDate date){return CHALLENGES.get(Math.floorMod(date.toEpochDay(),CHALLENGES.size()));}
 public record DailyView(LocalDate date,String title,boolean completed,int xpReward,int xpEarned,int totalUserXp){}
 @GetMapping("/daily") @Transactional(readOnly=true)
 public DailyView getDaily(Authentication a){User u=user(a);LocalDate d=today();var c=daily.findByUserIdAndChallengeDate(u.getId(),d);return new DailyView(d,title(d),c.isPresent(),20,0,u.getXp());}
 public record DailyRequest(@NotNull LocalDate date){}
 @PostMapping("/daily/complete") @Transactional
 public DailyView completeDaily(Authentication a,@Valid @RequestBody DailyRequest r){User u=locked(a);LocalDate d=today();if(!d.equals(r.date()))throw new ResponseStatusException(HttpStatus.CONFLICT,"Challenge changed; refresh the page");if(daily.findByUserIdAndChallengeDate(u.getId(),d).isPresent())return new DailyView(d,title(d),true,20,0,u.getXp());DailyJoyCompletion c=new DailyJoyCompletion();c.setUser(u);c.setChallengeDate(d);c.setTitle(title(d));c.setXpEarned(20);u.setXp(Math.addExact(u.getXp(),20));daily.saveAndFlush(c);return new DailyView(d,title(d),true,20,20,u.getXp());}
 public record EntryRequest(@NotBlank @Size(max=150) String title,@NotBlank @Size(max=2000) String content){}
 public record EntryView(Long id,String title,String content,LocalDateTime createdAt){}
 private EntryView entryView(GratitudeEntry e){return new EntryView(e.getId(),e.getTitle(),e.getContent(),e.getCreatedAt());}
 private GratitudeEntry owned(Authentication a,Long id){return journal.findByIdAndUserId(id,user(a).getId()).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Entry not found"));}
 @GetMapping("/gratitude") @Transactional(readOnly=true)
 public List<EntryView> entries(Authentication a){return journal.findByUserIdOrderByCreatedAtDescIdDesc(user(a).getId()).stream().map(this::entryView).toList();}
 @PostMapping("/gratitude") @Transactional
 public EntryView create(Authentication a,@Valid @RequestBody EntryRequest r){GratitudeEntry e=new GratitudeEntry();e.setUser(user(a));e.setTitle(r.title().trim());e.setContent(r.content().trim());return entryView(journal.saveAndFlush(e));}
 @PutMapping("/gratitude/{id}") @Transactional
 public EntryView update(Authentication a,@PathVariable Long id,@Valid @RequestBody EntryRequest r){GratitudeEntry e=owned(a,id);e.setTitle(r.title().trim());e.setContent(r.content().trim());return entryView(journal.saveAndFlush(e));}
 @DeleteMapping("/gratitude/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @Transactional
 public void delete(Authentication a,@PathVariable Long id){journal.delete(owned(a,id));}
}
