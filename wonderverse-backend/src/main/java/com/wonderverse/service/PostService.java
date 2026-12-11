package com.wonderverse.service;

import java.net.URI;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.PostRequest;
import com.wonderverse.dto.PostResponse;
import com.wonderverse.dto.UserSummaryResponse;
import com.wonderverse.entity.Post;
import com.wonderverse.entity.User;
import com.wonderverse.enums.WorldType;
import com.wonderverse.repository.PostRepository;
import com.wonderverse.repository.UserRepository;

@Service
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostService(
            PostRepository postRepository,
            UserRepository userRepository) {

        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    // 1. Create a new post

    @Transactional
    public PostResponse createPost(
            String email,
            PostRequest request) {

        User user = findUser(email);

        validateImageUrl(request.imageUrl());

        Post post = new Post();

        post.setUser(user);
        post.setContent(request.content().trim());
        post.setWorld(request.world());
        post.setImageUrl(cleanImageUrl(
            request.imageUrl()
        ));

        Post savedPost = postRepository.save(post);

        return mapToResponse(savedPost, email);
    }

    // 2. Retrieve feed posts

    @Transactional(readOnly = true)
    public Page<PostResponse> getFeed(
            String email,
            WorldType world,
            int page,
            int size) {

        Pageable pageable = createPageable(page, size);

        Page<Post> posts;

        if (world == null) {

            posts = postRepository.findAll(pageable);

        } else {

            posts = postRepository.findByWorld(
                world,
                pageable
            );
        }

        return posts.map(
            post -> mapToResponse(post, email)
        );
    }

    // 3. Get a single post

    @Transactional(readOnly = true)
    public PostResponse getPost(
            Long postId,
            String email) {

        Post post = findPost(postId);

        return mapToResponse(post, email);
    }

    // 4. Get posts created by a particular user

    @Transactional(readOnly = true)
    public Page<PostResponse> getUserPosts(
            String username,
            String email,
            int page,
            int size) {

        if (!userRepository.existsByUsername(username)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found"
            );
        }

        return postRepository.findByUserUsername(
            username,
            createPageable(page, size)
        ).map(post -> mapToResponse(post, email));
    }

    // 5. Update an existing post

    @Transactional
    public PostResponse updatePost(
            Long postId,
            String email,
            PostRequest request) {

        Post post = findPost(postId);

        checkOwnership(post, email);

        validateImageUrl(request.imageUrl());

        post.setContent(request.content().trim());
        post.setWorld(request.world());
        post.setImageUrl(cleanImageUrl(
            request.imageUrl()
        ));

        Post updatedPost = postRepository.saveAndFlush(post);

        return mapToResponse(updatedPost, email);
    }

    // 6. Delete a post

    @Transactional
    public void deletePost(
            Long postId,
            String email) {

        Post post = findPost(postId);

        checkOwnership(post, email);

        postRepository.delete(post);
    }

    // Find authenticated user

    private User findUser(String email) {

        return userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Find post by ID

    private Post findPost(Long postId) {

        return postRepository.findById(postId)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Post not found"
                )
            );
    }

    // Check post ownership

    private void checkOwnership(
            Post post,
            String email) {

        if (!post.getUser().getEmail().equals(email)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "You can only modify your own posts"
            );
        }
    }

    // Pagination and sorting

    private Pageable createPageable(
            int page,
            int size) {

        if (page < 0 || size < 1 || size > 50) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid pagination values"
            );
        }

        return PageRequest.of(
            page,
            size,
            Sort.by(
                Sort.Order.desc("createdAt"),
                Sort.Order.desc("id")
            )
        );
    }

    // Clean image URL

    private String cleanImageUrl(String imageUrl) {

        if (imageUrl == null || imageUrl.isBlank()) {
            return null;
        }

        return imageUrl.trim();
    }

    // Validate image URL

    private void validateImageUrl(String imageUrl) {

        if (imageUrl == null || imageUrl.isBlank()) {
            return;
        }

        try {

            URI uri = URI.create(imageUrl.trim());

            if (!"https".equalsIgnoreCase(uri.getScheme())
                    || uri.getHost() == null
                    || uri.getUserInfo() != null) {

                throw new IllegalArgumentException();
            }

        } catch (IllegalArgumentException exception) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Image must use a valid HTTPS URL"
            );
        }
    }

    // Convert entity into safe DTO

    private PostResponse mapToResponse(
            Post post,
            String email) {

        User user = post.getUser();

        UserSummaryResponse author =
            new UserSummaryResponse(
                user.getId(),
                user.getFullName(),
                user.getUsername(),
                user.getCountry(),
                user.getProfileImageUrl()
            );

        return new PostResponse(
            post.getId(),
            author,
            post.getContent(),
            post.getImageUrl(),
            post.getWorld(),
            post.getCreatedAt(),
            post.getUpdatedAt(),
            user.getEmail().equals(email)
        );
    }
}