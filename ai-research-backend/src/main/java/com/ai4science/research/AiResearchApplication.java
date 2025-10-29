package com.ai4science.research;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * AI科研风向标 - 主应用程序
 */
@SpringBootApplication
public class AiResearchApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiResearchApplication.class, args);
        System.out.println("========================================");
        System.out.println("AI科研风向标后端服务已启动!");
        System.out.println("访问地址: http://localhost:8080");
        System.out.println("========================================");
    }
}
