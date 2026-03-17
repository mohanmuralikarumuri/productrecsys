package com.smartshopping.backend.config.seed;

import com.smartshopping.backend.model.*;
import com.smartshopping.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.*;

@Configuration
public class DataSeeder {

    private static final int BASELINE_PRODUCT_COUNT = 300;
    private static final int TARGET_PRODUCT_COUNT = 360;

    private static final List<String> CATEGORY_NAMES = List.of(
            "Electronics", "Beauty", "Footwear", "Clothing", "Accessories", "Mobiles", "Laptops",
            "Home Appliances", "Furniture", "Groceries", "Sports", "Books", "Toys", "Watches",
            "Bags", "Jewellery", "Kitchen Items", "Fitness Equipment", "Gaming", "Pet Supplies"
    );

    private static final List<String> BRANDS = List.of(
            "Nike", "Adidas", "Samsung", "Apple", "Sony", "HP", "Dell", "Puma", "Levi's", "Boat",
            "LG", "Philips", "Canon", "Xiaomi", "Asus"
    );

    @Bean
    public CommandLineRunner seedData(CategoryRepository categoryRepository,
                                      BrandRepository brandRepository,
                                      ProductRepository productRepository,
                                      UserRepository userRepository,
                                      CartRepository cartRepository,
                                      WishlistRepository wishlistRepository,
                                      PasswordEncoder passwordEncoder) {
        return args -> {
            Map<String, Category> categoryMap = seedCategories(categoryRepository);
            List<Brand> brandList = seedBrands(brandRepository);
            seedProducts(productRepository, categoryMap, brandList);
            seedDefaultUser(userRepository, cartRepository, wishlistRepository, passwordEncoder);
        };
    }

    private Map<String, Category> seedCategories(CategoryRepository repository) {
        Map<String, Category> map = new LinkedHashMap<>();
        for (String name : CATEGORY_NAMES) {
            Category category = repository.findByName(name)
                    .orElseGet(() -> repository.save(Category.builder()
                            .name(name)
                            .description(name + " category")
                            .build()));
            map.put(name, category);
        }
        return map;
    }

    private List<Brand> seedBrands(BrandRepository repository) {
        List<Brand> result = new ArrayList<>();
        for (String name : BRANDS) {
            Brand brand = repository.findByName(name)
                    .orElseGet(() -> repository.save(Brand.builder().name(name).build()));
            result.add(brand);
        }
        return result;
    }

    private void seedProducts(ProductRepository productRepository,
                              Map<String, Category> categoryMap,
                              List<Brand> brands) {
        Random random = new Random(42);

        if (productRepository.count() < BASELINE_PRODUCT_COUNT) {
            for (Map.Entry<String, Category> entry : categoryMap.entrySet()) {
                String categoryName = entry.getKey();
                Category category = entry.getValue();

                for (int i = 1; i <= 15; i++) {
                    String productName = categoryName + " Product " + i;
                    String imageName = categoryName.replace(" ", "%20") + "%20Product%20" + i;

                    Product product = Product.builder()
                            .name(productName)
                            .description("High quality " + productName + " with premium build and customer favorite performance.")
                            .imageUrl("https://picsum.photos/seed/" + imageName + "/800/600")
                            .price(BigDecimal.valueOf(150 + random.nextInt(100000)))
                            .discountPercentage(5 + random.nextInt(50))
                            .rating(3.0 + random.nextDouble() * 2.0)
                            .reviewCount(20 + random.nextInt(2000))
                            .stockQuantity(10 + random.nextInt(300))
                            .specifications("Color: Mixed, Warranty: 1 Year, Material: Premium")
                            .features("Trusted brand, Durable, Value for money, Top rated")
                            .category(category)
                            .brand(brands.get(random.nextInt(brands.size())))
                            .build();

                    productRepository.save(product);
                }
            }
        }

        long currentCount = productRepository.count();
        List<Category> categories = new ArrayList<>(categoryMap.values());

        while (currentCount < TARGET_PRODUCT_COUNT) {
            Category randomCategory = categories.get(random.nextInt(categories.size()));
            Brand randomBrand = brands.get(random.nextInt(brands.size()));
            String randomSuffix = UUID.randomUUID().toString().substring(0, 8).toUpperCase(Locale.ROOT);
            String productName = "Random " + randomCategory.getName() + " Pick " + randomSuffix;
            String imageSeed = (randomCategory.getName() + "-" + randomSuffix).replace(" ", "%20");

            Product product = Product.builder()
                    .name(productName)
                    .description("Freshly added random pick in " + randomCategory.getName() + " for variety and discovery.")
                    .imageUrl("https://picsum.photos/seed/" + imageSeed + "/800/600")
                    .price(BigDecimal.valueOf(250 + random.nextInt(120000)))
                    .discountPercentage(5 + random.nextInt(45))
                    .rating(3.0 + random.nextDouble() * 2.0)
                    .reviewCount(10 + random.nextInt(1500))
                    .stockQuantity(5 + random.nextInt(250))
                    .specifications("Color: Mixed, Warranty: 1 Year, Material: Premium")
                    .features("New arrival, Trendy, Value for money, Recommended")
                    .category(randomCategory)
                    .brand(randomBrand)
                    .build();

            productRepository.save(product);
            currentCount++;
        }
    }

    private void seedDefaultUser(UserRepository userRepository,
                                 CartRepository cartRepository,
                                 WishlistRepository wishlistRepository,
                                 PasswordEncoder passwordEncoder) {
        if (userRepository.findByUsername("demo").isPresent()) {
            return;
        }

        User user = User.builder()
                .username("demo")
                .email("demo@smartshopping.com")
                .fullName("Demo User")
                .phone("9876543210")
                .password(passwordEncoder.encode("Demo@123"))
                .role(Role.USER)
                .build();

        User saved = userRepository.save(user);
        cartRepository.save(Cart.builder().user(saved).build());
        wishlistRepository.save(Wishlist.builder().user(saved).build());
    }
}
