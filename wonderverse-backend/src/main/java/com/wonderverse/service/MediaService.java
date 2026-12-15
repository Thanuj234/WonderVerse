package com.wonderverse.service;

import com.wonderverse.dto.MediaResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;

import java.awt.image.BufferedImage;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Iterator;
import java.util.UUID;

@Service
public class MediaService {

    private final Path uploadDirectory;
    private final String baseUrl;

    private static final long MAX_SIZE =
            5 * 1024 * 1024;

    public MediaService(
            @Value("${app.media.upload-dir:uploads}")
            String uploadDir,

            @Value("${app.media.base-url:http://localhost:8080}")
            String baseUrl
    ) {
        this.uploadDirectory = Path.of(uploadDir)
                .toAbsolutePath()
                .normalize();

        this.baseUrl = baseUrl.replaceAll("/+$", "");
    }

    public MediaResponse uploadImage(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select an image."
            );
        }

        if (file.getSize() > MAX_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.PAYLOAD_TOO_LARGE,
                    "Image must be smaller than 5 MB."
            );
        }

        try (
            ImageInputStream input =
                ImageIO.createImageInputStream(
                    file.getInputStream()
                )
        ) {

            if (input == null) {
                throw invalidImage();
            }

            Iterator<ImageReader> readers =
                    ImageIO.getImageReaders(input);

            if (!readers.hasNext()) {
                throw invalidImage();
            }

            ImageReader reader = readers.next();

            BufferedImage image;
            String format;

            try {

                reader.setInput(input);

                format = reader.getFormatName()
                        .toLowerCase(
                            java.util.Locale.ROOT
                        );

                if (!format.equals("jpeg") &&
                    !format.equals("jpg") &&
                    !format.equals("png")) {

                    throw invalidImage();
                }

                int width = reader.getWidth(0);
                int height = reader.getHeight(0);

                if (width <= 0 || height <= 0 ||
                    width > 4096 || height > 4096 ||
                    (long) width * height > 16000000) {

                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Image dimensions are too large."
                    );
                }

                image = reader.read(0);

            } finally {
                reader.dispose();
            }

            boolean png = format.equals("png");

            String extension = png ? ".png" : ".jpg";

            String contentType = png
                    ? "image/png"
                    : "image/jpeg";

            String fileName =
                    UUID.randomUUID() + extension;

            Files.createDirectories(uploadDirectory);

            Path destination =
                    uploadDirectory.resolve(fileName);

            try {

                boolean written = ImageIO.write(
                        image,
                        png ? "png" : "jpeg",
                        destination.toFile()
                );

                if (!written) {
                    throw new IOException(
                            "Unable to encode image."
                    );
                }

                long savedSize = Files.size(destination);

                if (savedSize > MAX_SIZE) {

                    throw new ResponseStatusException(
                            HttpStatus.PAYLOAD_TOO_LARGE,
                            "Processed image exceeds 5 MB."
                    );
                }

                return new MediaResponse(
                        fileName,
                        baseUrl + "/media/" + fileName,
                        savedSize,
                        contentType
                );

            } catch (IOException | RuntimeException e) {

                Files.deleteIfExists(destination);

                throw e;
            }

        } catch (IOException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unable to process image."
            );
        }
    }

    private ResponseStatusException invalidImage() {

        return new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Only valid JPEG and PNG images are supported."
        );
    }
}