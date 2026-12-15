package com.wonderverse.service;
import com.wonderverse.entity.EmailOtp;
import com.wonderverse.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.security.SecureRandom;
import java.util.Locale;
@Service
public class OtpService {
 private final EmailOtpRepository repo;
 private final UserRepository users;
 private final PasswordEncoder encoder;
 private final JavaMailSender mail;
 private final SecureRandom random=new SecureRandom();
 @Value("${spring.mail.username}") private String sender;
 public OtpService(EmailOtpRepository repo, UserRepository users, PasswordEncoder encoder, JavaMailSender mail){this.repo=repo;this.users=users;this.encoder=encoder;this.mail=mail;}
 public static String normalize(String email){return email.trim().toLowerCase(Locale.ROOT);}
 public enum Purpose { REGISTER, LOGIN, RESET }
 public synchronized void send(String raw,Purpose purpose){
  String email=normalize(raw); long now=System.currentTimeMillis();
  String id=purpose.name()+":"+email;
  EmailOtp row=repo.findById(id).orElseGet(EmailOtp::new);
  if(now-row.getIssuedAt()<60000) throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,"Wait 60 seconds before resending");
  if(now-row.getWindowStart()>=3600000){row.setWindowStart(now);row.setSends(0);}
  if(row.getSends()>=5) throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,"Try again later");
  String code=String.format(Locale.ROOT,"%06d",random.nextInt(1000000));
  row.setId(id);row.setHash(encoder.encode(code));row.setIssuedAt(now);row.setAttempts(0);row.setUsed(false);row.setSends(row.getSends()+1);repo.saveAndFlush(row);
  boolean exists=users.existsByEmail(email);
  if((purpose==Purpose.REGISTER && exists)||(purpose!=Purpose.REGISTER && !exists)) return;
  SimpleMailMessage message=new SimpleMailMessage();message.setFrom(sender);message.setTo(email);message.setSubject("WonderVerse - "+purpose.name()+" verification");message.setText("Your WonderVerse verification code is "+code+". It expires in 5 minutes. Never share this code.");
  try{mail.send(message);}catch(org.springframework.mail.MailException e){throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,"Email delivery failed. Try again later.");}
 }
 public synchronized void verify(String raw,Purpose purpose,String code){
  EmailOtp row=repo.findById(purpose.name()+":"+normalize(raw)).orElse(null);
  if(row==null||row.isUsed()||System.currentTimeMillis()-row.getIssuedAt()>=300000||row.getAttempts()>=5) throw invalid();
  row.setAttempts(row.getAttempts()+1);
  boolean valid=code!=null&&code.matches("[0-9]{6}")&&encoder.matches(code,row.getHash());
  if(valid)row.setUsed(true);repo.saveAndFlush(row);
  if(!valid)throw invalid();
 }
 private ResponseStatusException invalid(){return new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid or expired verification code");}
}
